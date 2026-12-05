"use client";

import React, { useState } from "react";
import SectionWrapper from "../ui/section-wrapper";
import { GITHUB_REPOS, GitHubRepo } from "@/data/github-repos";
import SphereGallery from "../sphere-gallery/sphere-gallery";
import { FolderGit2, ExternalLink, Search, Globe, LayoutGrid, Terminal, Code2, Cpu, ShieldCheck } from "lucide-react";
import { SiGithub, SiPython, SiTypescript, SiJavascript, SiHtml5, SiCplusplus } from "react-icons/si";

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<"sphere" | "grid">("sphere");

  const categories = ["All", "AI & Autonomous", "Cybersecurity", "Hardware & Embedded", "Web & Platforms"];

  const filteredRepos = GITHUB_REPOS.filter((repo) => {
    const matchesTab = activeTab === "All" || repo.category === activeTab;
    const matchesSearch =
      repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.language.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const getLangIcon = (lang: string) => {
    switch (lang.toLowerCase()) {
      case "python":
        return <SiPython className="w-4 h-4 text-amber-700" />;
      case "typescript":
        return <SiTypescript className="w-4 h-4 text-zinc-700" />;
      case "javascript":
        return <SiJavascript className="w-4 h-4 text-amber-600" />;
      case "c":
      case "c++":
        return <SiCplusplus className="w-4 h-4 text-zinc-800" />;
      case "html":
        return <SiHtml5 className="w-4 h-4 text-amber-800" />;
      default:
        return <Code2 className="w-4 h-4 text-zinc-600" />;
    }
  };

  return (
    <SectionWrapper id="projects" className="relative py-16 z-[2] overflow-hidden w-full">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium tracking-wide uppercase bg-amber-50 text-amber-900 border border-amber-200/80 mb-3">
            <FolderGit2 className="w-3.5 h-3.5 text-amber-700" />
            3D Repository Dome
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 font-sans">
            Projects &amp; Repositories
          </h2>
          <p className="mt-2 text-zinc-600 max-w-xl text-sm md:text-base font-sans">
            All <span className="text-zinc-900 font-semibold">{GITHUB_REPOS.length} open-source repositories</span> mapped onto a continuous 3D rotating dome. Drag to orbit, click any card to inspect.
          </p>

          {/* View Mode Toggle */}
          <div className="inline-flex items-center p-1 rounded-xl bg-zinc-100 border border-zinc-200/80 mt-5 gap-1">
            <button
              onClick={() => setViewMode("sphere")}
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-mono transition-all ${
                viewMode === "sphere"
                  ? "bg-white text-zinc-900 font-semibold shadow-sm"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>3D Dome</span>
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-mono transition-all ${
                viewMode === "grid"
                  ? "bg-white text-zinc-900 font-semibold shadow-sm"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid View</span>
            </button>
          </div>
        </div>
      </div>

      {/* 1. 3D SPHERE VIEW (Full-Bleed Panoramic Immersion) */}
      {viewMode === "sphere" && (
        <div className="w-full relative">
          <SphereGallery />
        </div>
      )}

      {/* 2. BENTO GRID VIEW (Search & Filtering) */}
      {viewMode === "grid" && (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 mt-8">
          {/* Filter Tabs & Search Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                    activeTab === cat
                      ? "bg-zinc-900 text-white font-medium"
                      : "bg-white hover:bg-zinc-50 text-zinc-600 border border-zinc-200"
                  }`}
                >
                  {cat} {cat === "All" ? `(${GITHUB_REPOS.length})` : ""}
                </button>
              ))}
            </div>

              <div className="relative w-full md:w-72">
                <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search repositories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-1.5 text-xs font-mono bg-white border border-zinc-200 rounded-lg focus:outline-none focus:border-amber-600 text-zinc-900 placeholder-zinc-400 shadow-sm"
                />
              </div>
            </div>

            {/* Repositories Visual Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredRepos.map((repo) => (
                <div
                  key={repo.id}
                  className="group relative bg-white border border-zinc-200 hover:border-zinc-300 rounded-xl overflow-hidden p-4 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 shadow-sm hover:shadow"
                >
                  <div>
                    {/* Top Meta Bar */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-50 border border-zinc-200/80 text-zinc-700">
                        {getLangIcon(repo.language)}
                        <span>{repo.language}</span>
                      </div>
                      <span className="text-[10px] font-mono text-zinc-400">
                        #{repo.id.toString().padStart(2, "0")}
                      </span>
                    </div>

                    {/* Styled Thumbnail Graphic Container */}
                    <div className="w-full h-36 rounded-lg bg-zinc-100 border border-zinc-200/80 flex items-center justify-center relative overflow-hidden mb-3">
                      <img
                        src={repo.image}
                        alt={repo.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-200"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `/assets/repo-thumbs/repo-${repo.id}.svg`;
                        }}
                      />
                      <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[9px] font-mono bg-white/95 text-zinc-700 border border-zinc-200 shadow-sm">
                        {repo.category}
                      </div>
                    </div>

                    <h3 className="text-sm font-bold text-zinc-900 font-sans tracking-tight line-clamp-1 mb-1.5">
                      {repo.name}
                    </h3>

                    <p className="text-xs text-zinc-600 leading-relaxed line-clamp-2 mb-4 font-sans">
                      {repo.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-zinc-400">
                      viswakpullepu
                    </span>

                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-medium text-amber-800 hover:text-amber-900 transition-colors"
                      aria-label={`View ${repo.name} on GitHub`}
                    >
                      <span>Code</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
    </SectionWrapper>
  );
}
