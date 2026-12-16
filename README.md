<div align="center">
  <img src="./public/logo.svg" alt="ReadmeLab Logo" width="84" height="84" />
  <h1>ReadmeLab</h1>
  <p><strong>Zero-Auth GitHub Profile README Studio</strong> — Auto-fetch profile details, add online or local GIFs, switch between multiple UI layouts per section, preview in a GitHub Light/Dark simulator, and push straight to GitHub.</p>

  <p>
    <a href="https://github.com/BunnyBlueprints/Github-ReadmeLab/blob/main/LICENSE">
      <img src="https://img.shields.io/badge/License-All_Rights_Reserved-86EFAC?style=for-the-badge" alt="All Rights Reserved" />
    </a>
    <img src="https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 15" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  </p>
</div>

---

## ✨ Key Features

- **⚡ Zero-Auth Auto-Fetch**: Enter any GitHub username to fetch avatar, bio, location, company, social links, and top repository languages automatically via `/api/github/profile`.
- **🎞️ Online & Local GIF Support**: Choose from curated developer GIFs, search via GIPHY (`/api/gifs/search`), paste any `http(s)://` GIF URL, or **upload a local GIF directly from your computer** (automatically committed to `assets/` on 1-click push).
- **🎨 Multiple UI Layouts per Section**: Mix and match 3–4 distinct layouts across **Header & GIFs**, **About Me**, **Socials**, **Tech Stack**, **GitHub Stats**, **Extras**, and **Donate** — each with live previews.
- **💻 300+ Tech Stack Badges**: Search across 10 categories, auto-detect languages from your repos, and render as **Shields.io** badges or **SkillIcons**.
- **📊 GitHub Stats & Extras**: 75+ themes for Stats, Streak, Top Languages, Summary Cards, Trophies, Visitor Counter, Random Dev Quotes, and Top Contributed Repos.
- **👀 Live GitHub Demo Showcase**: Preview the compiled `README.md` inside a realistic GitHub repository frame with **GitHub Dark / Light** mode and **Left / Center** whole-README alignment.
- **🚀 1-Click Create Repo & Push**: Copy Markdown, download `README.md`, or create `<username>/<username>` and push `README.md` (plus uploaded local GIFs) directly from the browser.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 15 (App Router) + React 19 + TypeScript |
| **Styling** | Tailwind CSS + Custom GitHub Markdown CSS |
| **State** | Zustand (with `localStorage` persistence) |
| **Markdown** | `markdown-it` + custom HTML sanitizer |
| **Backend** | Next.js Route Handlers (`/api/github/*`, `/api/gifs/*`) |

---

## 🚀 Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/BunnyBlueprints/Github-ReadmeLab.git
cd Github-ReadmeLab
npm install
```

### 2. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Optional Environment Variables
ReadmeLab works out of the box with **zero environment variables**. For higher rate limits or live GIPHY search, add a `.env.local` file (or configure in Vercel Project Settings):

```env
# Optional: raises GitHub public profile fetch rate limit from 60/hr to 5,000/hr
GITHUB_TOKEN=your_github_token

# Optional: enables live GIPHY search alongside the built-in curated GIFs
GIPHY_API_KEY=your_giphy_api_key
```

---

## ☁️ Deploy on Vercel

This is a single full-stack Next.js app — no separate backend server or database is needed:

1. Push or fork this repository on GitHub.
2. Import **`BunnyBlueprints/Github-ReadmeLab`** in [Vercel](https://vercel.com/new).
3. *(Optional)* Add `GITHUB_TOKEN` or `GIPHY_API_KEY` in Environment Variables.
4. Click **Deploy**.

---

## 📂 Project Structure

```text
├── app/
│   ├── api/
│   │   ├── gifs/search/route.ts      # Curated GIFs + optional GIPHY search
│   │   └── github/
│   │       ├── profile/route.ts      # Public GitHub user & repo language fetch
│   │       └── publish/route.ts      # Create repo & push README.md + local GIFs
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── builder/                      # 7 section editors with live previews
│   ├── landing/                      # Zero-auth landing & username fetch
│   ├── layout/                       # NavBar, Stepper, Footer
│   ├── shared/                       # UiOptionSelector & GifPickerModal
│   └── showcase/                     # GitHub Demo Showcase & Direct Push
├── data/                             # Tech badges, themes, socials, curated GIFs
├── lib/                              # Zustand store, Markdown compiler, sanitizer
└── styles/                           # GitHub Light/Dark Markdown preview CSS
```

---

## 📄 License & Attributions

- **License**: **All Rights Reserved** — see [LICENSE](./LICENSE). The deployed website is free to use, but the source code may not be copied, modified, or redistributed without permission.
- **GIFs**: Powered by [GIPHY](https://giphy.com).
- **Author**: Developed by [BunnyBlueprints](https://github.com/BunnyBlueprints).
