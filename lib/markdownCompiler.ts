import { ProfileState } from "./store";
import { socialPlatforms } from "@/data/socials";
import { extractSkillIconIds } from "./searchFilter";
import { mapSummaryTheme } from "@/components/builder/SectionGitHubStats";

export function compileReadmeMarkdown(state: ProfileState): string {
  const {
    username,
    header,
    about,
    socials,
    tech,
    stats,
    extras,
    donate,
    globalAlign,
  } = state;
  const parts: string[] = [];

  // 1. HEADER & GIFs
  const displayTitle = header.greeting.trim() || `Hi there, I'm ${username}`;
  if (header.ui === "gif-banner") {
    const widthAttr = header.gifFullWidth ? "100%" : `${header.gifWidth}`;
    const gifTag = header.gifUrl
      ? `  <img src="${header.gifUrl}" width="${widthAttr}" alt="Header Banner" />\n`
      : "";
    const subtitleLines = header.subtitle
      ? header.subtitle
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean)
      : [];
    const subtitleHtml =
      subtitleLines.length > 0 ? `  <p>${subtitleLines.join("<br/>")}</p>\n` : "";
    parts.push(
      `<div align="${globalAlign}">\n${gifTag}  <h1>${displayTitle}</h1>\n${subtitleHtml}</div>\n`
    );
  } else if (header.ui === "typing-svg") {
    const encodedLines = encodeURIComponent(
      header.typingLines || `${displayTitle};Full Stack Developer`
    );
    const color = header.typingColor.replace("#", "") || "36BCF7";
    const isCenter = globalAlign === "center";
    parts.push(
      `<div align="${globalAlign}">\n  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=26&pause=1000&color=${color}&center=${isCenter}&vCenter=true&width=600&lines=${encodedLines}" alt="Typing SVG" />\n</div>\n`
    );
  } else if (header.ui === "capsule-wave") {
    const text = encodeURIComponent(header.capsuleText || displayTitle);
    parts.push(
      `<p align="${globalAlign}">\n  <img src="https://capsule-render.vercel.app/api?type=waving&color=${header.capsuleColor}&height=200&section=header&text=${text}&fontSize=42&animation=fadeIn" width="100%" alt="Header Banner" />\n</p>\n`
    );
  } else {
    parts.push(
      `# ${displayTitle}\n${header.subtitle ? `\n> ${header.subtitle}\n` : ""}`
    );
  }

  // 2. ABOUT ME
  if (about.content.trim()) {
    const formattedLines = about.content
      .split(/\r?\n/)
      .map((l) => l.trimEnd())
      .join("<br/>");

    if (about.ui === "bullet-list") {
      parts.push(`## 💫 About Me\n\n${formattedLines}\n`);
    } else if (about.ui === "split-gif") {
      const sideGif = about.sideGifUrl
        ? `<img align="right" alt="Coding GIF" width="${about.sideGifWidth}" src="${about.sideGifUrl}" />\n\n`
        : "";
      parts.push(
        `## 💫 About Me\n\n${sideGif}${formattedLines}\n\n<br clear="right"/>\n`
      );
    } else if (about.ui === "code-block") {
      const lines = about.content
        .split(/\r?\n/)
        .filter((l) => l.trim())
        .map((l) => `  "${l.replace(/"/g, '\\"')}"`);
      parts.push(
        `## 👨‍💻 \`whoami\`\n\n\`\`\`json\n{\n  "user": "${username}",\n  "about": [\n${lines.join(",\n")}\n  ]\n}\n\`\`\`\n`
      );
    } else {
      parts.push(`## About Me\n\n${formattedLines}\n`);
    }
  }

  // 3. SOCIALS
  const activeSocials = socialPlatforms.filter(
    (p) => socials.values[p.id] && socials.values[p.id].trim() !== ""
  );
  if (activeSocials.length > 0) {
    if (socials.ui === "badges") {
      const badges = activeSocials.map((p) => {
        const val = socials.values[p.id].trim();
        const href = p.baseUrl ? `${p.baseUrl}${val}` : val;
        const img = `${p.badgeUrl}&style=${socials.badgeStyle}`;
        return `[![${p.label}](${img})](${href})`;
      });
      parts.push(`## 🌐 Socials\n\n${badges.join(" ")}\n`);
    } else if (socials.ui === "icons-only") {
      const badges = activeSocials.map((p) => {
        const val = socials.values[p.id].trim();
        const href = p.baseUrl ? `${p.baseUrl}${val}` : val;
        const img = `${p.badgeUrl}&style=social`;
        return `[![${p.label}](${img})](${href})`;
      });
      parts.push(`## 🌐 Connect\n\n<p align="left">\n  ${badges.join(" ")}\n</p>\n`);
    } else {
      const links = activeSocials.map((p) => {
        const val = socials.values[p.id].trim();
        const href = p.baseUrl ? `${p.baseUrl}${val}` : val;
        return `[**${p.label}**](${href})`;
      });
      parts.push(`## 🌐 Links\n\n${links.join(" · ")}\n`);
    }
  }

  // 4. TECH STACK
  if (tech.selected.length > 0) {
    if (tech.ui === "skill-icons") {
      const iconIds = extractSkillIconIds(tech.selected);
      if (iconIds.length > 0) {
        parts.push(
          `## 💻 Tech Stack\n\n<p align="left">\n  <a href="https://skillicons.dev">\n    <img src="https://skillicons.dev/icons?i=${iconIds.join(
            ","
          )}&theme=${tech.skillIconsTheme}" alt="Tech Stack" />\n  </a>\n</p>\n`
        );
      } else {
        const badges = tech.selected
          .join(" ")
          .replaceAll("for-the-badge", tech.badgeStyle);
        parts.push(`## 💻 Tech Stack\n\n${badges}\n`);
      }
    } else if (tech.ui === "badge-wall") {
      const badges = tech.selected
        .join(" ")
        .replaceAll("for-the-badge", tech.badgeStyle);
      parts.push(`## 💻 Tech Stack\n\n<div align="center">\n\n${badges}\n\n</div>\n`);
    } else {
      const badges = tech.selected
        .join(" ")
        .replaceAll("for-the-badge", tech.badgeStyle);
      parts.push(`## 💻 Tech Stack\n\n${badges}\n`);
    }
  }

  // 5. GITHUB STATS
  if (username) {
    const statsUrl = `https://github-readme-stats.shion.dev/api?username=${username}&theme=${stats.theme}&hide_border=${!stats.border}&include_all_commits=${stats.lifetimeCommits}&count_private=${stats.privateCommits}`;
    const streakUrl = `https://streak-stats.demolab.com/?user=${username}&theme=${stats.theme}&hide_border=${!stats.border}`;
    const langsUrl = `https://github-readme-stats.shion.dev/api/top-langs/?username=${username}&theme=${stats.theme}&hide_border=${!stats.border}&include_all_commits=${stats.lifetimeCommits}&count_private=${stats.privateCommits}&layout=compact`;
    const activityUrl = `https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=${username}&theme=${mapSummaryTheme(
      stats.theme
    )}`;

    const anyCard =
      stats.showStats || stats.showStreak || stats.showTopLangs || stats.showActivityGraph;

    if (anyCard) {
      if (stats.ui === "two-column") {
        const imgs: string[] = [];
        if (stats.showStats) imgs.push(`<img src="${statsUrl}" width="48%" alt="GitHub Stats" />`);
        if (stats.showStreak) imgs.push(`<img src="${streakUrl}" width="48%" alt="GitHub Streak" />`);
        if (stats.showTopLangs) imgs.push(`<img src="${langsUrl}" width="48%" alt="Top Languages" />`);
        parts.push(`## 📊 GitHub Stats\n\n<p align="${globalAlign}">\n  ${imgs.join("\n  ")}\n</p>\n`);
      } else if (stats.ui === "activity-graph") {
        const cards: string[] = [];
        if (stats.showStats) cards.push(`![](${statsUrl})`);
        if (stats.showActivityGraph) cards.push(`![](${activityUrl})`);
        parts.push(`## 📊 GitHub Stats & Activity\n\n${cards.join("\n\n")}\n`);
      } else if (stats.ui === "summary-cards") {
        const summaryTheme = mapSummaryTheme(stats.theme);
        parts.push(
          `## 📊 GitHub Summary\n\n<p align="${globalAlign}">\n  <img src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=${username}&theme=${summaryTheme}" alt="Profile Details" />\n  <img src="https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=${username}&theme=${summaryTheme}" alt="Repos per Language" />\n  <img src="https://github-profile-summary-cards.vercel.app/api/cards/productive-time?username=${username}&theme=${summaryTheme}" alt="Productive Time" />\n</p>\n`
        );
      } else {
        const cards: string[] = [];
        if (stats.showStats) cards.push(`![](${statsUrl})`);
        if (stats.showStreak) cards.push(`![](${streakUrl})`);
        if (stats.showTopLangs) cards.push(`![](${langsUrl})`);
        parts.push(`## 📊 GitHub Stats\n\n${cards.join("\n\n")}\n`);
      }
    }
  }

  // 6. EXTRAS & GIFs
  const extraParts: string[] = [];
  if (extras.dividerGifEnabled && extras.dividerGifUrl) {
    extraParts.push(`<p align="center">\n  <img src="${extras.dividerGifUrl}" width="100%" alt="Divider" />\n</p>`);
  }
  if (extras.trophyEnabled && username) {
    extraParts.push(
      `## 🏆 GitHub Trophies\n\n![](https://github-trophies.vercel.app/?username=${username}&theme=${extras.trophyTheme}&no-frame=${!extras.trophyBorder}&no-bg=${!extras.trophyBackground}&margin-w=4)`
    );
  }
  if (extras.quoteEnabled) {
    extraParts.push(
      `### ✍️ Random Dev Quote\n\n![](https://quotes-github-readme.vercel.app/api?type=${extras.quoteLayout}&theme=${extras.quoteTheme})`
    );
  }
  if (extras.topRepoEnabled && username) {
    extraParts.push(
      `### 🔝 Top Contributed Repos\n\n![](https://github-contributor-stats.vercel.app/api?username=${username}&limit=5&theme=${extras.topRepoTheme}&combine_all_yearly_contributions=true)`
    );
  }
  if (extras.visitorsEnabled && username) {
    extraParts.push(
      `![](https://komarev.com/ghpvc/?username=${username}&icon=${extras.visitorsIcon}&color=${extras.visitorsColor}&style=for-the-badge)`
    );
  }
  if (extras.footerGifEnabled && extras.footerGifUrl) {
    extraParts.push(
      `<p align="center">\n  <img src="${extras.footerGifUrl}" width="${extras.footerGifWidth}" alt="Footer GIF" />\n</p>`
    );
  }

  if (extraParts.length > 0) {
    if (extras.ui === "centered-grid") {
      parts.push(`<div align="center">\n\n${extraParts.join("\n\n")}\n\n</div>\n`);
    } else {
      parts.push(`${extraParts.join("\n\n")}\n`);
    }
  }

  // 7. DONATE
  const donateBadges: string[] = [];
  if (donate.buymeacoffee.trim()) {
    donateBadges.push(
      `[![BuyMeACoffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/${donate.buymeacoffee.trim()})`
    );
  }
  if (donate.paypal.trim()) {
    donateBadges.push(
      `[![PayPal](https://img.shields.io/badge/PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/${donate.paypal.trim()})`
    );
  }
  if (donate.patreon.trim()) {
    donateBadges.push(
      `[![Patreon](https://img.shields.io/badge/Patreon-F96854?style=for-the-badge&logo=patreon&logoColor=white)](https://patreon.com/${donate.patreon.trim()})`
    );
  }
  if (donate.kofi.trim()) {
    donateBadges.push(
      `[![Ko-Fi](https://img.shields.io/badge/Ko--fi-F16061?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/${donate.kofi.trim()})`
    );
  }
  if (donate.githubSponsors.trim()) {
    donateBadges.push(
      `[![GitHub Sponsors](https://img.shields.io/badge/Sponsor-EA4AAA?style=for-the-badge&logo=github-sponsors&logoColor=white)](https://github.com/sponsors/${donate.githubSponsors.trim()})`
    );
  }

  if (donateBadges.length > 0) {
    if (donate.ui === "centered-callout") {
      parts.push(
        `<div align="center">\n\n### 💰 Support My Work\n\n${donateBadges.join(" ")}\n\n</div>\n`
      );
    } else if (donate.ui === "branded-cards") {
      parts.push(`## 💖 Sponsor & Support\n\n${donateBadges.join(" ")}\n`);
    } else {
      parts.push(`## 💰 You can help me by Donating\n\n${donateBadges.join(" ")}\n`);
    }
  }

  parts.push(`<!-- Proudly created with ReadmeLab -->`);

  const compiled = parts.join("\n\n");
  if (globalAlign === "center") {
    return `<div align="center">\n\n${compiled}\n\n</div>`;
  }
  return compiled;
}

export function compileReadmeForPublish(state: ProfileState): {
  markdown: string;
  assets: Array<{ filename: string; base64: string }>;
} {
  let markdown = compileReadmeMarkdown(state);
  const assets: Array<{ filename: string; base64: string }> = [];

  for (const [dataUrl, asset] of Object.entries(state.localAssets || {})) {
    if (markdown.includes(dataUrl)) {
      markdown = markdown.replaceAll(dataUrl, `./assets/${asset.filename}`);
      assets.push({ filename: asset.filename, base64: asset.base64 });
    }
  }

  return { markdown, assets };
}
