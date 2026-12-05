"use client";

import React from "react";
import SectionWrapper from "../ui/section-wrapper";
import { Sparkles, Terminal, ShieldAlert, Cpu, Award, CheckCircle } from "lucide-react";

export default function GreatnessAndCredits() {
  return (
    <SectionWrapper id="credits" className="relative py-24 z-[2] border-t border-zinc-200/80">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium tracking-wide uppercase bg-amber-50 text-amber-900 border border-amber-200/80 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            Engineering Retrospective
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 font-sans">
            The Greatness &amp; Credits
          </h2>
          <p className="mt-3 text-zinc-600 max-w-xl text-sm md:text-base font-sans">
            A retrospective on code craftsmanship, autonomous systems research, and the foundational principles driving every build.
          </p>
        </div>

        {/* Manifesto Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-sm">
            <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-800 mb-4">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-zinc-900 mb-2 font-sans">Zero-Trust Security</h3>
            <p className="text-xs text-zinc-600 leading-relaxed font-sans">
              Security is not an afterthought layer. Real-world systems require defensive rigor from the hardware micro-controller up to cloud edge proxies.
            </p>
          </div>

          <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-sm">
            <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-800 mb-4">
              <Cpu className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-zinc-900 mb-2 font-sans">Autonomous Agency</h3>
            <p className="text-xs text-zinc-600 leading-relaxed font-sans">
              Bridging digital intelligence with physical actuators — whether engineering an ESP32 iPhone Agent or training neural policies with 98% win rates.
            </p>
          </div>

          <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-sm">
            <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-800 mb-4">
              <Award className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-zinc-900 mb-2 font-sans">Uncompromising Craft</h3>
            <p className="text-xs text-zinc-600 leading-relaxed font-sans">
              No generic templates or AI slop. Human aesthetic judgment, tactile interaction mechanics, and verified high-performance standards.
            </p>
          </div>
        </div>

        {/* Credits & Open Source Stack */}
        <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-7 text-zinc-700 font-mono text-xs shadow-sm">
          <div className="flex items-center gap-2 pb-3 mb-4 border-b border-zinc-200 text-zinc-600">
            <Terminal className="w-4 h-4 text-amber-800" />
            <span className="font-semibold text-zinc-800">CREDITS_AND_ACKNOWLEDGEMENTS.env</span>
          </div>

          <div className="space-y-2.5 leading-relaxed">
            <p>
              <span className="text-zinc-900 font-bold">ENGINEER:</span> Vishwak Pullepu (Vishwak Naidu)
            </p>
            <p>
              <span className="text-zinc-900 font-bold">ALMA_MATER:</span> CVR College of Engineering, Hyderabad
            </p>
            <p>
              <span className="text-zinc-900 font-bold">AFFILIATIONS:</span> CryptoKnights Cybersecurity Club &amp; IEEE CVR Student Branch
            </p>
            <p>
              <span className="text-zinc-900 font-bold">CORE_STACK:</span> Next.js 16 • React 19 • CSS 3D Spherical Transform Lattice • Tailwind CSS
            </p>
            <p>
              <span className="text-zinc-900 font-bold">ACKNOWLEDGEMENTS:</span> Open-source community, hackathon collaborators, security mentors, and peers.
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-zinc-200 flex items-center justify-between text-[11px] text-zinc-500">
            <span className="flex items-center gap-1.5 text-amber-900 font-medium">
              <CheckCircle className="w-3.5 h-3.5" />
              Verified Authenticity
            </span>
            <span>2026 Edition</span>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
