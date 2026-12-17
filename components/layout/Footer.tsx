"use client";

import React from "react";
import Link from "next/link";
import { Github, Scale } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-800/80 mt-16 py-6 px-4 text-xs md:text-sm text-zinc-500">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <p>
          ReadmeLab — GitHub Profile README Studio · Free to Use · No Authentication Required
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/templates" className="text-zinc-400 hover:text-green-200 transition text-xs">
            Templates
          </Link>
          <Link href="/guide" className="text-zinc-400 hover:text-green-200 transition text-xs">
            Guide
          </Link>
          <a
            href="https://giphy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-zinc-200 transition text-xs"
          >
            GIFs Powered by <strong className="text-zinc-200">GIPHY</strong>
          </a>

          <span className="inline-flex items-center gap-1.5 text-zinc-400">
            <Scale className="w-3.5 h-3.5 text-green-300" />
            All Rights Reserved
          </span>

          <a
            href="https://github.com/BunnyBlueprints"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 hover:border-green-300/60 text-zinc-300 hover:text-green-300 transition"
          >
            <Github className="w-3.5 h-3.5" />
            <span>
              Developed by <strong className="text-green-300">BunnyBlueprints</strong>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
