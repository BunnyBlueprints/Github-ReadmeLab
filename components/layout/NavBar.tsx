"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useProfileStore } from "@/lib/store";
import { Coffee, RotateCcw, Sparkles } from "lucide-react";

export default function NavBar() {
  const router = useRouter();
  const pathname = usePathname();
  const { currentStep, fetchedProfile, username, resetBuilder, resetAll } =
    useProfileStore();

  function handleLogoClick() {
    resetAll();
    if (pathname !== "/") {
      router.push("/");
    }
  }

  return (
    <header className="w-full max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 py-3 px-1 sm:px-2 md:px-4 border-b border-zinc-800/80 mb-4">
      <button
        type="button"
        onClick={handleLogoClick}
        className="flex items-center gap-2 text-left group focus:outline-none shrink-0"
      >
        <img src="/logo.svg" alt="ReadmeLab" className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg" />
        <div>
          <span className="text-xl sm:text-2xl md:text-3xl font-bold text-green-300 tracking-tight group-hover:text-green-200 transition">
            ReadmeLab
          </span>
          <span className="ml-1.5 sm:ml-2 text-[10px] sm:text-xs px-2 py-0.5 rounded-full bg-cyan-300/15 text-cyan-300 border border-cyan-300/30 font-medium">
            studio
          </span>
        </div>
      </button>

      <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
        <nav className="flex items-center gap-3 text-xs md:text-sm font-medium mr-1">
          <Link
            href="/templates"
            className={`transition ${
              pathname === "/templates"
                ? "text-green-300"
                : "text-zinc-400 hover:text-green-200"
            }`}
          >
            Templates
          </Link>
          <Link
            href="/guide"
            className={`transition ${
              pathname === "/guide"
                ? "text-green-300"
                : "text-zinc-400 hover:text-green-200"
            }`}
          >
            Guide
          </Link>
        </nav>

        {fetchedProfile && (
          <div className="flex items-center gap-2.5 bg-zinc-900/90 border border-zinc-700/80 rounded-full py-1 pl-1.5 pr-3.5 text-xs md:text-sm">
            <img
              src={fetchedProfile.avatar_url}
              alt={fetchedProfile.login}
              className="w-6 h-6 rounded-full"
            />
            <span className="text-green-200 font-medium">
              @{fetchedProfile.login}
            </span>
            <span className="hidden sm:inline text-zinc-400">
              · {fetchedProfile.public_repos} repos · {fetchedProfile.followers} followers
            </span>
          </div>
        )}

        {!fetchedProfile && username && currentStep > 0 && (
          <div className="text-xs px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-green-200">
            @{username}
          </div>
        )}

        <a
          href="https://buymeacoffee.com/bunnyblueprints"
          target="_blank"
          rel="noopener noreferrer"
          title="Support ReadmeLab"
          className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-amber-300 text-zinc-950 font-semibold text-xs md:text-sm hover:bg-amber-200 transition shadow-md shadow-amber-300/15"
        >
          <Coffee className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="whitespace-nowrap">Support</span>
        </a>

        {currentStep > 0 && pathname === "/" && (
          <button
            type="button"
            onClick={() => resetBuilder()}
            title="Reset all builder pages (keeps GitHub username)"
            className="flex items-center gap-1.5 px-3 py-2 rounded-full border border-zinc-700 text-zinc-300 hover:text-rose-300 hover:border-rose-400/50 text-xs md:text-sm transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        )}

        {currentStep === 0 && pathname === "/" && (
          <span className="hidden md:flex items-center gap-1.5 text-xs text-zinc-400 bg-zinc-900 px-3 py-1.5 rounded-full border border-zinc-800">
            <Sparkles className="w-3.5 h-3.5 text-green-300" />
            No Auth Required
          </span>
        )}
      </div>
    </header>
  );
}
