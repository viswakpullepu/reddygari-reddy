"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { FileText, ArrowRight, ShieldCheck, Terminal, Award } from "lucide-react";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";
import SectionWrapper from "../ui/section-wrapper";
import ScrollDownIcon from "../scroll-down-icon";

const HeroSection = () => {
  return (
    <SectionWrapper id="hero" className={cn("relative w-full min-h-screen flex items-center")}>
      <div className="w-full max-w-7xl mx-auto px-6 pt-28 pb-16 lg:py-0 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-[2]">
        {/* Left Column: Hero Typography & Actions */}
        <div className="lg:col-span-7 flex flex-col items-start justify-center">
          {/* Institutional Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium tracking-wide uppercase bg-amber-50 text-amber-900 border border-amber-200/80 mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
            <span>CVR College of Engineering, Hyderabad • B.Tech CSE (Cybersecurity)</span>
          </div>

          {/* Subtitle intro */}
          <p className="text-xs sm:text-sm font-mono uppercase tracking-widest text-zinc-500 mb-2 font-semibold">
            Systems &amp; Security Engineering
          </p>

          {/* Headline Name */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-zinc-900 font-display leading-[0.98] mb-6">
            VISHWAK<br />
            <span className="text-amber-700">
              PULLEPU
            </span>
          </h1>

          {/* What I Study, Where I Study & About Me */}
          <div className="space-y-3 max-w-xl mb-6 text-zinc-600 font-sans text-base sm:text-lg leading-relaxed">
            <p>
              I am a Computer Science undergraduate specializing in <strong className="text-zinc-900 font-semibold">Cybersecurity</strong> at <strong className="text-zinc-900 font-semibold">CVR College of Engineering, Hyderabad</strong>, where I research systems architecture, network defense protocols, and cryptography.
            </p>
            <p className="text-sm sm:text-base text-zinc-600">
              Beyond academics, I build autonomous intelligent systems and security tooling. I won the 5-Hour SIH Hackathon with <span className="text-zinc-900 font-medium">ThreatLens</span>, hold <span className="text-zinc-900 font-medium">34 verified credentials</span> across Qualys VMDR and Cisco Academy, and architect hardware-in-the-loop micro-controller agents with the ESP32.
            </p>
          </div>

          {/* Telemetry Metrics Strip */}
          <div className="grid grid-cols-3 gap-3 w-full max-w-lg mb-8">
            <div className="p-3 rounded-xl bg-white border border-zinc-200 shadow-sm">
              <span className="text-[10px] font-mono text-zinc-500 uppercase block mb-0.5">Studies</span>
              <span className="text-sm font-bold font-mono text-zinc-900">B.Tech CSE</span>
              <span className="text-[10px] font-mono text-amber-700 block">CVR College</span>
            </div>
            <div className="p-3 rounded-xl bg-white border border-zinc-200 shadow-sm">
              <span className="text-[10px] font-mono text-zinc-500 uppercase block mb-0.5">Security</span>
              <span className="text-sm font-bold font-display text-zinc-900">34 Verified</span>
              <span className="text-[10px] font-mono text-zinc-500 block">Qualys &amp; Cisco</span>
            </div>
            <div className="p-3 rounded-xl bg-white border border-zinc-200 shadow-sm">
              <span className="text-[10px] font-mono text-zinc-500 uppercase block mb-0.5">Hackathon</span>
              <span className="text-sm font-bold font-mono text-amber-800">SIH Winner</span>
              <span className="text-[10px] font-mono text-zinc-500 block">ThreatLens</span>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-sm transition-all shadow-sm active:scale-95"
            >
              <FileText className="w-4 h-4" />
              <span>View Resume</span>
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-zinc-50 text-zinc-800 font-medium text-sm border border-zinc-200 transition-all shadow-sm active:scale-95"
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight className="w-4 h-4 text-zinc-500" />
            </Link>
          </div>

          {/* Social Links Rail */}
          <div className="flex items-center gap-3 pt-4 border-t border-zinc-200/80 w-full max-w-md">
            <span className="text-xs font-mono text-zinc-400 mr-2 uppercase tracking-wider">Signals:</span>
            <a
              href={config.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-white border border-zinc-200 hover:border-zinc-400 flex items-center justify-center text-zinc-600 hover:text-zinc-900 transition-colors shadow-sm"
              aria-label="GitHub Profile"
            >
              <SiGithub size={16} />
            </a>
            <a
              href={config.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-white border border-zinc-200 hover:border-zinc-400 flex items-center justify-center text-zinc-600 hover:text-zinc-900 transition-colors shadow-sm"
              aria-label="LinkedIn Profile"
            >
              <SiLinkedin size={16} />
            </a>
            <a
              href={config.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-white border border-zinc-200 hover:border-zinc-400 flex items-center justify-center text-zinc-600 hover:text-zinc-900 transition-colors shadow-sm"
              aria-label="Twitter Profile"
            >
              <SiX size={15} />
            </a>
          </div>
        </div>

        {/* Right Column: Spatial 3D Macro Keyboard Anchor */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[460px] pointer-events-none">
          {/* Interactive Hint Pill */}
          <div className="absolute bottom-6 right-2 pointer-events-auto bg-white/90 border border-zinc-200/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-mono text-zinc-600 flex items-center gap-2 shadow-sm">
            <Terminal className="w-3.5 h-3.5 text-amber-700" />
            <span>Interactive 3D Macro Keys • Press or Click</span>
          </div>
        </div>
      </div>

      {/* Centered Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[2]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
