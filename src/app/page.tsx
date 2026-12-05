"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import HeroSection from "@/components/sections/hero";
import AcademicTimeline from "@/components/sections/academic-timeline";
import ProjectsSection from "@/components/sections/projects";
import VercelDeployments from "@/components/sections/vercel-deployments";
import CertificationsSection from "@/components/sections/certifications-section";
import ContactSection from "@/components/sections/contact";
import GreatnessAndCredits from "@/components/sections/greatness-credits";

function MainPage() {
  return (
    <SmoothScroll>
      <AnimatedBackground />
      <main className={cn("bg-transparent canvas-overlay-mode relative z-[1]")}>
        {/* 1. Hero & Intro */}
        <HeroSection />

        {/* 2. Academic Timeline */}
        <AcademicTimeline />

        {/* 3. GitHub Repos & Projects */}
        <ProjectsSection />

        {/* 4. Vercel Deployments */}
        <VercelDeployments />

        {/* 5. 34 Certifications Vault */}
        <CertificationsSection />

        {/* 6. Contact Form */}
        <ContactSection />

        {/* 7. Greatness & Credits */}
        <GreatnessAndCredits />
      </main>
    </SmoothScroll>
  );
}

export default MainPage;
