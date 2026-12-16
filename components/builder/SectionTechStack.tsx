"use client";

import React, { useMemo, useState } from "react";
import { TechUiOption, useProfileStore } from "@/lib/store";
import { extractSkillIconIds, searchTechFilter } from "@/lib/searchFilter";
import UiOptionSelector, { UiOption } from "../shared/UiOptionSelector";
import SectionFooterNav from "./SectionFooterNav";
import { Plus, Search, X } from "lucide-react";

const TECH_UI_OPTIONS: UiOption<TechUiOption>[] = [
  {
    id: "categorized-badges",
    title: "Shields.io Badges",
    description: "Classic crisp Shields.io badges in your chosen style.",
  },
  {
    id: "skill-icons",
    title: "SkillIcons Grid",
    description: "Modern square SVG tech icons via skillicons.dev (dark or light).",
  },
  {
    id: "badge-wall",
    title: "Centered Badge Wall",
    description: "All selected tech badges centered in a symmetrical showcase.",
  },
];

const CATEGORY_LABELS: Record<string, string> = {
  lang: "Languages",
  hosting: "Hosting / Cloud / SaaS",
  frameworks: "Frameworks, Platforms & Libraries",
  servers: "Servers",
  database: "Databases / ORM",
  design: "Design",
  ml: "ML / DL",
  cicdvcs: "CI / CD & VCS",
  testing: "Testing",
  others: "Others & Gaming",
};

function parseBadgeImageUrl(markdownBadge: string, style: string): string {
  const match = markdownBadge.match(/\((https?:\/\/[^)]+)\)/);
  if (!match) return "";
  return match[1].replaceAll("for-the-badge", style);
}

export default function SectionTechStack() {
  const { tech, toggleTech, updateTechConfig } = useProfileStore();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => searchTechFilter(search), [search]);
  const hasAnyResults = Object.values(filtered).some((arr) => arr.length > 0);

  const skillIconIds = useMemo(
    () => extractSkillIconIds(tech.selected),
    [tech.selected]
  );

  return (
    <div className="max-w-6xl mx-auto px-2 fade-on-appear">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-green-200">
            Tech Stack
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Select from 300+ technologies. Detected repo languages are pre-selected automatically!
          </p>
        </div>
        <span className="text-xs px-3 py-1.5 rounded-full bg-green-300/15 text-green-300 border border-green-300/30 font-semibold w-fit">
          {tech.selected.length} Selected
        </span>
      </div>

      <UiOptionSelector
        label="Tech Stack UI Style"
        options={TECH_UI_OPTIONS}
        value={tech.ui}
        onChange={(ui) => updateTechConfig({ ui })}
      />

      {/* Search & Style Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-5 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tech (e.g. React, Python, Docker, Tailwind)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 outline-none focus:border-green-300"
          />
        </div>

        {tech.ui === "skill-icons" ? (
          <div className="flex items-center gap-3">
            <span className="text-xs text-zinc-400">Icon Theme:</span>
            <select
              value={tech.skillIconsTheme}
              onChange={(e) =>
                updateTechConfig({
                  skillIconsTheme: e.target.value as "dark" | "light",
                })
              }
              className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-green-200 outline-none"
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-xs text-zinc-400">Badge Style:</span>
            <select
              value={tech.badgeStyle}
              onChange={(e) =>
                updateTechConfig({
                  badgeStyle: e.target.value as
                    | "for-the-badge"
                    | "flat"
                    | "flat-square"
                    | "plastic",
                })
              }
              className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-green-200 outline-none"
            >
              <option value="for-the-badge">For the badge</option>
              <option value="flat">Flat</option>
              <option value="flat-square">Flat Square</option>
              <option value="plastic">Plastic</option>
            </select>
          </div>
        )}
      </div>

      {/* Live Tech Stack Preview */}
      <div className="mb-6 bg-[#0d1117] border border-zinc-800 rounded-2xl p-4">
        <p className="text-[11px] uppercase tracking-wider text-zinc-500 mb-3">
          Live Tech Stack Preview{" "}
          {tech.selected.length === 0 && "(Sample — click technologies below to customize)"}
        </p>

        {tech.ui === "skill-icons" ? (
          <img
            src={`https://skillicons.dev/icons?i=${
              skillIconIds.length > 0
                ? skillIconIds.join(",")
                : "ts,react,nextjs,tailwind,docker"
            }&theme=${tech.skillIconsTheme}`}
            alt="SkillIcons Preview"
            className="max-w-full"
          />
        ) : (
          <div
            className={`flex flex-wrap gap-2 ${
              tech.ui === "badge-wall" ? "justify-center" : "justify-start"
            }`}
          >
            {tech.selected.length > 0 ? (
              tech.selected.map((mdBadge, i) => {
                const imgUrl = parseBadgeImageUrl(mdBadge, tech.badgeStyle);
                return imgUrl ? (
                  <img
                    key={i}
                    src={imgUrl}
                    alt="Tech badge"
                    className="h-7 rounded"
                  />
                ) : null;
              })
            ) : (
              <>
                <img
                  src={`https://img.shields.io/badge/TypeScript-%23007ACC.svg?style=${tech.badgeStyle}&logo=typescript&logoColor=white`}
                  alt="TypeScript"
                  className="h-7 rounded"
                />
                <img
                  src={`https://img.shields.io/badge/React-%2320232a.svg?style=${tech.badgeStyle}&logo=react&logoColor=%2361DAFB`}
                  alt="React"
                  className="h-7 rounded"
                />
                <img
                  src={`https://img.shields.io/badge/Docker-%230db7ed.svg?style=${tech.badgeStyle}&logo=docker&logoColor=white`}
                  alt="Docker"
                  className="h-7 rounded"
                />
              </>
            )}
          </div>
        )}
      </div>

      {!hasAnyResults && (
        <div className="text-center py-12 text-rose-300 bg-zinc-900/40 rounded-2xl border border-zinc-800">
          No technologies found matching &ldquo;{search}&rdquo;.
        </div>
      )}

      {/* Categorized Pills */}
      <div className="space-y-6">
        {Object.entries(filtered).map(([cat, items]) => {
          if (items.length === 0) return null;
          return (
            <div
              key={cat}
              className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-4"
            >
              <h3 className="text-xs uppercase tracking-wider font-semibold text-green-300 mb-3">
                {CATEGORY_LABELS[cat] || cat} ({items.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => {
                  const active = tech.selected.includes(item.url);
                  return (
                    <button
                      key={`${cat}-${item.label}`}
                      type="button"
                      onClick={() => toggleTech(item.url)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition border ${
                        active
                          ? "bg-green-300 text-zinc-900 border-green-300 shadow-sm"
                          : "bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-green-300/50"
                      }`}
                    >
                      <span>{item.label}</span>
                      {active ? (
                        <X className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 text-zinc-500" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <SectionFooterNav step={4} />
    </div>
  );
}
