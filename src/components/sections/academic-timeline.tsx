"use client";

import React from "react";
import SectionWrapper from "../ui/section-wrapper";
import { GraduationCap, Award, Calendar, MapPin } from "lucide-react";

interface Milestone {
  year: string;
  institution: string;
  degree: string;
  specialization?: string;
  location: string;
  description: string;
  highlights: string[];
}

const MILESTONES: Milestone[] = [
  {
    year: "2025 — 2029 (Expected)",
    institution: "CVR College of Engineering",
    degree: "Bachelor of Technology (B.Tech)",
    specialization: "Computer Science & Engineering (Cybersecurity Specialization)",
    location: "Hyderabad, Telangana, India",
    description:
      "Deep-diving into systems security, cryptographic protocols, cloud architecture, and autonomous intelligent agents. Active technical contributor to CryptoKnights Cybersecurity Club.",
    highlights: [
      "Specialization in Enterprise Cybersecurity & Threat Defense",
      "Built ThreatLens during the 5-Hour SIH Internal Hackathon",
      "Researching Reinforcement Learning environments & micro-controller agents",
    ],
  },
  {
    year: "2023 — 2025",
    institution: "Sri Chaitanya Junior College",
    degree: "Intermediate Education (Class XI & XII)",
    specialization: "Mathematics, Physics, Chemistry (MPC)",
    location: "Hyderabad, Telangana, India",
    description:
      "Rigorous pre-engineering foundation focused on advanced analytical problem-solving, discrete mathematics, and classical physics.",
    highlights: [
      "Rigorous mathematical logic and mechanics foundations",
      "Competed in regional algorithmic and science congresses",
    ],
  },
  {
    year: "Completed 2023",
    institution: "Sri Chaitanya Techno School",
    degree: "Secondary School Certificate (Class X)",
    location: "Visakhapatnam, Andhra Pradesh / Telangana, India",
    description:
      "Formative secondary education with a specialized STEM curriculum and introduction to foundational computer science.",
    highlights: [
      "Distinction in Mathematics and Computer Applications",
      "Began early experimentation with C++ and web technologies",
    ],
  },
];

export default function AcademicTimeline() {
  return (
    <SectionWrapper id="academics" className="relative py-20 z-[2]">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium tracking-wide uppercase bg-amber-50 text-amber-900 border border-amber-200/80 mb-3">
            <GraduationCap className="w-3.5 h-3.5 text-amber-700" />
            Milestones &amp; Foundations
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 font-sans">
            Academic Timeline
          </h2>
          <p className="mt-3 text-zinc-600 max-w-xl text-sm md:text-base font-sans">
            Tracing the rigorous educational path shaping my engineering in autonomous agents and cyber defense.
          </p>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-zinc-200 ml-4 md:ml-12 space-y-10">
          {MILESTONES.map((item, idx) => (
            <div key={idx} className="relative pl-6 md:pl-10 group">
              {/* Subtle Node */}
              <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-white border-2 border-amber-600 shadow-sm" />

              {/* Card Container */}
              <div className="bg-white border border-zinc-200 rounded-xl p-6 md:p-7 shadow-sm transition-all hover:border-zinc-300">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-2 py-0.5 rounded bg-zinc-100 text-zinc-700">
                    <Calendar className="w-3 h-3 text-zinc-500" />
                    {item.year}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
                    <MapPin className="w-3 h-3" />
                    {item.location}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-zinc-900 mb-1 font-sans">
                  {item.institution}
                </h3>
                <div className="text-sm font-medium text-amber-800 mb-3">
                  {item.degree}
                  {item.specialization && (
                    <span className="text-zinc-500 block sm:inline sm:ml-2">
                      — {item.specialization}
                    </span>
                  )}
                </div>

                <p className="text-zinc-600 text-sm leading-relaxed mb-4 font-sans">
                  {item.description}
                </p>

                <div className="space-y-1.5 pt-3 border-t border-zinc-100">
                  {item.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 text-xs md:text-sm text-zinc-700">
                      <Award className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
