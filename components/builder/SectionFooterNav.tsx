"use client";

import React from "react";
import { useProfileStore } from "@/lib/store";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface SectionFooterNavProps {
  step: number;
  nextLabel?: string;
}

export default function SectionFooterNav({
  step,
  nextLabel = "Next Step",
}: SectionFooterNavProps) {
  const { setStep } = useProfileStore();

  function go(target: number) {
    setStep(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="w-full flex flex-wrap items-center justify-between gap-3 pt-8 mt-8 border-t border-zinc-800/80">
      <button
        type="button"
        onClick={() => go(step - 1)}
        className="flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl border border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500 transition text-xs sm:text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <span className="text-xs text-zinc-500 font-medium">
        Step {step} of 7
      </span>

      <button
        type="button"
        onClick={() => go(step + 1)}
        className="flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-2.5 rounded-xl bg-green-300 text-zinc-900 font-semibold hover:bg-green-200 transition shadow-md shadow-green-300/15 text-xs sm:text-sm"
      >
        {nextLabel}
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
