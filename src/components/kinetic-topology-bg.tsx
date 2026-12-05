"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { usePerfProfile } from "@/hooks/use-perf-profile";

export function KineticTopologyBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = usePerfProfile();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // Scene & Camera
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 5.5, 7.5);
    camera.lookAt(0, -0.5, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: "default",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(1);
    renderer.setClearColor(0x000000, 0);
    scene.background = null;
    container.appendChild(renderer.domElement);

    // Plane Geometry (Lightweight architectural floor grid)
    const cols = 26;
    const rows = 16;
    const geometry = new THREE.PlaneGeometry(16, 12, cols, rows);
    geometry.rotateX(-Math.PI / 2.15);
    geometry.translate(0, -1.2, 0);

    const pos = geometry.attributes.position;
    const originalPositions = new Float32Array(pos.array.length);
    originalPositions.set(pos.array);

    // Wireframe Material (MeshBasicMaterial ignores scene lighting)
    const material = new THREE.MeshBasicMaterial({
      color: 0x52525b,
      wireframe: true,
      transparent: true,
      opacity: 0.13,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Interactive Ripple Physics
    const ripples: { x: number; z: number; time: number; intensity: number }[] = [];
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1.2);
    const hitPoint = new THREE.Vector3();

    let lastMoveTime = 0;
    const handlePointerMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastMoveTime < 55) return;
      lastMoveTime = now;

      mouse.x = (e.clientX / width) * 2 - 1;
      mouse.y = -(e.clientY / height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);

      if (raycaster.ray.intersectPlane(floorPlane, hitPoint)) {
        if (ripples.length >= 4) ripples.shift();
        ripples.push({
          x: hitPoint.x,
          z: hitPoint.z,
          time: 0,
          intensity: 0.65,
        });
      }
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });

    // Throttled animation loop (~30fps ambient) for low CPU/GPU overhead
    let animationId = 0;
    let lastRender = performance.now();
    const startTime = lastRender;
    const FRAME_MS = 1000 / 30;

    const animate = (now: number) => {
      animationId = requestAnimationFrame(animate);
      if (document.hidden) return;

      const elapsedSinceRender = now - lastRender;
      if (elapsedSinceRender < FRAME_MS) return;

      const delta = Math.min(elapsedSinceRender / 1000, 0.1);
      lastRender = now;
      const time = ((now - startTime) / 1000) * 0.9;

      for (let rIdx = ripples.length - 1; rIdx >= 0; rIdx--) {
        const r = ripples[rIdx];
        r.time += delta * 2.5;
        r.intensity *= 0.93;
        if (r.intensity <= 0.03) ripples.splice(rIdx, 1);
      }

      const positions = geometry.attributes.position;
      const count = positions.count;
      const hasRipples = ripples.length > 0;
      for (let i = 0; i < count; i++) {
        const idx3 = i * 3;
        const u = originalPositions[idx3];
        const v = originalPositions[idx3 + 2];

        let y = Math.sin(u * 0.9 + time) * Math.cos(v * 0.8 + time * 0.6) * 0.28;

        if (hasRipples) {
          for (let rIdx = 0; rIdx < ripples.length; rIdx++) {
            const r = ripples[rIdx];
            const dx = u - r.x;
            const dz = v - r.z;
            const dist = Math.sqrt(dx * dx + dz * dz);
            y += Math.sin(dist * 3.5 - r.time * 5.5) * Math.exp(-dist * 0.85) * r.intensity * 0.35;
          }
        }

        positions.setY(i, originalPositions[idx3 + 1] + y);
      }
      positions.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animationId = requestAnimationFrame(animate);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handlePointerMove);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ opacity: 0.95 }}
      aria-hidden="true"
    />
  );
}
