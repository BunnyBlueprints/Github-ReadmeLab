"use client";

import React, { useState } from "react";
import { AboutUiOption, useProfileStore } from "@/lib/store";
import UiOptionSelector, { UiOption } from "../shared/UiOptionSelector";
import GifPickerModal from "../shared/GifPickerModal";
import SectionFooterNav from "./SectionFooterNav";
import { Image as ImageIcon, Lightbulb, Upload } from "lucide-react";

const ABOUT_UI_OPTIONS: UiOption<AboutUiOption>[] = [
  {
    id: "bullet-list",
    title: "Emoji Bullet List",
    description: "Classic GitHub bio lines with emojis and clean line breaks.",
  },
  {
    id: "split-gif",
    title: "Bio + Side GIF",
    description: "Places your About Me on the left and a coding GIF on the right.",
  },
  {
    id: "code-block",
    title: "JSON Code Block",
    description: "Formats your introduction as a developer-friendly JSON snippet.",
  },
  {
    id: "minimal",
    title: "Minimal Paragraph",
    description: "Simple, distraction-free Markdown paragraph.",
  },
];

const TEMPLATE_BIO = `🔭 I’m currently working on
👯 I’m looking to collaborate on
🤝 I’m looking for help with
🌱 I’m currently learning
💬 Ask me about
⚡ Fun fact`;

export default function SectionAboutMe() {
  const { username, about, updateAbout } = useProfileStore();
  const [gifModalOpen, setGifModalOpen] = useState(false);
  const [gifModalTab, setGifModalTab] = useState<"online" | "upload">("online");

  const previewLines = (about.content.trim() || TEMPLATE_BIO).split(/\r?\n/);

  return (
    <div className="max-w-5xl mx-auto px-2 fade-on-appear">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-green-200">
          About Me
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          Pre-filled from your GitHub profile when available. Customize or load a template.
        </p>
      </div>

      <UiOptionSelector
        label="About Me UI Style"
        options={ABOUT_UI_OPTIONS}
        value={about.ui}
        onChange={(ui) => updateAbout({ ui })}
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-5 min-w-0 flex flex-col items-center bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 sm:p-5">
          {about.ui === "split-gif" ? (
            <div className="w-full space-y-3 text-center">
              <p className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                Right-Aligned Side GIF
              </p>
              {about.sideGifUrl && (
                <img
                  src={about.sideGifUrl}
                  alt="Side GIF"
                  className="mx-auto rounded-xl max-h-56 object-contain"
                />
              )}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setGifModalTab("online");
                    setGifModalOpen(true);
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-green-300 text-zinc-900 text-xs font-semibold hover:bg-green-200 transition"
                >
                  <ImageIcon className="w-4 h-4" />
                  Browse / URL
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGifModalTab("upload");
                    setGifModalOpen(true);
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-green-300/60 text-green-200 text-xs font-semibold hover:bg-green-300/10 transition"
                >
                  <Upload className="w-4 h-4" />
                  Upload Local
                </button>
              </div>
              <div className="pt-2">
                <label className="block text-xs text-zinc-400 mb-1">
                  GIF Width ({about.sideGifWidth}px)
                </label>
                <input
                  type="range"
                  min={140}
                  max={400}
                  value={about.sideGifWidth}
                  onChange={(e) =>
                    updateAbout({ sideGifWidth: Number(e.target.value) })
                  }
                  className="w-full accent-green-300"
                />
              </div>
            </div>
          ) : (
            <img
              src="/happy.svg"
              alt="About Me Illustration"
              className="w-8/12 aspect-square select-none pointer-events-none"
              draggable={false}
            />
          )}
        </div>

        <div className="md:col-span-7 min-w-0 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-green-300">
              Your Introduction
            </label>
            <button
              type="button"
              onClick={() => updateAbout({ content: TEMPLATE_BIO })}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-700 text-xs text-zinc-300 hover:text-green-200 hover:border-green-300/50 transition"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-300" />
              Load Template
            </button>
          </div>

          <textarea
            value={about.content}
            onChange={(e) => updateAbout({ content: e.target.value })}
            placeholder={TEMPLATE_BIO}
            rows={9}
            className="w-full bg-zinc-950 border border-zinc-800 focus:border-green-300 rounded-xl p-4 text-sm md:text-base text-zinc-100 outline-none resize-none leading-relaxed"
          />
        </div>
      </div>

      {/* Live Preview */}
      <div className="mt-6 bg-[#0d1117] border border-zinc-800 rounded-2xl p-5">
        <p className="text-[11px] uppercase tracking-wider text-zinc-500 mb-3">
          Live About Me Preview {!about.content.trim() && "(Showing sample template)"}
        </p>

        {about.ui === "bullet-list" && (
          <div className="space-y-1.5 text-sm text-zinc-200">
            <h3 className="text-lg font-semibold text-white border-b border-zinc-800 pb-1.5 mb-2">
              💫 About Me
            </h3>
            {previewLines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        )}

        {about.ui === "split-gif" && (
          <div className="flex flex-col sm:flex-row justify-between gap-4 items-start">
            <div className="space-y-1.5 text-sm text-zinc-200 flex-1">
              <h3 className="text-lg font-semibold text-white border-b border-zinc-800 pb-1.5 mb-2">
                💫 About Me
              </h3>
              {previewLines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            {about.sideGifUrl && (
              <img
                src={about.sideGifUrl}
                alt="Side GIF preview"
                style={{ width: Math.min(about.sideGifWidth, 220) }}
                className="rounded-lg shrink-0"
              />
            )}
          </div>
        )}

        {about.ui === "code-block" && (
          <div>
            <h3 className="text-lg font-semibold text-white border-b border-zinc-800 pb-1.5 mb-3">
              👨‍💻 <code className="text-green-300">whoami</code>
            </h3>
            <pre className="bg-[#161b22] border border-zinc-800 rounded-xl p-4 text-xs font-mono text-green-200 overflow-x-auto">
              {JSON.stringify(
                {
                  user: username || "octocat",
                  about: previewLines.filter((l) => l.trim()),
                },
                null,
                2
              )}
            </pre>
          </div>
        )}

        {about.ui === "minimal" && (
          <div className="space-y-2 text-sm text-zinc-200">
            <h3 className="text-lg font-semibold text-white border-b border-zinc-800 pb-1.5 mb-2">
              About Me
            </h3>
            <p className="whitespace-pre-line">{previewLines.join("\n")}</p>
          </div>
        )}
      </div>

      <GifPickerModal
        isOpen={gifModalOpen}
        onClose={() => setGifModalOpen(false)}
        currentUrl={about.sideGifUrl}
        initialTab={gifModalTab}
        onSelect={(url) => updateAbout({ sideGifUrl: url })}
      />

      <SectionFooterNav step={2} />
    </div>
  );
}
