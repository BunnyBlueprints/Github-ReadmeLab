import type { Metadata } from "next";
import Link from "next/link";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "How to Create a GitHub Profile README (2026 Guide) | ReadmeLab",
  description:
    "Step-by-step guide to creating a standout GitHub Profile README with animated GIFs, tech stack badges, and stats cards — or generating it automatically with ReadmeLab.",
  alternates: {
    canonical: "/guide",
  },
};

const STEPS = [
  {
    title: "1. Enter your GitHub username on ReadmeLab",
    body: "Open ReadmeLab and type your GitHub username. No login or OAuth is required — ReadmeLab automatically fetches your public bio, avatar, social handles, and top repository languages.",
  },
  {
    title: "2. Pick your Header & Animated GIF",
    body: "Choose between a full-width Banner GIF + Greeting, Typing SVG banner, Capsule Wave gradient, or a minimalist title. You can browse curated GIFs, search GIPHY, paste any URL, or upload a local GIF from your computer.",
  },
  {
    title: "3. Customize About Me, Socials & Tech Stack",
    body: "Select from multiple UI layouts per section — including emoji bullet lists, split bio + side GIF, JSON code blocks, SkillIcons grids, and 300+ Shields.io tech badges.",
  },
  {
    title: "4. Add GitHub Stats, Trophies & Extras",
    body: "Pick from 75+ themes for GitHub Stats, Streak, Top Languages, Summary Cards, Trophies, Visitor Counter, and Random Dev Quotes.",
  },
  {
    title: "5. Preview Live & Push to Your Special Repo",
    body: "Review your README inside the GitHub Light/Dark simulator, toggle Left or Center alignment, and either copy/download README.md or use 1-Click Create Repo & Push to publish username/username directly.",
  },
];

export default function GuidePage() {
  return (
    <div className="min-h-screen w-full flex flex-col max-w-[100vw] overflow-x-hidden px-3 py-3 sm:px-5 md:px-6 md:py-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Create a GitHub Profile README",
            description:
              "Create a standout GitHub Profile README with GIFs, tech stack badges, and stats cards in under 60 seconds using ReadmeLab.",
            step: STEPS.map((s, idx) => ({
              "@type": "HowToStep",
              position: idx + 1,
              name: s.title,
              text: s.body,
            })),
          }),
        }}
      />

      <NavBar />

      <main className="flex-1 max-w-4xl w-full mx-auto py-8 space-y-10 fade-on-appear">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-green-300/30 text-green-300 text-xs font-medium">
            <BookOpen className="w-3.5 h-3.5 text-cyan-300" />
            Step-by-Step GitHub Profile Guide
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-zinc-50 tracking-tight leading-tight">
            How to Create a GitHub Profile README in 60 Seconds
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            A GitHub Profile README appears at the top of your GitHub profile page when you create a public repository matching your exact username (for example, <code className="text-green-300">octocat/octocat</code>) with a <code className="text-green-300">README.md</code> file.
          </p>
        </div>

        <div className="space-y-4">
          {STEPS.map((step) => (
            <div
              key={step.title}
              className="p-5 sm:p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2"
            >
              <h2 className="text-lg sm:text-xl font-bold text-green-200 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-300 shrink-0" />
                {step.title}
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed pl-7">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-green-300/10 via-zinc-900 to-cyan-300/10 border border-green-300/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-bold text-zinc-50">
              Ready to build your GitHub Profile README?
            </h3>
            <p className="text-sm text-zinc-400">
              Zero login required. Free to use and preview live.
            </p>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-green-300 text-zinc-950 font-semibold text-sm hover:bg-green-200 transition shrink-0"
          >
            Open ReadmeLab Studio
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
