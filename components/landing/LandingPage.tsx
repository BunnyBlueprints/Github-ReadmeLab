"use client";

import React, { useEffect, useState } from "react";
import { useProfileStore } from "@/lib/store";
import { matchLanguagesToTechUrls } from "@/lib/searchFilter";
import {
  ArrowRight,
  BarChart3,
  Cpu,
  Eye,
  GitBranch,
  Globe,
  Image as ImageIcon,
  Layers,
  Loader2,
  Sparkles,
  Terminal,
  Upload,
  Zap,
} from "lucide-react";

const WORDS = [
  { text: "Standout", color: "text-green-300" },
  { text: "Animated", color: "text-cyan-300" },
  { text: "Interactive", color: "text-amber-200" },
  { text: "Developer", color: "text-rose-200" },
];

const FEATURES = [
  {
    name: "Auto-Fetch GitHub Profile",
    description:
      "Enter your GitHub username with zero login required. ReadmeLab fetches your bio, avatar, social links, and top repo languages automatically.",
    icon: Zap,
  },
  {
    name: "Online & Local GIF Uploads",
    description:
      "Browse curated developer GIFs, search online, paste any URL, or upload GIFs directly from your computer.",
    icon: Upload,
  },
  {
    name: "Multiple UI Layouts per Section",
    description:
      "Switch between 3–4 distinct layouts for every section: terminal JSON bios, split GIFs, SkillIcons grids, 2-column stats, and more.",
    icon: Layers,
  },
  {
    name: "300+ Tech Stack Badges",
    description:
      "Search across 10 categories or use your auto-detected languages. Render as Shields.io badges or SkillIcons.",
    icon: Cpu,
  },
  {
    name: "Flex Your GitHub Stats",
    description:
      "75+ themes for Stats, Streak, Top Languages, Activity Graph, Summary Cards, and GitHub Trophies.",
    icon: BarChart3,
  },
  {
    name: "Live GitHub Demo Showcase",
    description:
      "Preview your exact README.md inside a realistic GitHub Light/Dark simulator before exporting.",
    icon: Eye,
  },
  {
    name: "1-Click Repo Create & Push",
    description:
      "Create your username/username repository and push README.md (plus uploaded GIFs) directly from ReadmeLab.",
    icon: GitBranch,
  },
  {
    name: "20+ Social & Donation Links",
    description:
      "Connect X, LinkedIn, Bluesky, Discord, YouTube, Buy Me a Coffee, Ko-Fi, GitHub Sponsors, and more.",
    icon: Globe,
  },
];

export default function LandingPage() {
  const { username, setUsername, hydrateFromProfile, setStep } = useProfileStore();
  const [input, setInput] = useState(username);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    setInput(username);
  }, [username]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % WORDS.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  async function startWithUsername(targetUsername: string) {
    const trimmed = targetUsername.trim().replace(/^@/, "");
    if (!trimmed) {
      setError("Please enter a valid GitHub username.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const res = await fetch(
        `/api/github/profile?username=${encodeURIComponent(trimmed)}`
      );
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Could not fetch GitHub profile.");
        setLoading(false);
        return;
      }

      const autoTech = matchLanguagesToTechUrls(data.topLanguages || []);
      hydrateFromProfile(data, autoTech);
      setStep(1);
    } catch {
      setUsername(trimmed);
      setStep(1);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    startWithUsername(input);
  }

  const previewUser = input.trim().replace(/^@/, "") || "your-username";

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 fade-on-appear relative">
      {/* Subtle Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[380px] rounded-full bg-gradient-to-tr from-green-400/10 via-cyan-400/10 to-transparent blur-3xl -z-10"
      />

      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-center py-6 sm:py-10 md:py-16 gap-8 lg:gap-12">
        <div className="lg:col-span-7 min-w-0 space-y-5 sm:space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-green-300/30 text-green-300 text-[11px] sm:text-xs font-medium shadow-sm max-w-full">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
            <span className="truncate">ReadmeLab · Zero-Auth GitHub Profile Studio</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-tight text-zinc-50">
            Build a{" "}
            <span className={`${WORDS[wordIndex].color} transition-colors`}>
              {WORDS[wordIndex].text}
            </span>{" "}
            <br className="hidden sm:inline" />
            GitHub Profile README
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed">
            Enter your GitHub username to auto-fetch your profile, customize every section with multiple UI layouts &amp; GIFs, preview it live, and push straight to GitHub.
          </p>

          {/* Command-style Username Input */}
          <form onSubmit={handleSubmit} className="pt-2 max-w-xl">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-2 rounded-2xl bg-zinc-900/90 border border-zinc-700/80 focus-within:border-green-300 shadow-xl shadow-black/40 transition">
              <div className="flex items-center flex-1 px-3 gap-2">
                <Terminal className="w-4 h-4 text-green-300 shrink-0" />
                <span className="text-zinc-500 text-sm font-mono select-none hidden sm:inline">
                  github.com/
                </span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="username"
                  autoFocus
                  className="w-full bg-transparent py-2 text-base sm:text-lg font-mono text-green-100 placeholder-zinc-500 outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-green-300 text-zinc-950 font-semibold hover:bg-green-200 transition shadow-md shadow-green-300/20 disabled:opacity-60 shrink-0"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Fetching...
                  </>
                ) : (
                  <>
                    Launch Studio
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            {error && (
              <p className="mt-3 text-sm text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-xl px-3.5 py-2.5">
                {error}
              </p>
            )}
          </form>
        </div>

        {/* Right Column: Interactive Mini GitHub Profile Card */}
        <div className="lg:col-span-5 min-w-0 w-full">
          <div className="rounded-2xl bg-[#0d1117] border border-zinc-800 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#161b22] border-b border-zinc-800 text-xs font-mono text-zinc-400">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                <span className="ml-2 text-zinc-300">
                  {previewUser} / <strong className="text-white">README.md</strong>
                </span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-green-300/15 text-green-300">
                Live Preview
              </span>
            </div>

            <div className="p-5 space-y-4 text-zinc-200">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.svg"
                  alt="ReadmeLab"
                  className="w-10 h-10 rounded-xl border border-zinc-700"
                />
                <div>
                  <p className="font-bold text-base text-white">
                    Hi there, I&apos;m {previewUser} 👋
                  </p>
                  <p className="text-xs text-zinc-400">
                    Building cool things on GitHub · Open Source
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#161b22] border border-zinc-800 p-3 font-mono text-xs text-green-300/90 space-y-1">
                <p className="text-zinc-500">// Auto-detected &amp; customizable</p>
                <p>🔭 Currently building: Something awesome</p>
                <p>🌱 Learning: Full-Stack &amp; AI</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {["TypeScript", "React", "Next.js", "Python", "Docker"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-zinc-800/90 border border-zinc-700/70 text-[11px] font-medium text-cyan-200"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                <div className="rounded-lg bg-[#161b22] border border-zinc-800 p-2">
                  <ImageIcon className="w-4 h-4 text-green-300 mx-auto mb-1" />
                  <p className="text-[10px] text-zinc-400">Local &amp; Web GIFs</p>
                </div>
                <div className="rounded-lg bg-[#161b22] border border-zinc-800 p-2">
                  <Layers className="w-4 h-4 text-cyan-300 mx-auto mb-1" />
                  <p className="text-[10px] text-zinc-400">Multi-UI Layouts</p>
                </div>
                <div className="rounded-lg bg-[#161b22] border border-zinc-800 p-2">
                  <GitBranch className="w-4 h-4 text-amber-200 mx-auto mb-1" />
                  <p className="text-[10px] text-zinc-400">1-Click Push</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="py-12 border-t border-zinc-800/70">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-green-300">
            Why ReadmeLab
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-bold text-zinc-50">
            Everything you need to craft your GitHub profile
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.name}
                className="flex flex-col gap-3 p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-green-300/40 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-green-300/15 text-green-300 border border-green-300/30 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-green-200">
                    {f.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 border-t border-zinc-800/70">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <h2 className="text-2xl font-bold text-zinc-200">
            Frequently Asked Questions
          </h2>
          <div className="md:col-span-2 space-y-6 text-sm text-zinc-400">
            <div>
              <h3 className="text-base font-semibold text-green-200 mb-1">
                Do I need to sign in to build my README?
              </h3>
              <p>
                No! Just enter your GitHub username. ReadmeLab fetches your public profile details automatically with zero authentication required.
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-green-200 mb-1">
                Can I upload a GIF from my computer?
              </h3>
              <p>
                Yes! In the GIF picker, you can browse curated GIFs, paste any URL, or upload a local GIF directly from your system. When you use 1-click Create Repo &amp; Push, ReadmeLab uploads your local GIF into an <code className="text-green-300">assets/</code> folder in your repo automatically.
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-green-200 mb-1">
                Can I push directly to GitHub from ReadmeLab?
              </h3>
              <p>
                Yes. On the final Demo Showcase step, you can copy/download your <code className="text-green-300">README.md</code> manually or use a one-time GitHub Personal Access Token to create your <code className="text-green-300">username/username</code> repo and push it directly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
