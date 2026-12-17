"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useProfileStore } from "@/lib/store";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import { ArrowRight, Sparkles } from "lucide-react";

interface TemplatePreset {
  id: string;
  name: string;
  tag: string;
  description: string;
  highlights: string[];
  apply: () => void;
}

export default function TemplatesClient() {
  const router = useRouter();
  const { updateHeader, updateAbout, updateTechConfig, updateStats, updateExtras, setStep } =
    useProfileStore();

  const presets: TemplatePreset[] = [
    {
      id: "gif-showcase",
      name: "Full-Stack GIF Showcase",
      tag: "Most Popular",
      description:
        "Full-width retro pixel developer GIF banner on top, centered emoji bio lines, SkillIcons grid, and 2-column GitHub Stats.",
      highlights: ["Banner GIF + Greeting", "SkillIcons Grid", "2-Column Stats", "Visitors Counter"],
      apply: () => {
        updateHeader({
          ui: "gif-banner",
          gifFullWidth: true,
          gifUrl: "https://media.giphy.com/media/RbDKaczqWovIugyJmW/giphy.gif",
        });
        updateAbout({ ui: "bullet-list" });
        updateTechConfig({ ui: "skill-icons", skillIconsTheme: "dark" });
        updateStats({ ui: "two-column", theme: "radical", border: true });
        updateExtras({ visitorsEnabled: true, trophyEnabled: true });
        setStep(1);
        router.push("/");
      },
    },
    {
      id: "terminal-dev",
      name: "Terminal & JSON Developer",
      tag: "Minimalist",
      description:
        "Animated Typing SVG header paired with a JSON code-block bio, Shields.io flat-square badges, and Activity Graph.",
      highlights: ["Typing SVG Header", "JSON Code Block Bio", "Flat-Square Badges", "Activity Graph"],
      apply: () => {
        updateHeader({ ui: "typing-svg" });
        updateAbout({ ui: "code-block" });
        updateTechConfig({ ui: "categorized-badges", badgeStyle: "flat-square" });
        updateStats({ ui: "activity-graph", theme: "tokyonight", border: true });
        updateExtras({ quoteEnabled: true, visitorsEnabled: true });
        setStep(1);
        router.push("/");
      },
    },
    {
      id: "split-gif",
      name: "Split Bio + Coding Cat GIF",
      tag: "Creative",
      description:
        "Capsule gradient wave header with your bio on the left, an animated coding GIF on the right, and centered badge wall.",
      highlights: ["Capsule Wave Banner", "Bio + Side GIF", "Centered Badge Wall", "Dev Quotes"],
      apply: () => {
        updateHeader({ ui: "capsule-wave" });
        updateAbout({
          ui: "split-gif",
          sideGifUrl: "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif",
        });
        updateTechConfig({ ui: "badge-wall", badgeStyle: "for-the-badge" });
        updateStats({ ui: "vertical-stack", theme: "dracula", border: false });
        updateExtras({ quoteEnabled: true, dividerGifEnabled: true });
        setStep(1);
        router.push("/");
      },
    },
    {
      id: "clean-summary",
      name: "Clean Open-Source Summary",
      tag: "Recruiter-Ready",
      description:
        "Clean typographic header, minimalist bio paragraph, SkillIcons tech stack, and GitHub Summary Cards.",
      highlights: ["Minimalist Title", "Minimal Paragraph", "Summary Cards", "Top Contributed Repos"],
      apply: () => {
        updateHeader({ ui: "minimal" });
        updateAbout({ ui: "minimal" });
        updateTechConfig({ ui: "skill-icons", skillIconsTheme: "dark" });
        updateStats({ ui: "summary-cards", theme: "github_dark" });
        updateExtras({ topRepoEnabled: true, trophyEnabled: false });
        setStep(1);
        router.push("/");
      },
    },
  ];

  return (
    <div className="min-h-screen w-full flex flex-col max-w-[100vw] overflow-x-hidden px-3 py-3 sm:px-5 md:px-6 md:py-5">
      <NavBar />

      <main className="flex-1 max-w-6xl w-full mx-auto py-8 space-y-10 fade-on-appear">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-green-300/30 text-green-300 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            Free GitHub Profile README Templates
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-zinc-50 tracking-tight">
            GitHub Profile README Templates
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Pick a ready-made layout preset below to load it directly into ReadmeLab Studio, customize with your GitHub username and GIFs, and push to GitHub in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {presets.map((preset) => (
            <div
              key={preset.id}
              className="flex flex-col justify-between p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-green-300/50 transition space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-bold text-green-200">{preset.name}</h2>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-cyan-300/15 text-cyan-300 border border-cyan-300/30 font-medium">
                    {preset.tag}
                  </span>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {preset.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {preset.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-xs px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-300"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={preset.apply}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-300 text-zinc-950 font-semibold text-sm hover:bg-green-200 transition"
              >
                Use This Template in Studio
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
