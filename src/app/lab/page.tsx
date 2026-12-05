"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Sparkles, Sliders, Cpu, Box, Activity } from "lucide-react";
import { RotaryDial } from "@/components/lab/rotary-dial";
import { SiliconChip3D } from "@/components/lab/silicon-chip-3d";
import { PhysicsSandbox } from "@/components/lab/physics-sandbox";
import { KineticTopology } from "@/components/lab/kinetic-topology";

export default function LabPage() {
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);

  const handleSelect = (name: string) => {
    setSelectedComponent(name);
  };

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-[#18181B] font-sans antialiased selection:bg-amber-100 selection:text-amber-900 pb-24">
      {/* Top Architectural Navigation Bar */}
      <header className="sticky top-0 z-50 bg-[#FBFBFA]/90 backdrop-blur-md border-b border-zinc-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono font-medium text-zinc-600 hover:text-zinc-900 bg-white border border-zinc-200 px-3 py-1.5 rounded-lg shadow-sm hover:border-zinc-300 transition-all active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              RETURN TO PORTFOLIO
            </Link>
            <div className="h-4 w-[1px] bg-zinc-200" />
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-xs font-mono font-bold tracking-wider text-zinc-800">
                LAB // 3D COMPONENT SHOWCASE
              </span>
            </div>
          </div>

          <div className="text-right hidden sm:block">
            <span className="text-[11px] font-mono text-zinc-500">
              LIGHT MATTE EDITORIAL PALETTE // ZERO NEON
            </span>
          </div>
        </div>
      </header>

      {/* Hero Intro */}
      <section className="max-w-7xl mx-auto px-6 pt-10 pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 border border-amber-200/80 rounded-full text-amber-900 text-xs font-mono mb-4">
          <Sparkles className="w-3 h-3 text-amber-600" />
          <span>INTERACTIVE 3D PROTOTYPE LAB FOR VISHWAK</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-serif tracking-tight text-zinc-950 font-normal">
          Interactive Background Components
        </h1>
        <p className="mt-2 text-base text-zinc-600 max-w-2xl font-light">
          Test each component below in real-time. Drag, rotate, click, and toss the elements to evaluate their tactile feel, sound design, and visual harmony with the portfolio.
        </p>

        {selectedComponent && (
          <div className="mt-4 p-3.5 bg-white border border-amber-300 rounded-xl shadow-sm flex items-center justify-between max-w-xl">
            <div className="flex items-center gap-2 text-xs font-mono">
              <Check className="w-4 h-4 text-amber-600" />
              <span>
                Selected for Integration: <strong className="text-zinc-900">{selectedComponent}</strong>
              </span>
            </div>
            <span className="text-[11px] font-mono text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              READY TO INTEGRATE
            </span>
          </div>
        )}
      </section>

      {/* Component Grid */}
      <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Component 1: Rotary Dial */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-mono font-semibold text-zinc-900">
              <Sliders className="w-4 h-4 text-amber-600" />
              <span>01. TACTILE ROTARY ENCODER & DIAL</span>
            </div>
            <button
              onClick={() => handleSelect("Tactile Rotary Encoder & Dial Console")}
              className={`text-xs font-mono px-3 py-1 rounded-lg border transition-all ${
                selectedComponent === "Tactile Rotary Encoder & Dial Console"
                  ? "bg-amber-600 text-white border-amber-700"
                  : "bg-white hover:bg-zinc-50 text-zinc-700 border-zinc-200"
              }`}
            >
              {selectedComponent === "Tactile Rotary Encoder & Dial Console" ? "✓ SELECTED" : "SELECT THIS"}
            </button>
          </div>
          <p className="text-xs text-zinc-500">
            Inspired by Emil Kowalski and Teenage Engineering. Features 16-step mechanical detents, synthesized acoustic clicks, degree counter, and tactile haptic toggle.
          </p>
          <div className="h-[460px]">
            <RotaryDial />
          </div>
        </div>

        {/* Component 2: Silicon IC Inspector */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-mono font-semibold text-zinc-900">
              <Cpu className="w-4 h-4 text-amber-600" />
              <span>02. SILICON IC // ESP32-S3 MODULE</span>
            </div>
            <button
              onClick={() => handleSelect("Interactive 3D Silicon IC / ESP32 Module")}
              className={`text-xs font-mono px-3 py-1 rounded-lg border transition-all ${
                selectedComponent === "Interactive 3D Silicon IC / ESP32 Module"
                  ? "bg-amber-600 text-white border-amber-700"
                  : "bg-white hover:bg-zinc-50 text-zinc-700 border-zinc-200"
              }`}
            >
              {selectedComponent === "Interactive 3D Silicon IC / ESP32 Module" ? "✓ SELECTED" : "SELECT THIS"}
            </button>
          </div>
          <p className="text-xs text-zinc-500">
            Authentic 3D matte ceramic package with gold pin contacts. Features cursor parallax tilt, pinout selector, and technical telemetry inspection.
          </p>
          <div className="h-[460px]">
            <SiliconChip3D />
          </div>
        </div>

        {/* Component 3: Bruno Simon Physics Sandbox */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-mono font-semibold text-zinc-900">
              <Box className="w-4 h-4 text-amber-600" />
              <span>03. BRUNO SIMON PHYSICS SANDBOX</span>
            </div>
            <button
              onClick={() => handleSelect("Bruno Simon Physics Sandbox")}
              className={`text-xs font-mono px-3 py-1 rounded-lg border transition-all ${
                selectedComponent === "Bruno Simon Physics Sandbox"
                  ? "bg-amber-600 text-white border-amber-700"
                  : "bg-white hover:bg-zinc-50 text-zinc-700 border-zinc-200"
              }`}
            >
              {selectedComponent === "Bruno Simon Physics Sandbox" ? "✓ SELECTED" : "SELECT THIS"}
            </button>
          </div>
          <p className="text-xs text-zinc-500">
            Inspired by Bruno Simon’s famous portfolio. Draggable keycaps, chips, standoffs, and spheres with true 3D momentum, wall bounce, gravity, and toss mechanics.
          </p>
          <div className="h-[460px]">
            <PhysicsSandbox />
          </div>
        </div>

        {/* Component 4: Kinetic Topology */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-mono font-semibold text-zinc-900">
              <Activity className="w-4 h-4 text-amber-600" />
              <span>04. KINETIC WIREFRAME TOPOLOGY</span>
            </div>
            <button
              onClick={() => handleSelect("Kinetic Architectural Wireframe Topology")}
              className={`text-xs font-mono px-3 py-1 rounded-lg border transition-all ${
                selectedComponent === "Kinetic Architectural Wireframe Topology"
                  ? "bg-amber-600 text-white border-amber-700"
                  : "bg-white hover:bg-zinc-50 text-zinc-700 border-zinc-200"
              }`}
            >
              {selectedComponent === "Kinetic Architectural Wireframe Topology" ? "✓ SELECTED" : "SELECT THIS"}
            </button>
          </div>
          <p className="text-xs text-zinc-500">
            Inspired by Linear and Stripe Press. Dynamic 3D undulating terrain surface that emits fluid wave ripples wherever the cursor travels across the canvas.
          </p>
          <div className="h-[460px]">
            <KineticTopology />
          </div>
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs font-mono text-zinc-500">
          PROTOTYPED IN NEXT.JS & THREE.JS // RUNNING LOCALLY AT PORT 3000
        </div>
        <Link
          href="/"
          className="text-xs font-mono font-semibold text-amber-700 hover:text-amber-800 underline underline-offset-4"
        >
          ← Return to main portfolio at localhost:3000
        </Link>
      </footer>
    </div>
  );
}
