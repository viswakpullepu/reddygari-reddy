"use client";

import React, { useState } from "react";
import SectionWrapper from "../ui/section-wrapper";
import { Server, ExternalLink, Activity, Clock, Search, GitBranch } from "lucide-react";
import { SiGithub } from "react-icons/si";

interface Deployment {
  id: string;
  name: string;
  url: string;
  githubUrl: string;
  status: "Ready" | "Active";
  framework: string;
  category: "Production" | "Security & AI" | "Tools & SaaS";
  region: string;
  lastDeployed: string;
  domain: string;
  preview: string;
  summary: string;
}

const DEPLOYMENTS: Deployment[] = [
  {
    id: "canarytoken",
    name: "Canarytoken Intrusion Trap",
    url: "https://canarytoken.vercel.app",
    githubUrl: "https://github.com/viswakpullepu/Canarytoken",
    status: "Ready",
    framework: "Python / Linux / Docker",
    category: "Security & AI",
    region: "bom1 (Mumbai)",
    lastDeployed: "Active Edge",
    domain: "canarytoken.vercel.app",
    preview: "/assets/projects/repo_canary.png",
    summary: "Digital honeypot and tripwire tracking system designed to generate active alerts upon unauthorized system access.",
  },
  {
    id: "ppt-reviewer-agent",
    name: "PPT Reviewer AI Agent",
    url: "https://ppt-reviewer-agent.vercel.app",
    githubUrl: "https://github.com/viswakpullepu/ppt-reviewer-agent",
    status: "Ready",
    framework: "FastAPI / Next.js",
    category: "Security & AI",
    region: "iad1 (Washington)",
    lastDeployed: "Production V2",
    domain: "ppt-reviewer-agent.vercel.app",
    preview: "/assets/projects/project1.png",
    summary: "AI-powered presentation analyzer built with FastAPI that reviews slide decks and provides actionable design heuristics.",
  },
  {
    id: "resume-builder-app",
    name: "Resume Builder AI App",
    url: "https://resume-builder-app.vercel.app",
    githubUrl: "https://github.com/viswakpullepu/resume-builder-app",
    status: "Ready",
    framework: "Next.js / Node.js",
    category: "Tools & SaaS",
    region: "bom1 (Mumbai)",
    lastDeployed: "Main Release",
    domain: "resume-builder-app.vercel.app",
    preview: "/assets/projects/project3.png",
    summary: "Full-stack resume generator with AI-powered phrasing recommendations, ATS scoring, and real-time PDF exports.",
  },
  {
    id: "professional-resume",
    name: "Professional Code Resume",
    url: "https://professional-resume.vercel.app",
    githubUrl: "https://github.com/viswakpullepu/professional-resume",
    status: "Ready",
    framework: "React / HTML5",
    category: "Production",
    region: "bom1 (Mumbai)",
    lastDeployed: "Stable Build",
    domain: "professional-resume.vercel.app",
    preview: "/assets/projects/project2.png",
    summary: "Cleanly formatted, code-based professional digital profile engineered for rapid technical scanning and recruiter review.",
  },
  {
    id: "anon-chat",
    name: "Anon Chat Realtime",
    url: "https://anon-chat.vercel.app",
    githubUrl: "https://github.com/viswakpullepu/anon-chat",
    status: "Ready",
    framework: "Node.js / WebSockets",
    category: "Security & AI",
    region: "iad1 (Washington)",
    lastDeployed: "Production V1",
    domain: "anon-chat.vercel.app",
    preview: "/assets/projects/repo_anon_chat.png",
    summary: "Real-time anonymous messaging platform built for ephemeral, zero-telemetry communication with end-to-end security.",
  },
  {
    id: "vn-music-assistant",
    name: "VN Music Assistant",
    url: "https://vn-music-assistant.vercel.app",
    githubUrl: "https://github.com/viswakpullepu/vn-music-assistant",
    status: "Ready",
    framework: "Web Audio / React",
    category: "Tools & SaaS",
    region: "bom1 (Mumbai)",
    lastDeployed: "Production",
    domain: "vn-music-assistant.vercel.app",
    preview: "/assets/projects/repo_music.png",
    summary: "Digital music utility and playback engine featuring DSP audio processing and real-time frequency spectrum visualizers.",
  },
  {
    id: "activity-generator",
    name: "Activity Generator Utility",
    url: "https://activity-generator.vercel.app",
    githubUrl: "https://github.com/viswakpullepu/activity-generator",
    status: "Ready",
    framework: "TypeScript / Next.js",
    category: "Tools & SaaS",
    region: "bom1 (Mumbai)",
    lastDeployed: "Release v1.2",
    domain: "activity-generator.vercel.app",
    preview: "/assets/projects/repo_activity.png",
    summary: "Digital productivity utility for generating, managing, and tracking structured daily developer workflows and habits.",
  },
  {
    id: "kothas-atelier",
    name: "Kotha's Atelier Luxury Web",
    url: "https://kothas-atelier.vercel.app",
    githubUrl: "https://github.com/viswakpullepu/kotha-s-atelier",
    status: "Ready",
    framework: "Next.js / CSS3 3D",
    category: "Production",
    region: "bom1 (Mumbai)",
    lastDeployed: "Client Showcase",
    domain: "kothas-atelier.vercel.app",
    preview: "/assets/projects/repo_atelier.png",
    summary: "Bespoke digital experience tailored for luxury fashion presentation, featuring micro-interactions and smooth page transitions.",
  },
  {
    id: "interior-design",
    name: "Interior Design Studio",
    url: "https://interior-design.vercel.app",
    githubUrl: "https://github.com/viswakpullepu/interior-design",
    status: "Ready",
    framework: "HTML5 / Tailwind CSS",
    category: "Production",
    region: "bom1 (Mumbai)",
    lastDeployed: "Production V1",
    domain: "interior-design.vercel.app",
    preview: "/assets/projects/repo_interior.png",
    summary: "Editorial landing page showcasing architectural spatial design, portfolio galleries, and minimalist typography.",
  },
  {
    id: "password-strength-checker",
    name: "Password Entropy Checker",
    url: "https://password-strength-checker.vercel.app",
    githubUrl: "https://github.com/viswakpullepu/password-strength-checker",
    status: "Ready",
    framework: "Python / Streamlit",
    category: "Security & AI",
    region: "bom1 (Mumbai)",
    lastDeployed: "Security Audit",
    domain: "password-strength-checker.vercel.app",
    preview: "/assets/projects/repo_python.png",
    summary: "Cryptographic utility evaluating password entropy, dictionary collision vulnerabilities, and brute-force complexity.",
  },
  {
    id: "demo-restaurant-frontend",
    name: "Restaurant Ordering Frontend",
    url: "https://demo-restaurant-frontend.vercel.app",
    githubUrl: "https://github.com/viswakpullepu/demo-restaurant-frontend",
    status: "Ready",
    framework: "React / State Machines",
    category: "Tools & SaaS",
    region: "bom1 (Mumbai)",
    lastDeployed: "Production V1",
    domain: "demo-restaurant-frontend.vercel.app",
    preview: "/assets/projects/repo_rest_frontend.png",
    summary: "Responsive customer-facing ordering system with real-time dish customization, cart management, and order status tracking.",
  },
  {
    id: "vishwak-naidu",
    name: "Vishwak Naidu Portfolio Hub",
    url: "https://vishwak.tech",
    githubUrl: "https://github.com/viswakpullepu/Vishwak-Naidu",
    status: "Ready",
    framework: "JavaScript / GSAP 3D",
    category: "Production",
    region: "bom1 (Mumbai) • Global Edge",
    lastDeployed: "Active Production",
    domain: "vishwak.tech",
    preview: "/assets/projects/repo_vishwak.png",
    summary: "Creative developer portfolio featuring interactive animations, responsive typography, and tactile UI components.",
  },
];

export default function VercelDeployments() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", "Production", "Security & AI", "Tools & SaaS"];

  const filtered = DEPLOYMENTS.filter((dep) => {
    const matchesCat = activeCategory === "All" || dep.category === activeCategory;
    const matchesSearch =
      dep.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dep.framework.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dep.domain.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <SectionWrapper id="vercel" className="relative py-20 z-[2]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium tracking-wide uppercase bg-amber-50 text-amber-900 border border-amber-200/80 mb-3">
            <Server className="w-3.5 h-3.5 text-amber-700" />
            Live Cloud Infrastructure
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 font-sans">
            Vercel Deployments
          </h2>
          <p className="mt-3 text-zinc-600 max-w-2xl text-sm md:text-base font-sans">
            Live edge deployment health, uptime telemetry, and visual previews across all{" "}
            <span className="font-semibold text-zinc-900">{DEPLOYMENTS.length} active cloud services</span>.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  activeCategory === cat
                    ? "bg-zinc-900 text-white font-medium shadow-sm"
                    : "bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50"
                }`}
              >
                {cat} {cat === "All" ? `(${DEPLOYMENTS.length})` : ""}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search deployments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 text-xs font-mono bg-white border border-zinc-200 rounded-lg focus:outline-none focus:border-amber-600 text-zinc-900 placeholder-zinc-400 shadow-sm"
            />
          </div>
        </div>

        {/* Deployments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((d) => (
            <div
              key={d.id}
              className="group relative bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-sm hover:border-zinc-400 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              {/* Preview Window with Screenshot */}
              <div className="relative w-full aspect-[16/10] bg-zinc-100 overflow-hidden border-b border-zinc-100">
                <img
                  src={d.preview}
                  alt={d.name}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />

                {/* Status Overlay */}
                <div className="absolute top-2.5 left-2.5">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-white/95 text-emerald-800 border border-zinc-200 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    READY
                  </span>
                </div>

                {/* Domain Pill */}
                <div className="absolute top-2.5 right-2.5">
                  <span className="text-[10px] font-mono text-zinc-600 bg-white/95 px-2 py-0.5 rounded border border-zinc-200 shadow-sm">
                    {d.domain}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-1">
                    <span>{d.category}</span>
                    <span className="flex items-center gap-1 text-zinc-500">
                      <Clock className="w-3 h-3" />
                      {d.lastDeployed}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-zinc-900 font-sans mb-1.5 group-hover:text-amber-800 transition-colors">
                    {d.name}
                  </h3>

                  <p className="text-xs text-zinc-600 font-sans line-clamp-2 mb-4 leading-relaxed">
                    {d.summary}
                  </p>
                </div>

                {/* Telemetry Strip */}
                <div className="space-y-3 pt-3 border-t border-zinc-100">
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                    <span className="flex items-center gap-1">
                      <GitBranch className="w-3 h-3 text-zinc-400" />
                      {d.framework}
                    </span>
                    <span className="text-zinc-400 truncate max-w-[140px]">
                      {d.region}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <a
                      href={d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-zinc-800 hover:text-amber-800 px-3 py-1.5 rounded-lg bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 transition-colors flex-1 justify-center"
                    >
                      <Activity className="w-3.5 h-3.5 text-amber-700" />
                      <span>Visit Live</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    <a
                      href={d.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-600 hover:text-zinc-900 transition-colors"
                      title="Inspect Source Code"
                      aria-label="GitHub Repository"
                    >
                      <SiGithub size={15} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
