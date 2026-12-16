"use client";

import React from "react";
import { useProfileStore } from "@/lib/store";
import {
  Sparkles,
  User,
  Globe,
  Cpu,
  BarChart3,
  Gift,
  Heart,
  Eye,
} from "lucide-react";

const STEPS = [
  { id: 1, label: "Header & GIFs", icon: Sparkles },
  { id: 2, label: "About Me", icon: User },
  { id: 3, label: "Socials", icon: Globe },
  { id: 4, label: "Tech Stack", icon: Cpu },
  { id: 5, label: "GitHub Stats", icon: BarChart3 },
  { id: 6, label: "Extras & GIFs", icon: Gift },
  { id: 7, label: "Donate", icon: Heart },
  { id: 8, label: "Demo & Push", icon: Eye },
];

export default function Stepper() {
  const { currentStep, setStep } = useProfileStore();

  if (currentStep === 0) return null;

  return (
    <nav className="w-full max-w-6xl mx-auto mb-6 px-2">
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
        {STEPS.map((step) => {
          const Icon = step.icon;
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;
          return (
            <button
              key={step.id}
              onClick={() => setStep(step.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-medium whitespace-nowrap transition-all border ${
                isActive
                  ? "bg-green-300 text-zinc-900 border-green-300 shadow-md shadow-green-300/20"
                  : isCompleted
                  ? "bg-zinc-900 text-green-300 border-green-300/40 hover:border-green-300"
                  : "bg-zinc-900/60 text-zinc-400 border-zinc-800 hover:border-zinc-600 hover:text-zinc-200"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{step.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
