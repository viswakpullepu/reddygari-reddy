"use client";

import React, { useRef, useEffect, useState, useCallback, useMemo } from "react";
import styles from "./sphere-gallery.module.css";
import { GITHUB_REPOS, GitHubRepo } from "@/data/github-repos";
import { ExternalLink, X, Code2 } from "lucide-react";
import { SiGithub, SiPython, SiTypescript, SiJavascript, SiHtml5, SiCplusplus } from "react-icons/si";

interface TruncatedSlot {
  repo: GitHubRepo;
  col: number;
  row: number;
  offsetX: number;
  offsetY: number;
  primary: boolean;
}

export default function SphereGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);

  // Rotation angles (strictly clamped vertical pitch between -5deg and +5deg)
  const rotRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const isDragging = useRef<boolean>(false);
  const dragMoved = useRef<boolean>(false);
  const startPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const velocity = useRef<{ x: number; y: number }>({ x: 0, y: 0.1 });
  const animFrame = useRef<number | null>(null);
  const isInView = useRef<boolean>(false);
  const modalOpenRef = useRef<boolean>(false);

  // Selected repo for focused lightbox inspection
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null);
  modalOpenRef.current = selectedRepo !== null;

  // Geometry configuration matching the reverse-engineered PR KMIT system
  const COLUMNS = 28;
  const ROWS = 5;
  const SEGMENTS = 28;
  const DEFAULT_RADIUS = 760;
  const [radius, setRadius] = useState<number>(DEFAULT_RADIUS);

  // 28 columns x 5 rows forming a complete 360-degree truncated sphere barrel
  const items: TruncatedSlot[] = useMemo(() => {
    const list: TruncatedSlot[] = [];
    const totalSlots = COLUMNS * ROWS; // 140 slots wrapping 360 degrees
    const G = -((COLUMNS - 1) * 2) / 2; // -27
    const gt = -(4 * 2) / 2; // -4

    for (let i = 0; i < totalSlots; i++) {
      const col = i % COLUMNS;
      const row = Math.floor(i / COLUMNS);

      // Stagger index so adjacent rows do not repeat same repo
      const repoIndex = (col + row * 7) % GITHUB_REPOS.length;
      const repo = GITHUB_REPOS[repoIndex];

      const offsetX = G + col * 2;
      const offsetY = gt + row * 2;

      // Equator center tiles receive primary amber accent
      const isCenter = row === 2 && (col === 13 || col === 14);

      list.push({ repo, col, row, offsetX, offsetY, primary: isCenter });
    }
    return list;
  }, []);

  const updateTransform = useCallback((x: number, y: number) => {
    if (sphereRef.current) {
      sphereRef.current.style.transform = `translateZ(calc(var(--radius) * -1)) rotateX(${x}deg) rotateY(${y}deg)`;
    }
  }, []);

  // Smooth Inertia Momentum Physics (auto-paused offscreen, hidden tab, or when modal open)
  const startInertia = useCallback(() => {
    if (animFrame.current) {
      cancelAnimationFrame(animFrame.current);
      animFrame.current = null;
    }
    if (!isInView.current || document.hidden || modalOpenRef.current) return;

    const loop = () => {
      if (isDragging.current || !isInView.current || document.hidden || modalOpenRef.current) {
        animFrame.current = null;
        return;
      }

      // Friction damping
      velocity.current.x *= 0.94;
      velocity.current.y *= 0.94;

      // Subtle horizontal auto-drift when stationary
      if (Math.abs(velocity.current.x) < 0.015 && Math.abs(velocity.current.y) < 0.015) {
        velocity.current.y = 0.08;
      }

      // Clamped vertical tilt to preserve the horizon and prevent distortion
      const nextX = Math.max(-5, Math.min(5, rotRef.current.x - velocity.current.x));
      const nextY = (rotRef.current.y + velocity.current.y) % 360;

      rotRef.current = { x: nextX, y: nextY };
      updateTransform(nextX, nextY);

      animFrame.current = requestAnimationFrame(loop);
    };

    animFrame.current = requestAnimationFrame(loop);
  }, [updateTransform]);

  // Responsive radius calculation
  useEffect(() => {
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      // Width-driven scaling ensures cards fill the entire left-to-right horizon
      const base = Math.max(w * 0.46, h * 0.90);
      const calculatedRadius = Math.max(540, Math.min(880, Math.round(base)));
      setRadius((prev) => (prev === calculatedRadius ? prev : calculatedRadius));
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Pause 3D rotation RAF whenever offscreen or tab hidden
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView.current = entry.isIntersecting;
        if (entry.isIntersecting && !isDragging.current && !modalOpenRef.current) {
          startInertia();
        } else if (!entry.isIntersecting && animFrame.current) {
          cancelAnimationFrame(animFrame.current);
          animFrame.current = null;
        }
      },
      { rootMargin: "120px" }
    );
    observer.observe(el);

    const onVisibility = () => {
      if (document.hidden) {
        if (animFrame.current) {
          cancelAnimationFrame(animFrame.current);
          animFrame.current = null;
        }
      } else if (isInView.current && !isDragging.current && !modalOpenRef.current) {
        startInertia();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [startInertia]);

  // Escape key handler, body scroll lock & animation pause when modal is open
  useEffect(() => {
    if (!selectedRepo) {
      if (isInView.current && !isDragging.current) startInertia();
      return;
    }
    if (animFrame.current) {
      cancelAnimationFrame(animFrame.current);
      animFrame.current = null;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedRepo(null);
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedRepo, startInertia]);

  useEffect(() => {
    updateTransform(rotRef.current.x, rotRef.current.y);
    return () => {
      if (animFrame.current) cancelAnimationFrame(animFrame.current);
    };
  }, [updateTransform]);

  // Pointer Event Handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    dragMoved.current = false;
    startPos.current = { x: e.clientX, y: e.clientY };
    velocity.current = { x: 0, y: 0 };
    if (animFrame.current) cancelAnimationFrame(animFrame.current);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;

    const deltaX = e.clientX - startPos.current.x;
    const deltaY = e.clientY - startPos.current.y;

    if (deltaX * deltaX + deltaY * deltaY > 16) {
      dragMoved.current = true;
    }

    startPos.current = { x: e.clientX, y: e.clientY };

    const sensitivity = 0.22;
    velocity.current = { x: deltaY * 0.06, y: deltaX * sensitivity };

    const nextX = Math.max(-5, Math.min(5, rotRef.current.x - deltaY * 0.06));
    const nextY = (rotRef.current.y + deltaX * sensitivity) % 360;

    rotRef.current = { x: nextX, y: nextY };
    updateTransform(nextX, nextY);
  };

  const handlePointerUp = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    startInertia();
  }, [startInertia]);

  useEffect(() => {
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    return () => {
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [handlePointerUp]);

  const getLangIcon = (lang: string) => {
    switch (lang.toLowerCase()) {
      case "python":
        return <SiPython className="w-3.5 h-3.5 text-amber-700" />;
      case "typescript":
        return <SiTypescript className="w-3.5 h-3.5 text-zinc-700" />;
      case "javascript":
        return <SiJavascript className="w-3.5 h-3.5 text-amber-600" />;
      case "c":
      case "c++":
        return <SiCplusplus className="w-3.5 h-3.5 text-zinc-800" />;
      case "html":
        return <SiHtml5 className="w-3.5 h-3.5 text-amber-800" />;
      default:
        return <Code2 className="w-3.5 h-3.5 text-zinc-600" />;
    }
  };

  return (
    <div className="relative w-full my-4">
      {/* Reverse-Engineered Truncated 3D Sphere Container */}
      <div
        ref={containerRef}
        className={styles.sphereRoot}
        style={
          {
            "--radius": `${radius}px`,
            "--segments-x": SEGMENTS,
            "--segments-y": SEGMENTS,
          } as React.CSSProperties
        }
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <main className={styles.sphereMain}>
          <div className={styles.stage}>
            <div ref={sphereRef} className={styles.sphere}>
              {items.map((item, idx) => (
                <div
                  key={`${item.col}-${item.row}-${idx}`}
                  className={styles.item}
                  data-primary={item.primary ? "true" : "false"}
                  style={
                    {
                      "--offset-x": item.offsetX,
                      "--offset-y": item.offsetY,
                      "--item-size-x": 2,
                      "--item-size-y": 2,
                    } as React.CSSProperties
                  }
                >
                  <div
                    className={styles.itemImage}
                    role="button"
                    tabIndex={0}
                    aria-label={item.repo.name}
                    onClick={(e) => {
                      if (dragMoved.current) return;
                      e.stopPropagation();
                      setSelectedRepo(item.repo);
                    }}
                  >
                    <img
                      src={item.repo.image}
                      alt={item.repo.name}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* Vignette & Edge Fades into Canvas Tone (without expensive per-frame backdrop blur) */}
        <div className={styles.overlay} />
        <div className={styles.edgeFadeTop} />
        <div className={styles.edgeFadeBottom} />
      </div>

      {/* Light Matte Detail Modal */}
      {selectedRepo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-repo-title"
          className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-zinc-950/40 backdrop-blur-sm transition-all"
          onClick={() => setSelectedRepo(null)}
        >
          <div
            className="relative w-full max-w-lg bg-white border border-zinc-200 rounded-2xl p-6 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Modal Header with Dedicated Close Button */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-100">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span className="text-[11px] font-mono font-semibold tracking-wider text-zinc-500 uppercase">
                  Project Details • Repo #{selectedRepo.id}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRepo(null)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-mono font-medium transition-colors cursor-pointer border border-zinc-200/80 active:scale-95"
                aria-label="Close modal"
              >
                <X className="w-3.5 h-3.5 text-zinc-600" />
                <span className="text-[11px]">Close</span>
                <kbd className="hidden sm:inline-block px-1 py-0.2 text-[9px] bg-white rounded border border-zinc-300 text-zinc-400">
                  ESC
                </kbd>
              </button>
            </div>

            {/* Photo Preview Banner */}
            <div className="w-full h-48 rounded-xl overflow-hidden border border-zinc-100 mb-5 bg-zinc-50 relative">
              <img
                src={selectedRepo.image}
                alt={selectedRepo.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-4 flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-white/95 border border-zinc-200 text-xs font-mono text-amber-800 font-semibold shadow-sm">
                  {selectedRepo.category}
                </span>
              </div>
            </div>

            <h3
              id="modal-repo-title"
              className="text-xl font-bold font-sans text-zinc-900 tracking-tight mb-2"
            >
              {selectedRepo.name}
            </h3>

            <p className="text-sm text-zinc-600 leading-relaxed mb-6 font-sans">
              {selectedRepo.description}
            </p>

            {/* Modal Actions Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                {getLangIcon(selectedRepo.language)}
                <span>Stack: {selectedRepo.language}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRepo(null)}
                  className="px-4 py-2 rounded-xl border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-zinc-700 font-medium text-xs transition-all active:scale-95 cursor-pointer shadow-sm"
                >
                  Dismiss
                </button>
                <a
                  href={selectedRepo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs transition-all active:scale-95 shadow-sm"
                >
                  <SiGithub className="w-4 h-4" />
                  <span>View on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
