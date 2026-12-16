import { NextRequest, NextResponse } from "next/server";

interface PublishBody {
  username: string;
  token: string;
  readmeContent: string;
  commitMessage?: string;
  assets?: Array<{ filename: string; base64: string }>;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as PublishBody;
    const { username, token, readmeContent, commitMessage, assets = [] } = body;

    if (!username || !token || !readmeContent) {
      return NextResponse.json(
        { error: "Username, GitHub token, and README content are required." },
        { status: 400 }
      );
    }

    if (assets.length > 5) {
      return NextResponse.json(
        { error: "Too many uploaded assets (maximum 5 per publish)." },
        { status: 400 }
      );
    }

    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token.trim()}`,
      "User-Agent": "ReadmeLab",
      "Content-Type": "application/json",
    };

    // 1. Verify token & authenticated user
    const authRes = await fetch("https://api.github.com/user", { headers });
    if (!authRes.ok) {
      return NextResponse.json(
        { error: "Invalid or expired GitHub token. Ensure it has 'repo' or 'public_repo' scope." },
        { status: 401 }
      );
    }
    const authUser = await authRes.json();
    const targetOwner = authUser.login || username;

    // 2. Check if {owner}/{owner} profile repo exists
    const repoCheckRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(targetOwner)}/${encodeURIComponent(
        targetOwner
      )}`,
      { headers }
    );

    let repoCreated = false;
    if (repoCheckRes.status === 404) {
      const createRes = await fetch("https://api.github.com/user/repos", {
        method: "POST",
        headers,
        body: JSON.stringify({
          name: targetOwner,
          description: "My GitHub Profile README — built with ReadmeLab",
          private: false,
          auto_init: false,
        }),
      });
      if (!createRes.ok) {
        const errData = await createRes.json().catch(() => ({}));
        return NextResponse.json(
          { error: errData.message || "Failed to create profile repository." },
          { status: createRes.status }
        );
      }
      repoCreated = true;
    } else if (!repoCheckRes.ok) {
      return NextResponse.json(
        { error: "Unable to check profile repository." },
        { status: repoCheckRes.status }
      );
    }

    // 3. Upload any local GIF assets to assets/{filename}
    const SAFE_FILENAME_RE = /^[a-zA-Z0-9._-]{1,100}$/;
    for (const asset of assets) {
      if (
        !asset.filename ||
        !SAFE_FILENAME_RE.test(asset.filename) ||
        asset.filename.includes("..")
      ) {
        return NextResponse.json(
          { error: "Invalid asset filename." },
          { status: 400 }
        );
      }
      if (!asset.base64 || asset.base64.length > 14_000_000) {
        return NextResponse.json(
          { error: `Asset ${asset.filename} exceeds the 10 MB limit.` },
          { status: 400 }
        );
      }

      const encodedName = encodeURIComponent(asset.filename);
      let assetSha: string | undefined;
      const assetCheck = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(targetOwner)}/${encodeURIComponent(
          targetOwner
        )}/contents/assets/${encodedName}`,
        { headers }
      );
      if (assetCheck.ok) {
        const existingAsset = await assetCheck.json();
        assetSha = existingAsset.sha;
      }

      const assetPut = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(targetOwner)}/${encodeURIComponent(
          targetOwner
        )}/contents/assets/${encodedName}`,
        {
          method: "PUT",
          headers,
          body: JSON.stringify({
            message: `chore: add ${asset.filename} via ReadmeLab`,
            content: asset.base64,
            ...(assetSha ? { sha: assetSha } : {}),
          }),
        }
      );

      if (!assetPut.ok) {
        const errData = await assetPut.json().catch(() => ({}));
        return NextResponse.json(
          { error: errData.message || `Failed to upload asset ${asset.filename}.` },
          { status: assetPut.status }
        );
      }
    }

    // 4. Check if README.md already exists to obtain its SHA for updating
    let existingSha: string | undefined;
    const fileCheckRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(targetOwner)}/${encodeURIComponent(
        targetOwner
      )}/contents/README.md`,
      { headers }
    );
    if (fileCheckRes.ok) {
      const fileData = await fileCheckRes.json();
      existingSha = fileData.sha;
    }

    // 4. Create or update README.md
    const encodedContent = Buffer.from(readmeContent, "utf8").toString("base64");
    const putRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(targetOwner)}/${encodeURIComponent(
        targetOwner
      )}/contents/README.md`,
      {
        method: "PUT",
        headers,
        body: JSON.stringify({
          message: commitMessage?.trim() || "feat: update GitHub Profile README via ReadmeLab",
          content: encodedContent,
          ...(existingSha ? { sha: existingSha } : {}),
        }),
      }
    );

    if (!putRes.ok) {
      const errData = await putRes.json().catch(() => ({}));
      return NextResponse.json(
        { error: errData.message || "Failed to push README.md to GitHub." },
        { status: putRes.status }
      );
    }

    const putData = await putRes.json();

    return NextResponse.json({
      success: true,
      repoCreated,
      owner: targetOwner,
      repoUrl: `https://github.com/${targetOwner}/${targetOwner}`,
      profileUrl: `https://github.com/${targetOwner}`,
      commitUrl: putData.commit?.html_url || `https://github.com/${targetOwner}/${targetOwner}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error while publishing to GitHub." },
      { status: 500 }
    );
  }
}
