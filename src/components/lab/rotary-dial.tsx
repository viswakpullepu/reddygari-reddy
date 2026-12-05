"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { playDetentClick, playMechanicalClack } from "./audio-synthesizer";

interface RotaryDialProps {
  onAngleChange?: (angle: number) => void;
  onModeChange?: (mode: string) => void;
}

const MODES = [
  "01 // ESP32 HID INJECTOR",
  "02 // RL FLIGHT CONTROLLER",
  "03 // CANARY TOKEN DEFENSE",
  "04 // CVR ACADEMIC ENGINE",
];

export function RotaryDial({ onAngleChange, onModeChange }: RotaryDialProps) {
  const [angle, setAngle] = useState(45);
  const [activeDetent, setActiveDetent] = useState(2);
  const [isDragging, setIsDragging] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [toggleState, setToggleState] = useState(false);
  const dialRef = useRef<HTMLDivElement>(null);
  const lastAngleRef = useRef(45);
  const lastDetentRef = useRef(2);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    setIsDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging || !dialRef.current) return;

    const rect = dialRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    let rad = Math.atan2(dy, dx);
    let deg = (rad * 180) / Math.PI + 90; // Top is 0
    if (deg < 0) deg += 360;

    const currentDetent = Math.round(deg / 22.5) % 16;
    if (currentDetent !== lastDetentRef.current) {
      lastDetentRef.current = currentDetent;
      setActiveDetent(currentDetent);
      if (soundEnabled) {
        playDetentClick(1.0 + (currentDetent / 16) * 0.4, 0.12);
      }
      const modeIdx = Math.floor((currentDetent / 16) * MODES.length);
      onModeChange?.(MODES[modeIdx]);
    }

    setAngle(deg);
    lastAngleRef.current = deg;
    onAngleChange?.(deg);
  }, [isDragging, soundEnabled, onAngleChange, onModeChange]);

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  const stepDetent = (forward: boolean) => {
    let next = forward ? angle + 22.5 : angle - 22.5;
    if (next < 0) next += 360;
    if (next >= 360) next -= 360;
    const detent = Math.round(next / 22.5) % 16;
    setAngle(next);
    setActiveDetent(detent);
    if (soundEnabled) playDetentClick(1.1, 0.15);
    onAngleChange?.(next);
  };

  const toggleSwitch = () => {
    const next = !toggleState;
    setToggleState(next);
    if (soundEnabled) playMechanicalClack(0.25);
  };

  return (
    <div className="flex flex-col items-center justify-between p-6 bg-white border border-zinc-200 rounded-xl shadow-sm select-none h-full">
      {/* Top Header telemetry */}
      <div className="w-full flex items-center justify-between text-[11px] font-mono tracking-wider text-zinc-500 pb-3 border-b border-zinc-100">
        <span className="flex items-center gap-1.5 font-semibold text-zinc-800">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          ROTARY ENCODER // E-16
        </span>
        <span className="text-zinc-400">DETENT: {activeDetent.toString().padStart(2, "0")}/16</span>
      </div>

      {/* Main Dial Area */}
      <div className="relative my-6 flex items-center justify-center">
        {/* Outer Ring Tick Marks (16 Detents) */}
        <div className="w-56 h-56 rounded-full border border-zinc-200/80 flex items-center justify-center relative bg-zinc-50/50">
          {Array.from({ length: 16 }).map((_, i) => {
            const rot = i * 22.5;
            const isMatch = i === activeDetent;
            return (
              <div
                key={i}
                className="absolute w-full h-full pointer-events-none flex items-start justify-center"
                style={{ transform: `rotate(${rot}deg)` }}
              >
                <div
                  className={`w-[2px] transition-all duration-150 rounded-full ${
                    isMatch
                      ? "h-3.5 bg-amber-600 scale-125"
                      : i % 4 === 0
                      ? "h-2.5 bg-zinc-400"
                      : "h-1.5 bg-zinc-300"
                  }`}
                />
              </div>
            );
          })}

          {/* Center Draggable Knob */}
          <div
            ref={dialRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`w-36 h-36 rounded-full bg-gradient-to-b from-zinc-100 to-zinc-200/90 border-2 border-zinc-300 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_8px_16px_rgba(0,0,0,0.06)] flex items-center justify-center cursor-grab active:cursor-grabbing touch-none transition-transform duration-75 relative ${
              isDragging ? "scale-[0.98] border-amber-500/70" : ""
            }`}
            style={{ transform: `rotate(${angle}deg)` }}
          >
            {/* Knurled Edge Rim Texture */}
            <div className="absolute inset-2 rounded-full border border-dashed border-zinc-400/50 pointer-events-none" />

            {/* Indicator Marker Dot */}
            <div className="absolute top-3 w-3 h-3 rounded-full bg-amber-600 shadow-sm flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-amber-200" />
            </div>

            {/* Inner Recessed Core */}
            <div className="w-16 h-16 rounded-full bg-zinc-50 border border-zinc-300/80 shadow-[inset_0_1px_3px_rgba(0,0,0,0.1)] flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] font-mono font-bold text-zinc-700">
                {Math.round(angle)}°
              </span>
              <span className="text-[8px] font-mono text-zinc-400">VAL</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mode readout display */}
      <div className="w-full bg-zinc-50 rounded-lg p-2.5 border border-zinc-200/70 text-center mb-4">
        <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-0.5">
          CURRENT TELEMETRY CHANNEL
        </div>
        <div className="text-xs font-mono font-bold text-zinc-900">
          {MODES[Math.floor((activeDetent / 16) * MODES.length)]}
        </div>
      </div>

      {/* Bottom Controls Deck */}
      <div className="w-full flex items-center justify-between gap-2 pt-2 border-t border-zinc-100">
        {/* Step buttons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => stepDetent(false)}
            className="px-2.5 py-1 text-xs font-mono bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 text-zinc-700 rounded transition-colors active:scale-95"
            title="Step Left (-22.5°)"
          >
            ◀
          </button>
          <button
            onClick={() => stepDetent(true)}
            className="px-2.5 py-1 text-xs font-mono bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 text-zinc-700 rounded transition-colors active:scale-95"
            title="Step Right (+22.5°)"
          >
            ▶
          </button>
        </div>

        {/* Physical Mechanical Toggle Switch */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-zinc-500">HAPTIC:</span>
          <button
            onClick={toggleSwitch}
            className={`relative w-11 h-6 rounded-full transition-colors duration-200 p-0.5 border ${
              toggleState
                ? "bg-amber-600 border-amber-700"
                : "bg-zinc-200 border-zinc-300"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                toggleState ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Mute button */}
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`px-2 py-1 text-[10px] font-mono border rounded ${
            soundEnabled
              ? "bg-amber-50 text-amber-800 border-amber-300"
              : "bg-zinc-100 text-zinc-400 border-zinc-200"
          }`}
        >
          {soundEnabled ? "SFX: ON" : "SFX: MUTE"}
        </button>
      </div>
    </div>
  );
}
