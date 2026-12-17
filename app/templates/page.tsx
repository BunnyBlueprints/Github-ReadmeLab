import type { Metadata } from "next";
import TemplatesClient from "@/components/seo/TemplatesClient";

export const metadata: Metadata = {
  title: "GitHub Profile README Templates (Free) | ReadmeLab",
  description:
    "Browse free GitHub Profile README templates with animated GIFs, SkillIcons, JSON terminal bios, and GitHub stats cards. Load any template in 1 click.",
  alternates: {
    canonical: "/templates",
  },
};

export default function TemplatesPage() {
  return <TemplatesClient />;
}
