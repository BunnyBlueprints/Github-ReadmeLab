"use client";

import React, { useState } from "react";
import { ExtrasUiOption, useProfileStore } from "@/lib/store";
import themes, {
  quoteThemes,
  visitorColors,
  visitorIcons,
} from "@/data/themes";
import UiOptionSelector, { UiOption } from "../shared/UiOptionSelector";
import GifPickerModal from "../shared/GifPickerModal";
import SectionFooterNav from "./SectionFooterNav";
import { Image as ImageIcon, Upload } from "lucide-react";

const EXTRAS_UI_OPTIONS: UiOption<ExtrasUiOption>[] = [
  {
    id: "standard",
    title: "Standard Sections",
    description: "Left-aligned headings with clean spacing between widgets.",
  },
  {
    id: "centered-grid",
    title: "Centered Showcase",
    description: "Centers all trophies, quotes, badges, and GIFs cleanly.",
  },
  {
    id: "compact",
    title: "Compact Flow",
    description: "Minimal spacing without extra section dividers.",
  },
];

export default function SectionExtras() {
  const { username, extras, updateExtras } = useProfileStore();
  const user = username || "octocat";
  const [gifTarget, setGifTarget] = useState<"divider" | "footer" | null>(null);
  const [gifModalTab, setGifModalTab] = useState<"online" | "upload">("online");

  return (
    <div className="max-w-5xl mx-auto px-2 fade-on-appear">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-green-200">
          Extras, Widgets & GIFs
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          Add GitHub Trophies, Visitor Counter, Dev Quotes, Top Repos, and animated GIF dividers or footers.
        </p>
      </div>

      <UiOptionSelector
        label="Extras Layout Style"
        options={EXTRAS_UI_OPTIONS}
        value={extras.ui}
        onChange={(ui) => updateExtras({ ui })}
      />

      <div className="space-y-6">
        {/* Trophies */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2.5 text-base font-semibold text-green-200 cursor-pointer">
              <input
                type="checkbox"
                checked={extras.trophyEnabled}
                onChange={(e) =>
                  updateExtras({ trophyEnabled: e.target.checked })
                }
                className="accent-green-300 w-4 h-4"
              />
              🏆 GitHub Trophies
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={extras.trophyTheme}
                onChange={(e) => updateExtras({ trophyTheme: e.target.value })}
                className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-green-200 outline-none"
              >
                {themes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() =>
                  updateExtras({ trophyBorder: !extras.trophyBorder })
                }
                className={`px-3 py-1.5 rounded-lg text-xs border ${
                  extras.trophyBorder
                    ? "bg-green-300 text-zinc-900 border-green-300"
                    : "bg-zinc-950 text-zinc-300 border-zinc-700"
                }`}
              >
                Border
              </button>
              <button
                type="button"
                onClick={() =>
                  updateExtras({ trophyBackground: !extras.trophyBackground })
                }
                className={`px-3 py-1.5 rounded-lg text-xs border ${
                  extras.trophyBackground
                    ? "bg-green-300 text-zinc-900 border-green-300"
                    : "bg-zinc-950 text-zinc-300 border-zinc-700"
                }`}
              >
                Background
              </button>
            </div>
          </div>
          <img
            src={`https://github-trophies.vercel.app/?username=${user}&theme=${
              extras.trophyTheme
            }&no-frame=${!extras.trophyBorder}&no-bg=${!extras.trophyBackground}&margin-w=4`}
            alt="GitHub Trophies"
            className="max-w-full mx-auto rounded"
          />
        </div>

        {/* Visitors Counter */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2.5 text-base font-semibold text-green-200 cursor-pointer">
              <input
                type="checkbox"
                checked={extras.visitorsEnabled}
                onChange={(e) =>
                  updateExtras({ visitorsEnabled: e.target.checked })
                }
                className="accent-green-300 w-4 h-4"
              />
              👀 Profile Visitors Counter
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={extras.visitorsColor}
                onChange={(e) =>
                  updateExtras({ visitorsColor: e.target.value })
                }
                className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-green-200 outline-none"
              >
                {visitorColors.map((c) => (
                  <option key={c} value={c}>
                    Color: {c}
                  </option>
                ))}
              </select>
              <select
                value={extras.visitorsIcon}
                onChange={(e) => updateExtras({ visitorsIcon: e.target.value })}
                className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-green-200 outline-none"
              >
                {visitorIcons.map((ic) => (
                  <option key={ic} value={ic}>
                    Icon: {ic}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <img
            src={`https://komarev.com/ghpvc/?username=${user}&icon=${extras.visitorsIcon}&color=${extras.visitorsColor}&style=for-the-badge`}
            alt="Visitors Badge"
            className="mx-auto"
          />
        </div>

        {/* Random Dev Quote */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2.5 text-base font-semibold text-green-200 cursor-pointer">
              <input
                type="checkbox"
                checked={extras.quoteEnabled}
                onChange={(e) =>
                  updateExtras({ quoteEnabled: e.target.checked })
                }
                className="accent-green-300 w-4 h-4"
              />
              ✍️ Random Dev Quote
            </label>

            <div className="flex items-center gap-2">
              <select
                value={extras.quoteTheme}
                onChange={(e) => updateExtras({ quoteTheme: e.target.value })}
                className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-green-200 outline-none"
              >
                {quoteThemes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() =>
                  updateExtras({
                    quoteLayout:
                      extras.quoteLayout === "horizontal"
                        ? "vertical"
                        : "horizontal",
                  })
                }
                className="px-3 py-1.5 rounded-lg text-xs border border-zinc-700 bg-zinc-950 text-zinc-200"
              >
                Layout: {extras.quoteLayout}
              </button>
            </div>
          </div>
          <img
            src={`https://quotes-github-readme.vercel.app/api?type=${extras.quoteLayout}&theme=${extras.quoteTheme}`}
            alt="Dev Quote"
            className="max-w-full mx-auto rounded"
          />
        </div>

        {/* Top Contributed Repos */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2.5 text-base font-semibold text-green-200 cursor-pointer">
              <input
                type="checkbox"
                checked={extras.topRepoEnabled}
                onChange={(e) =>
                  updateExtras({ topRepoEnabled: e.target.checked })
                }
                className="accent-green-300 w-4 h-4"
              />
              🔝 Top Contributed Repos
            </label>
            <select
              value={extras.topRepoTheme}
              onChange={(e) => updateExtras({ topRepoTheme: e.target.value })}
              className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-green-200 outline-none"
            >
              {themes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <img
            src={`https://github-contributor-stats.vercel.app/api?username=${user}&limit=5&theme=${extras.topRepoTheme}&combine_all_yearly_contributions=true`}
            alt="Top Contributed Repos"
            className="max-w-full mx-auto rounded"
          />
        </div>

        {/* Animated GIF Divider & Footer GIF */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm font-semibold text-green-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={extras.dividerGifEnabled}
                  onChange={(e) =>
                    updateExtras({ dividerGifEnabled: e.target.checked })
                  }
                  className="accent-green-300 w-4 h-4"
                />
                Animated Divider GIF
              </label>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setGifModalTab("online");
                    setGifTarget("divider");
                  }}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-800 text-xs text-green-200 hover:bg-zinc-700"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  Browse
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGifModalTab("upload");
                    setGifTarget("divider");
                  }}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-zinc-700 text-xs text-green-200 hover:bg-zinc-800"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Upload
                </button>
              </div>
            </div>
            {extras.dividerGifUrl && (
              <img
                src={extras.dividerGifUrl}
                alt="Divider GIF"
                className="w-full max-h-20 object-contain rounded"
              />
            )}
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm font-semibold text-green-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={extras.footerGifEnabled}
                  onChange={(e) =>
                    updateExtras({ footerGifEnabled: e.target.checked })
                  }
                  className="accent-green-300 w-4 h-4"
                />
                Footer Fun GIF
              </label>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setGifModalTab("online");
                    setGifTarget("footer");
                  }}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-800 text-xs text-green-200 hover:bg-zinc-700"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  Browse
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGifModalTab("upload");
                    setGifTarget("footer");
                  }}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-zinc-700 text-xs text-green-200 hover:bg-zinc-800"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Upload
                </button>
              </div>
            </div>
            {extras.footerGifUrl && (
              <img
                src={extras.footerGifUrl}
                alt="Footer GIF"
                className="mx-auto max-h-28 rounded"
              />
            )}
          </div>
        </div>
      </div>

      <GifPickerModal
        isOpen={gifTarget !== null}
        onClose={() => setGifTarget(null)}
        initialTab={gifModalTab}
        currentUrl={
          gifTarget === "divider" ? extras.dividerGifUrl : extras.footerGifUrl
        }
        onSelect={(url) => {
          if (gifTarget === "divider") updateExtras({ dividerGifUrl: url });
          if (gifTarget === "footer") updateExtras({ footerGifUrl: url });
        }}
      />

      <SectionFooterNav step={6} />
    </div>
  );
}
