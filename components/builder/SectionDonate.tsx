"use client";

import React from "react";
import { DonateUiOption, useProfileStore } from "@/lib/store";
import UiOptionSelector, { UiOption } from "../shared/UiOptionSelector";
import SectionFooterNav from "./SectionFooterNav";

const DONATE_UI_OPTIONS: UiOption<DonateUiOption>[] = [
  {
    id: "badges",
    title: "Donation Badges",
    description: "Left-aligned Shields.io sponsorship & tip badges.",
  },
  {
    id: "branded-cards",
    title: "Support Section",
    description: "Clean section heading with prominent support buttons.",
  },
  {
    id: "centered-callout",
    title: "Centered Callout",
    description: "Centered footer callout inviting visitors to sponsor you.",
  },
];

const DONATE_FIELDS = [
  {
    key: "buymeacoffee" as const,
    label: "Buy Me a Coffee",
    placeholder: "Buy Me a Coffee Username",
    img: "/bmc.svg",
    badge:
      "https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black",
  },
  {
    key: "paypal" as const,
    label: "PayPal.Me",
    placeholder: "PayPal.Me Username",
    img: "/paypal.svg",
    badge:
      "https://img.shields.io/badge/PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white",
  },
  {
    key: "patreon" as const,
    label: "Patreon",
    placeholder: "Patreon Username",
    img: "/patreon.svg",
    badge:
      "https://img.shields.io/badge/Patreon-F96854?style=for-the-badge&logo=patreon&logoColor=white",
  },
  {
    key: "kofi" as const,
    label: "Ko-Fi",
    placeholder: "Ko-Fi Username",
    img: "/kofi.svg",
    badge:
      "https://img.shields.io/badge/Ko--fi-F16061?style=for-the-badge&logo=ko-fi&logoColor=white",
  },
  {
    key: "githubSponsors" as const,
    label: "GitHub Sponsors",
    placeholder: "GitHub Username",
    img: "/logo.svg",
    badge:
      "https://img.shields.io/badge/Sponsor-EA4AAA?style=for-the-badge&logo=github-sponsors&logoColor=white",
  },
];

export default function SectionDonate() {
  const { donate, updateDonate } = useProfileStore();

  const activeFields = DONATE_FIELDS.filter(
    (f) => donate[f.key] && donate[f.key].trim() !== ""
  );
  const previewFields =
    activeFields.length > 0 ? activeFields : DONATE_FIELDS.slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-2 fade-on-appear">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-green-200">
          Donations & Sponsorships
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          Optional: add links so people can support your open-source work.
        </p>
      </div>

      <UiOptionSelector
        label="Donate UI Style"
        options={DONATE_UI_OPTIONS}
        value={donate.ui}
        onChange={(ui) => updateDonate({ ui })}
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-5 flex justify-center">
          <img
            src="/donate.svg"
            alt="Donate"
            className="w-8/12 aspect-square select-none pointer-events-none -rotate-3"
            draggable={false}
          />
        </div>

        <div className="md:col-span-7 space-y-4">
          {DONATE_FIELDS.map((field) => (
            <div
              key={field.key}
              className="flex items-center gap-3 bg-zinc-900/50 border border-zinc-800 rounded-xl p-3 focus-within:border-green-300/60"
            >
              <img
                src={field.img}
                alt={field.label}
                className="w-10 h-10 rounded-lg bg-green-100 p-1.5 object-contain shrink-0"
              />
              <div className="flex-1">
                <label className="block text-xs font-semibold text-green-300 mb-1">
                  {field.label}
                </label>
                <input
                  type="text"
                  value={donate[field.key]}
                  onChange={(e) => updateDonate({ [field.key]: e.target.value })}
                  placeholder={field.placeholder}
                  className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 outline-none"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Donate Preview */}
      <div className="mt-6 bg-[#0d1117] border border-zinc-800 rounded-2xl p-5">
        <p className="text-[11px] uppercase tracking-wider text-zinc-500 mb-3">
          Live Donate Preview{" "}
          {activeFields.length === 0 && "(Sample — enter usernames above to customize)"}
        </p>

        <div
          className={
            donate.ui === "centered-callout" ? "text-center space-y-3" : "space-y-3"
          }
        >
          <h3 className="text-lg font-semibold text-white">
            {donate.ui === "centered-callout"
              ? "💰 Support My Work"
              : donate.ui === "branded-cards"
              ? "💖 Sponsor & Support"
              : "💰 You can help me by Donating"}
          </h3>
          <div
            className={`flex flex-wrap gap-2.5 ${
              donate.ui === "centered-callout" ? "justify-center" : "justify-start"
            }`}
          >
            {previewFields.map((f) => (
              <img key={f.key} src={f.badge} alt={f.label} className="h-7 rounded" />
            ))}
          </div>
        </div>
      </div>

      <SectionFooterNav step={7} nextLabel="View Demo Showcase" />
    </div>
  );
}
