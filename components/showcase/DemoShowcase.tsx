"use client";

import React, { useEffect, useMemo, useState } from "react";
import MarkdownIt from "markdown-it";
import { useProfileStore } from "@/lib/store";
import {
  compileReadmeForPublish,
  compileReadmeMarkdown,
} from "@/lib/markdownCompiler";
import { sanitizeMarkdownHtml } from "@/lib/sanitize";
import "@/styles/github-markdown.css";
import {
  AlignCenter,
  AlignLeft,
  ArrowLeft,
  Check,
  Code2,
  Coffee,
  Copy,
  Download,
  ExternalLink,
  Eye,
  GitBranch,
  Heart,
  Loader2,
  Moon,
  Rocket,
  Sun,
  X,
} from "lucide-react";

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  breaks: true,
});

export default function DemoShowcase() {
  const state = useProfileStore();
  const { username, setStep, globalAlign, setGlobalAlign } = state;

  const [viewMode, setViewMode] = useState<"preview" | "raw">("preview");
  const [ghTheme, setGhTheme] = useState<"dark" | "light">("dark");
  const [copied, setCopied] = useState(false);

  // 3-second Support Popup State
  const [supportOpen, setSupportOpen] = useState(true);
  const [skipSeconds, setSkipSeconds] = useState(3);

  useEffect(() => {
    if (!supportOpen || skipSeconds <= 0) return;
    const timer = setTimeout(() => {
      setSkipSeconds((s) => s - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [supportOpen, skipSeconds]);

  // Direct Push Modal State
  const [pushOpen, setPushOpen] = useState(false);
  const [token, setToken] = useState("");
  const [commitMessage, setCommitMessage] = useState(
    "feat: add GitHub Profile README via ReadmeLab"
  );
  const [pushing, setPushing] = useState(false);
  const [pushError, setPushError] = useState("");
  const [pushSuccess, setPushSuccess] = useState<{
    repoUrl: string;
    profileUrl: string;
    repoCreated: boolean;
  } | null>(null);

  const markdown = useMemo(() => compileReadmeMarkdown(state), [state]);
  const renderedHtml = useMemo(
    () => sanitizeMarkdownHtml(md.render(markdown)),
    [markdown]
  );

  function handleCopy() {
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  function handleDownload() {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "README.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  async function handleDirectPush(e: React.FormEvent) {
    e.preventDefault();
    if (!token.trim()) {
      setPushError("Please paste a GitHub Personal Access Token.");
      return;
    }

    setPushing(true);
    setPushError("");
    setPushSuccess(null);

    try {
      const { markdown: publishMarkdown, assets } = compileReadmeForPublish(state);
      const res = await fetch("/api/github/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username || "octocat",
          token: token.trim(),
          readmeContent: publishMarkdown,
          commitMessage,
          assets,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPushError(data.error || "Failed to publish to GitHub.");
      } else {
        setPushSuccess({
          repoUrl: data.repoUrl,
          profileUrl: data.profileUrl,
          repoCreated: data.repoCreated,
        });
      }
    } catch {
      setPushError("Network error while pushing to GitHub.");
    } finally {
      setPushing(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-2 fade-on-appear">
      {/* Top Action Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setStep(7)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-zinc-700 text-zinc-300 hover:text-white text-sm transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Edit
          </button>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-green-200">
              README.md Demo Showcase
            </h2>
            <p className="text-xs md:text-sm text-zinc-400">
              Preview how your profile renders on GitHub, extract code, or push directly.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-green-300/60 text-green-200 hover:bg-green-300/10 text-sm font-medium transition"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-300" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Code
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-zinc-700 text-zinc-200 hover:border-zinc-500 text-sm font-medium transition"
          >
            <Download className="w-4 h-4" />
            Download README.md
          </button>

          <button
            type="button"
            onClick={() => setPushOpen(true)}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-green-300 text-zinc-900 font-semibold hover:bg-green-200 transition shadow-lg shadow-green-300/20 text-sm"
          >
            <Rocket className="w-4 h-4" />
            Create Repo & Push
          </button>
        </div>
      </div>

      {/* GitHub Simulator Window */}
      <div className="rounded-2xl border border-zinc-700/80 overflow-hidden shadow-2xl">
        {/* Simulator Header */}
        <div className="bg-zinc-900 px-4 py-3 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-zinc-300 font-mono">
            <GitBranch className="w-4 h-4 text-green-300" />
            <span>{username || "username"}</span>
            <span className="text-zinc-500">/</span>
            <span className="font-semibold text-white">README.md</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Global README Alignment */}
            <div className="flex rounded-lg bg-zinc-950 p-1 border border-zinc-800">
              <button
                type="button"
                onClick={() => setGlobalAlign("left")}
                title="Align whole README Left"
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition ${
                  globalAlign === "left"
                    ? "bg-green-300 text-zinc-900"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <AlignLeft className="w-3.5 h-3.5" />
                Left
              </button>
              <button
                type="button"
                onClick={() => setGlobalAlign("center")}
                title="Center whole README"
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition ${
                  globalAlign === "center"
                    ? "bg-green-300 text-zinc-900"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <AlignCenter className="w-3.5 h-3.5" />
                Center
              </button>
            </div>

            <div className="flex rounded-lg bg-zinc-950 p-1 border border-zinc-800">
              <button
                type="button"
                onClick={() => setViewMode("preview")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition ${
                  viewMode === "preview"
                    ? "bg-green-300 text-zinc-900"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                Demo Preview
              </button>
              <button
                type="button"
                onClick={() => setViewMode("raw")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition ${
                  viewMode === "raw"
                    ? "bg-green-300 text-zinc-900"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                Raw Markdown
              </button>
            </div>

            {viewMode === "preview" && (
              <button
                type="button"
                onClick={() =>
                  setGhTheme((prev) => (prev === "dark" ? "light" : "dark"))
                }
                title="Toggle GitHub Light / Dark Mode"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 hover:text-white"
              >
                {ghTheme === "dark" ? (
                  <>
                    <Moon className="w-3.5 h-3.5 text-cyan-300" />
                    GitHub Dark
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-300" />
                    GitHub Light
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Simulator Body */}
        {viewMode === "preview" ? (
          <div
            className={`p-4 sm:p-6 md:p-10 overflow-x-auto gh-markdown-body ${
              ghTheme === "dark" ? "gh-markdown-dark" : "gh-markdown-light"
            }`}
            dangerouslySetInnerHTML={{ __html: renderedHtml }}
          />
        ) : (
          <pre className="p-4 sm:p-6 bg-zinc-950 text-green-200 text-xs md:text-sm overflow-x-auto font-mono leading-relaxed max-h-[650px]">
            <code>{markdown}</code>
          </pre>
        )}
      </div>

      {/* Manual GitHub Instructions */}
      <div className="mt-10 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-green-200 mb-3">
          How to Put This on Your GitHub Profile Manually
        </h3>
        <ol className="space-y-2.5 text-sm text-zinc-300 list-decimal list-inside">
          <li>
            Go to{" "}
            <a
              href="https://github.com/new"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-300 underline"
            >
              github.com/new
            </a>{" "}
            and enter{" "}
            <code className="px-1.5 py-0.5 rounded bg-zinc-800 text-green-300">
              {username || "your-username"}
            </code>{" "}
            as the Repository name (GitHub will show a ✨ special repository banner).
          </li>
          <li>
            Keep the repository <strong>Public</strong> and check{" "}
            <strong>Add a README file</strong>.
          </li>
          <li>
            Open <code className="px-1.5 py-0.5 rounded bg-zinc-800">README.md</code>, click the{" "}
            <strong>Edit (pencil)</strong> icon, and paste the code copied above (or upload your downloaded{" "}
            <code className="px-1.5 py-0.5 rounded bg-zinc-800">README.md</code>).
          </li>
          <li>
            Click <strong>Commit changes</strong> — your profile README is now live at{" "}
            <code className="px-1.5 py-0.5 rounded bg-zinc-800 text-green-300">
              https://github.com/{username || "your-username"}
            </code>
            !
          </li>
        </ol>
      </div>

      {/* 3-Second Support Popup */}
      {supportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="bg-zinc-900 border border-amber-300/40 rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto p-6 text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-amber-300/15 border border-amber-300/30 text-amber-300 flex items-center justify-center mx-auto">
              <Heart className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-bold text-zinc-50">
              Enjoying ReadmeLab?
            </h3>

            <p className="text-sm text-zinc-300 leading-relaxed">
              Support us by donating a little to help keep our servers alive and
              build more free, zero-auth developer tools for everyone.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href="https://buymeacoffee.com/bunnyblueprints"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSupportOpen(false)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-amber-300 text-zinc-950 font-semibold text-sm hover:bg-amber-200 transition shadow-md shadow-amber-300/20"
              >
                <Coffee className="w-4 h-4" />
                Buy Me a Coffee
              </a>

              <button
                type="button"
                disabled={skipSeconds > 0}
                onClick={() => setSupportOpen(false)}
                className={`w-full sm:w-auto px-5 py-2.5 rounded-xl border text-sm font-medium transition ${
                  skipSeconds > 0
                    ? "border-zinc-800 text-zinc-500 cursor-not-allowed"
                    : "border-zinc-600 text-zinc-200 hover:text-white hover:border-zinc-400"
                }`}
              >
                {skipSeconds > 0 ? `Skip (${skipSeconds}s)` : "Skip →"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Direct Push Modal */}
      {pushOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Rocket className="w-5 h-5 text-green-300" />
                <h3 className="text-lg font-bold text-green-200">
                  Create Repo & Push to GitHub
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPushOpen(false)}
                className="p-1 rounded-lg text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              This creates{" "}
              <code className="text-green-300">
                {username || "username"}/{username || "username"}
              </code>{" "}
              (if it doesn&apos;t exist) and commits <code className="text-green-300">README.md</code> directly.
              Your token is used only for this request and never stored.
            </p>

            <a
              href="https://github.com/settings/tokens/new?scopes=public_repo&description=ReadmeLab+Profile+README"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-cyan-300 hover:underline"
            >
              Generate a 1-click GitHub Token (public_repo scope)
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <form onSubmit={handleDirectPush} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1">
                  GitHub Personal Access Token
                </label>
                <input
                  type="password"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-sm text-zinc-100 outline-none focus:border-green-300"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1">
                  Commit Message
                </label>
                <input
                  type="text"
                  value={commitMessage}
                  onChange={(e) => setCommitMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-sm text-zinc-100 outline-none focus:border-green-300"
                />
              </div>

              {pushError && (
                <p className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-lg p-2.5">
                  {pushError}
                </p>
              )}

              {pushSuccess && (
                <div className="text-xs text-green-200 bg-green-500/10 border border-green-500/30 rounded-lg p-3 space-y-1.5">
                  <p className="font-semibold">
                    {pushSuccess.repoCreated
                      ? "Created profile repository and pushed README.md!"
                      : "Updated README.md in your profile repository!"}
                  </p>
                  <div className="flex gap-3 pt-1">
                    <a
                      href={pushSuccess.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-300 underline inline-flex items-center gap-1"
                    >
                      View GitHub Profile <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={pushSuccess.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-300 underline inline-flex items-center gap-1"
                    >
                      View Repo <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPushOpen(false)}
                  className="px-4 py-2 rounded-xl border border-zinc-700 text-xs text-zinc-300 hover:text-white"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={pushing}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-green-300 text-zinc-900 font-semibold text-xs hover:bg-green-200 disabled:opacity-60"
                >
                  {pushing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Pushing...
                    </>
                  ) : (
                    <>
                      <Rocket className="w-4 h-4" />
                      Push Now
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
