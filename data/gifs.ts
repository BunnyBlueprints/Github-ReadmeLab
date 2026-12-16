export interface GifItem {
  id: string;
  title: string;
  category: "coding" | "greeting" | "terminal" | "vibe" | "banner";
  url: string;
}

export const curatedGifs: GifItem[] = [
  {
    id: "wave-hand",
    title: "Waving Hand",
    category: "greeting",
    url: "https://raw.githubusercontent.com/MartinHeinz/MartinHeinz/master/wave.gif",
  },
  {
    id: "coding-cat",
    title: "Coding Cat",
    category: "coding",
    url: "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif",
  },
  {
    id: "typing-laptop",
    title: "Fast Typing",
    category: "coding",
    url: "https://media.giphy.com/media/13HgwGsXF0aiGY/giphy.gif",
  },
  {
    id: "hacker-terminal",
    title: "Terminal Matrix",
    category: "terminal",
    url: "https://media.giphy.com/media/A06UFEx8jxEwU/giphy.gif",
  },
  {
    id: "dev-desk",
    title: "Developer Desk Setup",
    category: "coding",
    url: "https://media.giphy.com/media/qgQUggAC3Pfv687qPC/giphy.gif",
  },
  {
    id: "rocket-launch",
    title: "Rocket Ship",
    category: "vibe",
    url: "https://media.giphy.com/media/3o7btZ3T6y3JTmjg4w/giphy.gif",
  },
  {
    id: "coffee-code",
    title: "Coffee & Code",
    category: "vibe",
    url: "https://media.giphy.com/media/3oKIPnAiaMCws8nOsE/giphy.gif",
  },
  {
    id: "pixel-computer",
    title: "Retro Pixel PC",
    category: "coding",
    url: "https://media.giphy.com/media/RbDKaczqWovIugyJmW/giphy.gif",
  },
  {
    id: "rainbow-line",
    title: "Animated Neon Divider",
    category: "banner",
    url: "https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif",
  },
  {
    id: "astronaut",
    title: "Floating Astronaut",
    category: "vibe",
    url: "https://media.giphy.com/media/5t9IcXiBCyw60XPpGu/giphy.gif",
  },
  {
    id: "cyber-city",
    title: "Cyberpunk City",
    category: "banner",
    url: "https://media.giphy.com/media/fV1yB2n3qG93oJ2eH6/giphy.gif",
  },
  {
    id: "hi-octocat",
    title: "Octocat Wave",
    category: "greeting",
    url: "https://media.giphy.com/media/du3J3cXyzhj75IOgvA/giphy.gif",
  },
];
