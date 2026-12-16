"use client";

import React, { useEffect, useRef, useState } from "react";
import { GifItem, curatedGifs } from "@/data/gifs";
import { useProfileStore } from "@/lib/store";
import { isSafeHttpUrl } from "@/lib/sanitize";
import { Search, X, Link2, Sparkles, Upload, Globe, Check } from "lucide-react";

interface GifPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  currentUrl?: string;
  initialTab?: "online" | "upload";
}

const CATEGORIES = ["all", "greeting", "coding", "terminal", "vibe", "banner"] as const;

export default function GifPickerModal({
  isOpen,
  onClose,
  onSelect,
  currentUrl = "",
  initialTab = "online",
}: GifPickerModalProps) {
  const { registerLocalAsset } = useProfileStore();
  const [activeTab, setActiveTab] = useState<"online" | "upload">(initialTab);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [gifs, setGifs] = useState<GifItem[]>(curatedGifs);
  const [customUrl, setCustomUrl] = useState(currentUrl);
  const [loading, setLoading] = useState(false);

  // Local upload state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadedPreview, setUploadedPreview] = useState<{
    filename: string;
    dataUrl: string;
    base64: string;
    sizeKb: number;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialTab);
    setCustomUrl(currentUrl.startsWith("data:") ? "" : currentUrl);
    setUploadError("");
  }, [isOpen, currentUrl, initialTab]);

  useEffect(() => {
    if (!isOpen || activeTab !== "online") return;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/gifs/search?q=${encodeURIComponent(query)}&category=${encodeURIComponent(
            category
          )}`
        );
        if (res.ok) {
          const data = await res.json();
          setGifs(data.gifs || []);
        }
      } catch {
        // Keep current list on network error
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [query, category, isOpen, activeTab]);

  function processFile(file: File) {
    setUploadError("");
    if (!file.type.startsWith("image/")) {
      setUploadError("Please select a valid GIF or image file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadError("File exceeds 10 MB. GitHub recommends keeping README GIFs under 10 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const base64 = dataUrl.split(",")[1] || "";
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      setUploadedPreview({
        filename: safeName,
        dataUrl,
        base64,
        sizeKb: Math.round(file.size / 1024),
      });
    };
    reader.onerror = () => {
      setUploadError("Could not read file. Please try another file.");
    };
    reader.readAsDataURL(file);
  }

  function handleConfirmUpload() {
    if (!uploadedPreview) return;
    registerLocalAsset({
      filename: uploadedPreview.filename,
      dataUrl: uploadedPreview.dataUrl,
      base64: uploadedPreview.base64,
    });
    onSelect(uploadedPreview.dataUrl);
    onClose();
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-green-300" />
            <h3 className="text-lg font-semibold text-green-200">
              Add a GIF (Online or Local Upload)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="flex gap-2 px-5 pt-3 border-b border-zinc-800 bg-zinc-950/50">
          <button
            type="button"
            onClick={() => setActiveTab("online")}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition ${
              activeTab === "online"
                ? "border-green-300 text-green-300"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Globe className="w-4 h-4" />
            Browse / Paste GIF URL
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("upload")}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition ${
              activeTab === "upload"
                ? "border-green-300 text-green-300"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Upload className="w-4 h-4" />
            Upload from Your Computer
          </button>
        </div>

        {activeTab === "online" ? (
          <>
            <div className="p-4 space-y-3 border-b border-zinc-800">
              {/* Custom URL input */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Link2 className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                    placeholder="Paste any custom .gif URL (https://...)"
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-zinc-950 border border-zinc-700 text-sm text-zinc-100 outline-none focus:border-green-300"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (customUrl.trim() && isSafeHttpUrl(customUrl)) {
                      onSelect(customUrl.trim());
                      onClose();
                    } else if (customUrl.trim()) {
                      setUploadError("Please enter a valid http:// or https:// GIF URL.");
                    }
                  }}
                  className="px-4 py-2 rounded-lg bg-green-300 text-zinc-900 font-semibold text-sm hover:bg-green-200 transition"
                >
                  Use URL
                </button>
              </div>

              {/* Search & Category */}
              <div className="flex flex-col sm:flex-row gap-2 sm:items-center justify-between">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search GIFs (e.g. coding, wave, terminal, rocket)..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 outline-none focus:border-green-300"
                  />
                </div>
                <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs capitalize font-medium transition ${
                        category === cat
                          ? "bg-green-300 text-zinc-900"
                          : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 overflow-y-auto flex-1">
              {loading ? (
                <p className="text-center text-sm text-zinc-400 py-10">
                  Searching GIFs...
                </p>
              ) : gifs.length === 0 ? (
                <p className="text-center text-sm text-zinc-400 py-10">
                  No GIFs matched your search. Try another keyword or paste a custom URL above.
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {gifs.map((gif) => (
                    <button
                      key={gif.id}
                      type="button"
                      onClick={() => {
                        onSelect(gif.url);
                        onClose();
                      }}
                      className={`group rounded-xl overflow-hidden border text-left transition bg-zinc-950 ${
                        currentUrl === gif.url
                          ? "border-green-300 ring-2 ring-green-300/30"
                          : "border-zinc-800 hover:border-green-300/60"
                      }`}
                    >
                      <div className="h-28 w-full bg-zinc-900 flex items-center justify-center overflow-hidden">
                        <img
                          src={gif.url}
                          alt={gif.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                        />
                      </div>
                      <div className="p-2 flex items-center justify-between">
                        <span className="text-xs font-medium text-zinc-200 truncate">
                          {gif.title}
                        </span>
                        <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400">
                          {gif.category}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            <p className="text-xs text-zinc-500 text-center pt-4">
              GIFs Powered by{" "}
              <a
                href="https://giphy.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-300 underline hover:text-white"
              >
                GIPHY
              </a>
            </p>
            </div>
          </>
        ) : (
          <div className="p-6 overflow-y-auto flex-1 space-y-5">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                const file = e.dataTransfer.files?.[0];
                if (file) processFile(file);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition ${
                dragActive
                  ? "border-green-300 bg-green-300/10"
                  : "border-zinc-700 hover:border-green-300/60 bg-zinc-950/60"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/gif,image/webp,image/png,image/jpeg"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) processFile(file);
                }}
              />
              <Upload className="w-10 h-10 text-green-300 mx-auto mb-3" />
              <p className="text-sm font-semibold text-zinc-200">
                Click to choose a GIF or drag & drop here
              </p>
              <p className="text-xs text-zinc-400 mt-1">
                Supports .gif, .webp, .png, .jpg up to 10 MB
              </p>
            </div>

            {uploadError && (
              <p className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-lg p-3">
                {uploadError}
              </p>
            )}

            {uploadedPreview && (
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4">
                <img
                  src={uploadedPreview.dataUrl}
                  alt={uploadedPreview.filename}
                  className="w-36 h-28 object-contain rounded-lg bg-zinc-900 border border-zinc-800"
                />
                <div className="flex-1 space-y-1.5 text-center sm:text-left">
                  <p className="text-sm font-semibold text-green-200 truncate">
                    {uploadedPreview.filename}
                  </p>
                  <p className="text-xs text-zinc-400">
                    Size: {uploadedPreview.sizeKb} KB · Ready to preview &amp; push
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    When you use <strong>Create Repo &amp; Push</strong>, ReadmeLab automatically uploads this file to{" "}
                    <code className="text-green-300">assets/{uploadedPreview.filename}</code> in your GitHub repo.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleConfirmUpload}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-green-300 text-zinc-900 font-semibold text-sm hover:bg-green-200 transition shrink-0"
                >
                  <Check className="w-4 h-4" />
                  Use This GIF
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
