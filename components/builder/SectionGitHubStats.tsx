"use client";

import React from "react";
import { StatsUiOption, useProfileStore } from "@/lib/store";
import themes from "@/data/themes";
import UiOptionSelector, { UiOption } from "../shared/UiOptionSelector";
import SectionFooterNav from "./SectionFooterNav";

const STATS_UI_OPTIONS: UiOption<StatsUiOption>[] = [
  {
    id: "vertical-stack",
    title: "Classic Vertical Stack",
    description: "Full-width Stats, Streak, and Top Languages stacked cleanly.",
  },
  {
    id: "two-column",
    title: "2-Column Grid",
    description: "Places Stats & Streak side-by-side for a compact profile.",
  },
  {
    id: "activity-graph",
    title: "Stats + Activity Graph",
    description: "Combines your GitHub Stats card with a 20-week commit activity graph.",
  },
  {
    id: "summary-cards",
    title: "Summary Cards",
    description: "Profile Details, Repos per Language & Productive Time cards.",
  },
];

const SUMMARY_SUPPORTED_THEMES = new Set([
  "default",
  "2077",
  "dracula",
  "github",
  "github_dark",
  "gruvbox",
  "monokai",
  "nord_dark",
  "radical",
  "solarized",
  "solarized_dark",
  "tokyonight",
  "vue",
  "zenburn",
]);

export function mapSummaryTheme(theme: string): string {
  if (SUMMARY_SUPPORTED_THEMES.has(theme)) return theme;
  if (theme === "dark") return "github_dark";
  return "radical";
}

export default function SectionGitHubStats() {
  const { username, stats, updateStats } = useProfileStore();
  const user = username || "octocat";
  const summaryTheme = mapSummaryTheme(stats.theme);

  return (
    <div className="max-w-5xl mx-auto px-2 fade-on-appear">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-green-200">
          GitHub Stats &amp; Cards
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          Pick a layout, customize the theme across 75+ presets, and toggle cards.
        </p>
      </div>

      <UiOptionSelector
        label="Stats UI Layout"
        options={STATS_UI_OPTIONS}
        value={stats.ui}
        onChange={(ui) => updateStats({ ui })}
      />

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 mb-6">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-zinc-400">Theme:</span>
          <select
            value={stats.theme}
            onChange={(e) => updateStats({ theme: e.target.value })}
            className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-1.5 text-sm text-green-200 outline-none"
          >
            {themes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {stats.ui !== "summary-cards" ? (
          <>
            <button
              type="button"
              onClick={() => updateStats({ border: !stats.border })}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition ${
                stats.border
                  ? "bg-green-300 text-zinc-900 border-green-300"
                  : "bg-zinc-950 text-zinc-300 border-zinc-700"
              }`}
            >
              Border: {stats.border ? "On" : "Off"}
            </button>

            <button
              type="button"
              onClick={() =>
                updateStats({ lifetimeCommits: !stats.lifetimeCommits })
              }
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition ${
                stats.lifetimeCommits
                  ? "bg-green-300 text-zinc-900 border-green-300"
                  : "bg-zinc-950 text-zinc-300 border-zinc-700"
              }`}
            >
              Lifetime Commits: {stats.lifetimeCommits ? "On" : "Off"}
            </button>

            <button
              type="button"
              onClick={() =>
                updateStats({ privateCommits: !stats.privateCommits })
              }
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition ${
                stats.privateCommits
                  ? "bg-green-300 text-zinc-900 border-green-300"
                  : "bg-zinc-950 text-zinc-300 border-zinc-700"
              }`}
            >
              Private Commits: {stats.privateCommits ? "On" : "Off"}
            </button>
          </>
        ) : (
          <span className="text-xs text-zinc-400">
            Summary Cards use fixed card styles (using{" "}
            <code className="text-green-300">{summaryTheme}</code> theme).
          </span>
        )}
      </div>

      {/* Card visibility toggles */}
      {stats.ui !== "summary-cards" && (
        <div className="flex flex-wrap gap-4 mb-6 text-sm text-zinc-300">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={stats.showStats}
              onChange={(e) => updateStats({ showStats: e.target.checked })}
              className="accent-green-300 w-4 h-4"
            />
            GitHub Stats Card
          </label>
          {stats.ui !== "activity-graph" && (
            <>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={stats.showStreak}
                  onChange={(e) =>
                    updateStats({ showStreak: e.target.checked })
                  }
                  className="accent-green-300 w-4 h-4"
                />
                Streak Stats Card
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={stats.showTopLangs}
                  onChange={(e) =>
                    updateStats({ showTopLangs: e.target.checked })
                  }
                  className="accent-green-300 w-4 h-4"
                />
                Top Languages Card
              </label>
            </>
          )}
          {stats.ui === "activity-graph" && (
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={stats.showActivityGraph}
                onChange={(e) =>
                  updateStats({ showActivityGraph: e.target.checked })
                }
                className="accent-green-300 w-4 h-4"
              />
              Activity Graph
            </label>
          )}
        </div>
      )}

      {/* Live Preview */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex flex-col items-center gap-4">
        <p className="text-xs text-green-300/80">
          Live Card Previews (images may take a moment to render after changing themes)
        </p>

        {stats.ui === "summary-cards" ? (
          <div className="flex flex-wrap justify-center gap-3">
            <img
              src={`https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=${user}&theme=${summaryTheme}`}
              alt="Profile Details"
              className="max-w-full rounded"
            />
            <img
              src={`https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=${user}&theme=${summaryTheme}`}
              alt="Repos per Language"
              className="max-w-full rounded"
            />
            <img
              src={`https://github-profile-summary-cards.vercel.app/api/cards/productive-time?username=${user}&theme=${summaryTheme}`}
              alt="Productive Time"
              className="max-w-full rounded"
            />
          </div>
        ) : (
          <div
            className={
              stats.ui === "two-column"
                ? "grid grid-cols-1 md:grid-cols-2 gap-4 w-full items-center"
                : "flex flex-col items-center gap-4 w-full"
            }
          >
            {stats.showStats && (
              <img
                src={`https://github-readme-stats.shion.dev/api?username=${user}&theme=${stats.theme}&hide_border=${!stats.border}&include_all_commits=${stats.lifetimeCommits}&count_private=${stats.privateCommits}`}
                alt="GitHub Stats"
                className="max-w-full rounded"
              />
            )}
            {stats.showStreak && stats.ui !== "activity-graph" && (
              <img
                src={`https://streak-stats.demolab.com/?user=${user}&theme=${stats.theme}&hide_border=${!stats.border}`}
                alt="Streak Stats"
                className="max-w-full rounded"
              />
            )}
            {stats.showTopLangs && stats.ui !== "activity-graph" && (
              <img
                src={`https://github-readme-stats.shion.dev/api/top-langs/?username=${user}&theme=${stats.theme}&hide_border=${!stats.border}&include_all_commits=${stats.lifetimeCommits}&count_private=${stats.privateCommits}&layout=compact`}
                alt="Top Languages"
                className="max-w-full rounded"
              />
            )}
            {stats.ui === "activity-graph" && stats.showActivityGraph && (
              <img
                src={`https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=${user}&theme=${summaryTheme}`}
                alt="Activity Graph"
                className="max-w-full rounded"
              />
            )}
          </div>
        )}
      </div>

      <SectionFooterNav step={5} />
    </div>
  );
}
