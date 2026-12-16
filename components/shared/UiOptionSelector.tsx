"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";

export interface UiOption<T extends string> {
  id: T;
  title: string;
  description: string;
}

interface UiOptionSelectorProps<T extends string> {
  label?: string;
  options: UiOption<T>[];
  value: T;
  onChange: (val: T) => void;
}

export default function UiOptionSelector<T extends string>({
  label = "Choose UI Layout",
  options,
  value,
  onChange,
}: UiOptionSelectorProps<T>) {
  return (
    <div className="w-full mb-6">
      <p className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2.5">
        {label}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {options.map((opt) => {
          const selected = opt.id === value;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.id)}
              className={`text-left p-3.5 rounded-xl border transition-all relative ${
                selected
                  ? "bg-green-300/10 border-green-300 text-green-200 shadow-sm shadow-green-300/10"
                  : "bg-zinc-900/70 border-zinc-800 text-zinc-300 hover:border-zinc-600"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-semibold text-sm">{opt.title}</span>
                {selected && (
                  <CheckCircle2 className="w-4 h-4 text-green-300 shrink-0" />
                )}
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {opt.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
