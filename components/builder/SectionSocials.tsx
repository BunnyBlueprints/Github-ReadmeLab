"use client";

import React from "react";
import { SocialsUiOption, useProfileStore } from "@/lib/store";
import { socialPlatforms } from "@/data/socials";
import UiOptionSelector, { UiOption } from "../shared/UiOptionSelector";
import SectionFooterNav from "./SectionFooterNav";

const SOCIALS_UI_OPTIONS: UiOption<SocialsUiOption>[] = [
  {
    id: "badges",
    title: "Shields.io Badges",
    description: "Colorful branded badges with customizable styles.",
  },
  {
    id: "icons-only",
    title: "Social Pill Style",
    description: "Compact Shields.io social-style pills aligned in a row.",
  },
  {
    id: "text-pills",
    title: "Clean Text Links",
    description: "Minimalist bold Markdown links separated by dots.",
  },
];

export default function SectionSocials() {
  const { socials, setSocialValue, updateSocialsConfig } = useProfileStore();

  const activeSocials = socialPlatforms.filter(
    (p) => socials.values[p.id] && socials.values[p.id].trim() !== ""
  );
  const previewSocials =
    activeSocials.length > 0 ? activeSocials : socialPlatforms.slice(0, 4);

  return (
    <div className="max-w-5xl mx-auto px-2 fade-on-appear">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-green-200">
          Social & Contact Links
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          Add any platforms you want to showcase. Leave unused fields blank.
        </p>
      </div>

      <UiOptionSelector
        label="Socials UI Style"
        options={SOCIALS_UI_OPTIONS}
        value={socials.ui}
        onChange={(ui) => updateSocialsConfig({ ui })}
      />

      {socials.ui === "badges" && (
        <div className="flex items-center gap-3 mb-5 bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3 w-fit">
          <span className="text-xs font-medium text-zinc-400">Badge Style:</span>
          <select
            value={socials.badgeStyle}
            onChange={(e) =>
              updateSocialsConfig({
                badgeStyle: e.target.value as
                  | "for-the-badge"
                  | "flat"
                  | "flat-square"
                  | "plastic",
              })
            }
            className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-1.5 text-sm text-green-200 outline-none"
          >
            <option value="for-the-badge">For the badge</option>
            <option value="flat">Flat</option>
            <option value="flat-square">Flat Square</option>
            <option value="plastic">Plastic</option>
          </select>
        </div>
      )}

      {/* Live Socials Preview */}
      <div className="mb-6 bg-[#0d1117] border border-zinc-800 rounded-2xl p-4">
        <p className="text-[11px] uppercase tracking-wider text-zinc-500 mb-3">
          Live Socials Preview{" "}
          {activeSocials.length === 0 && "(Sample — enter usernames below to customize)"}
        </p>
        {socials.ui === "text-pills" ? (
          <div className="flex flex-wrap items-center gap-2 text-sm text-blue-400 font-semibold">
            {previewSocials.map((p, idx) => (
              <React.Fragment key={p.id}>
                <span className="hover:underline cursor-default">{p.label}</span>
                {idx < previewSocials.length - 1 && (
                  <span className="text-zinc-500">·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {previewSocials.map((p) => (
              <img
                key={p.id}
                src={`${p.badgeUrl}&style=${
                  socials.ui === "icons-only" ? "social" : socials.badgeStyle
                }`}
                alt={p.label}
                className="h-7 rounded"
              />
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {socialPlatforms.map((platform) => (
          <div
            key={platform.id}
            className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-3.5 focus-within:border-green-300/60 transition"
          >
            <label
              htmlFor={`social-${platform.id}`}
              className="block text-xs font-semibold text-green-300 mb-1.5"
            >
              {platform.label}
            </label>
            <input
              id={`social-${platform.id}`}
              type="text"
              value={socials.values[platform.id] || ""}
              onChange={(e) => setSocialValue(platform.id, e.target.value)}
              placeholder={platform.placeholder}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-green-300"
            />
          </div>
        ))}
      </div>

      <SectionFooterNav step={3} />
    </div>
  );
}
