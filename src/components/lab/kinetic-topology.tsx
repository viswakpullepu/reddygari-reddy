"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { playDetentClick } from "./audio-synthesizer";

export function KineticTopology() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [waveSpeed, setWaveSpeed] = useState(1.5);
  const [amplitude, setAmplitude] = useState(0.45);
  const [wireframeOnly, setWireframeOnly] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfbfbfa);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
    camera.position.set(0, 4.5, 5.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xd97706, 1.8);
    dirLight.position.set(0, 6, 2);
    scene.add(dirLight);

    // Grid Dimensions
    const cols = 36;
    const rows = 24;
    const geometry = new THREE.PlaneGeometry(8, 5.5, cols, rows);
    geometry.rotateX(-Math.PI / 2.2);

    const pos = geometry.attributes.position;
    const originalPositions = new Float32Array(pos.array.length);
    originalPositions.set(pos.array);

    // Mesh Material
    const material = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      wireframe: true,
      roughness: 0.9,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Dynamic wave ripples from mouse
    let ripples: { x: number; z: number; time: number; intensity: number }[] = [];
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hitPoint = new THREE.Vector3();

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      raycaster.setFromCamera(mouse, camera);

      if (raycaster.ray.intersectPlane(plane, hitPoint)) {
        ripples.push({
          x: hitPoint.x,
          z: hitPoint.z,
          time: 0,
          intensity: 0.8,
        });
        if (ripples.length > 5) ripples.shift();
      }
    };

    container.addEventListener("mousemove", handlePointerMove);

    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime() * waveSpeed;

      // Update ripples
      for (const r of ripples) {
        r.time += delta * 3;
        r.intensity *= 0.97;
      }
      ripples = ripples.filter((r) => r.intensity > 0.05);

      const positions = geometry.attributes.position;
      for (let i = 0; i < positions.count; i++) {
        const u = originalPositions[i * 3];
        const v = originalPositions[i * 3 + 2];

        // Base undulation
        let z = Math.sin(u * 1.5 + time) * Math.cos(v * 1.2 + time * 0.8) * amplitude;

        // Add mouse ripple perturbations
        for (const r of ripples) {
          const dist = Math.sqrt((u - r.x) ** 2 + (v - r.z) ** 2);
          const rippleWave = Math.sin(dist * 5 - r.time * 6) * Math.exp(-dist * 1.2);
          z += rippleWave * r.intensity * 0.4;
        }

        positions.setY(i, z);
      }
      positions.needsUpdate = true;
      geometry.computeVertexNormals();

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("mousemove", handlePointerMove);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, [waveSpeed, amplitude, wireframeOnly]);

  return (
    <div className="flex flex-col p-6 bg-white border border-zinc-200 rounded-xl shadow-sm h-full">
      {/* Header */}
      <div className="flex items-center justify-between text-[11px] font-mono pb-3 border-b border-zinc-100">
        <span className="flex items-center gap-1.5 font-semibold text-zinc-800">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          KINETIC TOPOLOGY // FLUID MESH
        </span>
        <span className="text-zinc-400">LINEAR / STRIPE STYLE</span>
      </div>

      {/* 3D Canvas Container */}
      <div
        ref={containerRef}
        className="w-full h-56 my-2 relative cursor-crosshair overflow-hidden rounded-lg bg-[#FBFBFA] border border-zinc-100"
      />

      {/* Interactive Sliders & Controls */}
      <div className="mt-2 flex flex-col gap-2.5">
        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
          <div className="flex flex-col gap-1 p-2 bg-zinc-50 rounded border border-zinc-200">
            <div className="flex justify-between text-zinc-500 text-[10px]">
              <span>WAVE VELOCITY</span>
              <span className="font-bold text-zinc-900">{waveSpeed.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0.2"
              max="3.5"
              step="0.1"
              value={waveSpeed}
              onChange={(e) => {
                setWaveSpeed(parseFloat(e.target.value));
                playDetentClick(1.0, 0.05);
              }}
              className="w-full accent-amber-600 cursor-pointer h-1.5"
            />
          </div>

          <div className="flex flex-col gap-1 p-2 bg-zinc-50 rounded border border-zinc-200">
            <div className="flex justify-between text-zinc-500 text-[10px]">
              <span>AMPLITUDE</span>
              <span className="font-bold text-zinc-900">{amplitude.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="0.9"
              step="0.05"
              value={amplitude}
              onChange={(e) => {
                setAmplitude(parseFloat(e.target.value));
                playDetentClick(1.1, 0.05);
              }}
              className="w-full accent-amber-600 cursor-pointer h-1.5"
            />
          </div>
        </div>

        <div className="p-2 bg-zinc-50 rounded border border-zinc-200 text-[10px] font-mono text-zinc-500 flex justify-between items-center">
          <span>HOVER TO EMIT FLUID RIPPLES</span>
          <span className="text-amber-600 font-semibold">VERTEX EQUATION // ACTIVE</span>
        </div>
      </div>
    </div>
  );
}
