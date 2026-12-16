import { techData, TechItem } from "@/data/tech";

export function searchTechFilter(searchStr: string): Record<string, TechItem[]> {
  const query = searchStr.trim().toUpperCase();
  const filtered: Record<string, TechItem[]> = {};

  for (const category of Object.keys(techData)) {
    filtered[category] = techData[category].filter((item) =>
      item.label.includes(query)
    );
  }

  return filtered;
}

const LANGUAGE_ALIASES: Record<string, string> = {
  javascript: "JAVASCRIPT",
  typescript: "TYPESCRIPT",
  python: "PYTHON",
  java: "JAVA",
  "c++": "C++",
  "c#": "C#",
  c: "C",
  go: "GO/GOLANG",
  rust: "RUST",
  ruby: "RUBY",
  php: "PHP",
  swift: "SWIFT",
  kotlin: "KOTLIN",
  dart: "DART",
  html: "HTML5",
  css: "CSS3",
  shell: "BASH SCRIPT",
  scss: "SASS",
  vue: "VUE.JS",
  svelte: "SVELTE",
  astro: "ASTRO",
  elixir: "ELIXIR",
  haskell: "HASKELL",
  scala: "SCALA",
  lua: "LUA",
  r: "R",
  julia: "JULIA",
  solidity: "SOLIDITY",
  dockerfile: "DOCKER",
};

export function matchLanguagesToTechUrls(languages: string[]): string[] {
  const allItems = Object.values(techData).flat();
  const matchedUrls: string[] = [];

  for (const lang of languages) {
    const normalized = lang.toLowerCase();
    const targetLabel = LANGUAGE_ALIASES[normalized] || lang.toUpperCase();
    const found = allItems.find((item) => item.label === targetLabel);
    if (found && !matchedUrls.includes(found.url)) {
      matchedUrls.push(found.url);
    }
  }

  return matchedUrls;
}

// Maps tech badge label to skillicons.dev icon id for the SkillIcons UI variant
const SKILL_ICON_ALIASES: Record<string, string> = {
  JAVASCRIPT: "js",
  TYPESCRIPT: "ts",
  PYTHON: "py",
  JAVA: "java",
  "C++": "cpp",
  "C#": "cs",
  C: "c",
  "GO/GOLANG": "go",
  RUST: "rust",
  RUBY: "ruby",
  PHP: "php",
  SWIFT: "swift",
  KOTLIN: "kotlin",
  DART: "dart",
  HTML5: "html",
  CSS3: "css",
  "BASH SCRIPT": "bash",
  REACT: "react",
  "NEXT JS": "nextjs",
  "NODE.JS": "nodejs",
  "EXPRESS.JS": "express",
  TAILWINDCSS: "tailwind",
  "VUE.JS": "vue",
  "NUXT JS": "nuxtjs",
  ANGULAR: "angular",
  SVELTE: "svelte",
  ASTRO: "astro",
  DJANGO: "django",
  FLASK: "flask",
  FASTAPI: "fastapi",
  SPRING: "spring",
  LARAVEL: "laravel",
  FLUTTER: "flutter",
  DOCKER: "docker",
  KUBERNETES: "kubernetes",
  AWS: "aws",
  AZURE: "azure",
  "GOOGLE CLOUD": "gcp",
  FIREBASE: "firebase",
  SUPABASE: "supabase",
  VERCEL: "vercel",
  NETLIFY: "netlify",
  CLOUDFLARE: "cloudflare",
  MONGODB: "mongodb",
  POSTGRES: "postgres",
  MYSQL: "mysql",
  REDIS: "redis",
  SQLITE: "sqlite",
  PRISMA: "prisma",
  GRAPHQL: "graphql",
  GIT: "git",
  GITHUB: "github",
  "GITHUB ACTIONS": "githubactions",
  FIGMA: "figma",
  BLENDER: "blender",
  PYTORCH: "pytorch",
  TENSORFLOW: "tensorflow",
  VITE: "vite",
  BUN: "bun",
  REDUX: "redux",
  SASS: "sass",
  JEST: "jest",
  CYPRESS: "cypress",
  PLAYWRIGHT: "playwright",
  TERRAFORM: "terraform",
  NGINX: "nginx",
  POSTMAN: "postman",
  THREEJS: "threejs",
  "THREE.JS": "threejs",
};

export function extractSkillIconIds(selectedUrls: string[]): string[] {
  const allItems = Object.values(techData).flat();
  const ids: string[] = [];

  for (const url of selectedUrls) {
    const item = allItems.find((t) => t.url === url);
    if (!item) continue;
    const mapped = SKILL_ICON_ALIASES[item.label];
    if (mapped && !ids.includes(mapped)) {
      ids.push(mapped);
    }
  }
  return ids;
}
