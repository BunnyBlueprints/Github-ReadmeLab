"use client";

import React from "react";
import { useProfileStore } from "@/lib/store";
import NavBar from "@/components/layout/NavBar";
import Stepper from "@/components/layout/Stepper";
import Footer from "@/components/layout/Footer";
import LandingPage from "@/components/landing/LandingPage";
import SectionHeaderGifs from "@/components/builder/SectionHeaderGifs";
import SectionAboutMe from "@/components/builder/SectionAboutMe";
import SectionSocials from "@/components/builder/SectionSocials";
import SectionTechStack from "@/components/builder/SectionTechStack";
import SectionGitHubStats from "@/components/builder/SectionGitHubStats";
import SectionExtras from "@/components/builder/SectionExtras";
import SectionDonate from "@/components/builder/SectionDonate";
import DemoShowcase from "@/components/showcase/DemoShowcase";

export default function HomePage() {
  const { currentStep } = useProfileStore();

  return (
    <div className="min-h-screen w-full flex flex-col max-w-[100vw] overflow-x-hidden px-3 py-3 sm:px-5 md:px-6 md:py-5">
      <NavBar />
      <Stepper />

      <main className="flex-1">
        {currentStep === 0 && <LandingPage />}
        {currentStep === 1 && <SectionHeaderGifs />}
        {currentStep === 2 && <SectionAboutMe />}
        {currentStep === 3 && <SectionSocials />}
        {currentStep === 4 && <SectionTechStack />}
        {currentStep === 5 && <SectionGitHubStats />}
        {currentStep === 6 && <SectionExtras />}
        {currentStep === 7 && <SectionDonate />}
        {currentStep === 8 && <DemoShowcase />}
      </main>

      <Footer />
    </div>
  );
}
