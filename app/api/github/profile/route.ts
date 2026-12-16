import { NextRequest, NextResponse } from "next/server";

const GITHUB_USERNAME_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;

export async function GET(request: NextRequest) {
  const username = request.nextUrl.searchParams.get("username")?.trim();
  if (!username || !GITHUB_USERNAME_RE.test(username)) {
    return NextResponse.json(
      { error: "A valid GitHub username is required." },
      { status: 400 }
    );
  }

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "ReadmeLab",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const userRes = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}`,
      { headers, next: { revalidate: 300 } }
    );

    if (userRes.status === 404) {
      return NextResponse.json(
        { error: `GitHub user "${username}" not found.` },
        { status: 404 }
      );
    }

    if (!userRes.ok) {
      return NextResponse.json(
        { error: "GitHub API rate limit or error. Try again shortly." },
        { status: userRes.status }
      );
    }

    const userData = await userRes.json();

    // Fetch recent public repos to infer top languages
    let topLanguages: string[] = [];
    try {
      const reposRes = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=15`,
        { headers, next: { revalidate: 300 } }
      );
      if (reposRes.ok) {
        const repos = (await reposRes.json()) as Array<{ language: string | null }>;
        const counts = new Map<string, number>();
        for (const repo of repos) {
          if (repo.language) {
            counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
          }
        }
        topLanguages = [...counts.entries()]
          .sort((a, b) => b[1] - a[1])
          .slice(0, 8)
          .map(([lang]) => lang);
      }
    } catch {
      // Non-fatal: continue with empty topLanguages
    }

    return NextResponse.json({
      login: userData.login,
      name: userData.name,
      avatar_url: userData.avatar_url,
      bio: userData.bio,
      location: userData.location,
      company: userData.company,
      blog: userData.blog,
      twitter_username: userData.twitter_username,
      public_repos: userData.public_repos,
      followers: userData.followers,
      following: userData.following,
      html_url: userData.html_url,
      topLanguages,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to reach GitHub API." },
      { status: 500 }
    );
  }
}
