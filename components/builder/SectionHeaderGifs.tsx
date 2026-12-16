"use client";

import React, { useState } from "react";
import { HeaderUiOption, useProfileStore } from "@/lib/store";
import UiOptionSelector, { UiOption } from "../shared/UiOptionSelector";
import GifPickerModal from "../shared/GifPickerModal";
import SectionFooterNav from "./SectionFooterNav";
import { Image as ImageIcon, Trash2, Upload } from "lucide-react";

const HEADER_UI_OPTIONS: UiOption<HeaderUiOption>[] = [
  {
    id: "gif-banner",
    title: "Banner GIF + Greeting",
    description: "Full-width banner GIF on top with centered greeting & lines below.",
  },
  {
    id: "typing-svg",
    title: "Typing SVG Banner",
    description: "Animated typewriter SVG cycling through your roles & taglines.",
  },
  {
    id: "capsule-wave",
    title: "Capsule Wave",
    description: "Full-width gradient wave SVG banner with your name.",
  },
  {
    id: "minimal",
    title: "Minimalist Title",
    description: "Clean Markdown heading and blockquote subtitle.",
  },
];

export default function SectionHeaderGifs() {
  const { header, updateHeader } = useProfileStore();
  const [gifModalOpen, setGifModalOpen] = useState(false);
  const [gifModalTab, setGifModalTab] = useState<"online" | "upload">("online");

  return (
    <div className="max-w-5xl mx-auto px-2 fade-on-appear">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-green-200">
          Header & Animated GIFs
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          Choose how the top of your GitHub profile greets visitors.
        </p>
      </div>

      <UiOptionSelector
        label="Header UI Style"
        options={HEADER_UI_OPTIONS}
        value={header.ui}
        onChange={(ui) => updateHeader({ ui })}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 sm:p-5">
        <div className="space-y-4 min-w-0">
          {header.ui !== "typing-svg" && header.ui !== "capsule-wave" && (
            <>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Greeting Heading
                </label>
                <input
                  type="text"
                  value={header.greeting}
                  onChange={(e) => updateHeader({ greeting: e.target.value })}
                  placeholder="Hi there, I'm..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-sm outline-none focus:border-green-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Subtitle / Tagline Lines
                </label>
                <textarea
                  rows={3}
                  value={header.subtitle}
                  onChange={(e) => updateHeader({ subtitle: e.target.value })}
                  placeholder={"👀 Passionate about coding\n🌱 Full-Stack Developer\n⚡ Code. Build. Innovate."}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-sm outline-none focus:border-green-300 resize-none"
                />
              </div>
            </>
          )}

          {header.ui === "gif-banner" && (
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-zinc-400">
                  Header GIF
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setGifModalTab("online");
                      setGifModalOpen(true);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-300 text-zinc-900 text-xs font-semibold hover:bg-green-200 transition"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    Browse / URL
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setGifModalTab("upload");
                      setGifModalOpen(true);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-green-300/60 text-green-200 text-xs font-semibold hover:bg-green-300/10 transition"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Upload Local GIF
                  </button>
                  {header.gifUrl && (
                    <button
                      type="button"
                      onClick={() => updateHeader({ gifUrl: "" })}
                      className="p-1.5 rounded-lg border border-zinc-700 text-zinc-400 hover:text-rose-300"
                      title="Remove GIF"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={header.gifFullWidth}
                    onChange={(e) =>
                      updateHeader({ gifFullWidth: e.target.checked })
                    }
                    className="accent-green-300 w-4 h-4"
                  />
                  Full Width Banner (100%)
                </label>

                {!header.gifFullWidth && (
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">
                      GIF Width ({header.gifWidth}px)
                    </label>
                    <input
                      type="range"
                      min={80}
                      max={800}
                      value={header.gifWidth}
                      onChange={(e) =>
                        updateHeader({ gifWidth: Number(e.target.value) })
                      }
                      className="w-full accent-green-300"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {header.ui === "typing-svg" && (
            <>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Typing Lines (semicolon-separated)
                </label>
                <input
                  type="text"
                  value={header.typingLines}
                  onChange={(e) => updateHeader({ typingLines: e.target.value })}
                  placeholder="Full Stack Dev;Open Source Lover;Builder"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-sm outline-none focus:border-green-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Text Hex Color (without #)
                </label>
                <input
                  type="text"
                  value={header.typingColor}
                  onChange={(e) => updateHeader({ typingColor: e.target.value })}
                  placeholder="36BCF7"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-sm outline-none focus:border-green-300"
                />
              </div>
            </>
          )}

          {header.ui === "capsule-wave" && (
            <>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Banner Title Text
                </label>
                <input
                  type="text"
                  value={header.capsuleText}
                  onChange={(e) => updateHeader({ capsuleText: e.target.value })}
                  placeholder="Your Name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-sm outline-none focus:border-green-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Color Mode
                </label>
                <select
                  value={header.capsuleColor}
                  onChange={(e) => updateHeader({ capsuleColor: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-sm outline-none"
                >
                  <option value="gradient">Auto Gradient</option>
                  <option value="timeGradient">Time Gradient</option>
                  <option value="0:EEFF00,100:a82da8">Neon Sunset</option>
                  <option value="0:00b4d8,100:03045e">Ocean Blue</option>
                  <option value="0:22c55e,100:064e3b">Emerald</option>
                </select>
              </div>
            </>
          )}
        </div>

        {/* Live Header Preview */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 sm:p-5 flex flex-col items-center justify-center min-h-[200px] min-w-0 overflow-hidden">
          <p className="text-[11px] uppercase tracking-wider text-zinc-500 mb-3 self-start">
            Live Header Preview
          </p>
          {header.ui === "gif-banner" && (
            <div className="w-full text-center space-y-3">
              {header.gifUrl && (
                <img
                  src={header.gifUrl}
                  alt="Header Banner GIF"
                  style={
                    header.gifFullWidth
                      ? { width: "100%", maxHeight: "190px", objectFit: "cover" }
                      : { width: Math.min(header.gifWidth, 380) }
                  }
                  className="rounded-lg mx-auto border border-zinc-800"
                />
              )}
              <div className="space-y-1.5 pt-1">
                {header.greeting && (
                  <h3 className="text-xl font-bold text-white">
                    {header.greeting}
                  </h3>
                )}
                {header.subtitle && (
                  <div className="text-xs sm:text-sm text-zinc-300 space-y-1">
                    {header.subtitle.split(/\r?\n/).map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {header.ui === "typing-svg" && (
            <img
              src={`https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=24&pause=1000&color=${
                header.typingColor.replace("#", "") || "36BCF7"
              }&center=true&vCenter=true&width=500&lines=${encodeURIComponent(
                header.typingLines || "Full Stack Developer"
              )}`}
              alt="Typing SVG Preview"
              className="max-w-full"
            />
          )}

          {header.ui === "capsule-wave" && (
            <img
              src={`https://capsule-render.vercel.app/api?type=waving&color=${
                header.capsuleColor
              }&height=160&section=header&text=${encodeURIComponent(
                header.capsuleText || header.greeting || "Welcome"
              )}&fontSize=36`}
              alt="Capsule Wave Preview"
              className="w-full rounded-lg"
            />
          )}

          {header.ui === "minimal" && (
            <div className="w-full text-left space-y-2">
              <h3 className="text-2xl font-bold text-white border-b border-zinc-800 pb-2">
                {header.greeting}
              </h3>
              {header.subtitle && (
                <p className="text-sm text-zinc-400 border-l-4 border-zinc-700 pl-3">
                  {header.subtitle}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      <GifPickerModal
        isOpen={gifModalOpen}
        onClose={() => setGifModalOpen(false)}
        currentUrl={header.gifUrl}
        initialTab={gifModalTab}
        onSelect={(url) => updateHeader({ gifUrl: url })}
      />

      <SectionFooterNav step={1} />
    </div>
  );
}
