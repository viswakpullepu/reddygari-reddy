"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { usePreloader } from "./preloader";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { setSceneStatus, useSceneStatus } from "@/lib/scene-health";

const KeyboardScene = dynamic(() => import("./keyboard/keyboard-scene"), { ssr: false });
const KineticTopologyBackground = dynamic(
  () => import("./kinetic-topology-bg").then((mod) => mod.KineticTopologyBackground),
  { ssr: false }
);

class SceneErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    setSceneStatus("failed");
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function SceneSession({ maxDpr }: { maxDpr: number }) {
  const status = useSceneStatus();
  const { bypassLoading } = usePreloader();

  useEffect(() => {
    let context: WebGLRenderingContext | WebGL2RenderingContext | null = null;
    try {
      const canvas = document.createElement("canvas");
      context = canvas.getContext("webgl2") || canvas.getContext("webgl");
    } catch {
      // Browser policy or driver failures can throw instead of returning null.
    }
    if (!context) {
      setSceneStatus("failed");
      return () => setSceneStatus("idle");
    }
    context.getExtension("WEBGL_lose_context")?.loseContext();
    setSceneStatus("loading");
    return () => setSceneStatus("idle");
  }, []);

  useEffect(() => {
    if (status === "failed") bypassLoading();
  }, [status, bypassLoading]);

  // Loading timeout safety
  useEffect(() => {
    if (status !== "loading") return;
    const timeout = window.setTimeout(() => setSceneStatus("failed"), 20_000);
    return () => window.clearTimeout(timeout);
  }, [status]);

  if (status === "idle" || status === "failed") return null;
  return (
    <SceneErrorBoundary>
      <KeyboardScene maxDpr={maxDpr} />
    </SceneErrorBoundary>
  );
}

const AnimatedBackground = () => {
  const { disable3D, maxDpr, ready } = usePerfProfile();

  return (
    <>
      {/* Light Matte Subtle Ambient Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#FBFBFA]">
        <div 
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.08) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* Interactive Kinetic Wireframe Topography Mesh */}
      <KineticTopologyBackground />

      {/* 3D Interactive Macro Keyboard Canvas */}
      {ready && !disable3D && <SceneSession maxDpr={maxDpr} />}
    </>
  );
};

export default AnimatedBackground;
