import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Euler, Quaternion } from "three";
import type { ChibiSceneApi, Vec3 } from "@chibi3d/runtime";
import type { KeyboardScene } from "./scene";

export type KeyboardSection = "hero" | "skills" | "projects" | "contact";
const SCROLL_SECTIONS = [
  { id: "skills", previous: "hero", threshold: 0.5 },
  { id: "projects", previous: "skills", threshold: 0.7 },
  { id: "contact", previous: "projects", threshold: 0.3 },
] as const;

type Vector = { x: number; y: number; z: number };
const vector = (v: Vec3): Vector => ({ x: v[0], y: v[1], z: v[2] });
const array = (v: Vector): Vec3 => [v.x, v.y, v.z];

// Animate the original Euler components before converting camera coordinates.
// Equivalent end rotations do not produce equivalent GSAP transition paths.
function sectionRotation(rotation: Vector, mobile: boolean): Vec3 {
  const skills = new Quaternion().setFromEuler(new Euler(0.119863065, 0.007200782, 0.119863065));
  const reference = new Quaternion().setFromEuler(new Euler(0, mobile ? -Math.PI / 6 : -Math.PI / 12, 0));
  const legacy = new Quaternion().setFromEuler(new Euler(rotation.x, rotation.y, rotation.z));
  const euler = new Euler().setFromQuaternion(skills.multiply(reference).multiply(legacy));
  return [euler.x, euler.y, euler.z];
}

/** GSAP animates host values; Chibi applies them through its public API. */
export function createKeyboardMotion(
  api: ChibiSceneApi,
  scene: KeyboardScene,
  onSection: (section: KeyboardSection) => void,
  onActivity?: () => void,
) {
  gsap.registerPlugin(ScrollTrigger);
  const setTransform: ChibiSceneApi["setNodeTransform"] = (id, patch) => {
    onActivity?.();
    return api.setNodeTransform(id, patch);
  };
  let section: KeyboardSection = "hero";
  let disposed = false;
  let revealed = false;
  const position = vector([0, 0, 0]);
  const scale = vector([0.001, 0.001, 0.001]);
  const rotation = vector([0, 0, 0]);
  const revealScale = { value: 0.001 };
  const keyOffsets = scene.keys.map(() => ({ y: 0 }));
  const keyRevealOffsets = scene.keys.map(() => ({ y: 0 }));
  const applyKey = (index: number) => {
    setTransform(scene.keys[index].motionId, { position: [0, keyOffsets[index].y + keyRevealOffsets[index].y, 0] });
  };
  const catFrame = { value: 0 };
  const contactPhase = { value: 0 };
  const contactAmplitudes = scene.keys.map(() => 0.55 + Math.random() * 0.5);
  const contactOffsets = scene.keys.map((_, i) => i * 0.45);
  const sectionTweens: gsap.core.Tween[] = [];
  const loops: gsap.core.Tween[] = [];
  const revealTweens: gsap.core.Tween[] = [];
  const pending: gsap.core.Tween[] = [];
  const keyTweens: gsap.core.Tween[] = [];
  let projectsInView = true;
  let counterWanted = false;
  let counterEnabled = false;
  const showCounter = (visible: boolean) => {
    counterWanted = visible;
    api.setNodeVisible(scene.counterId, visible && counterEnabled);
    onActivity?.();
  };
  const inSkills = () => {
    const bounds = document.getElementById("skills")?.getBoundingClientRect();
    return Boolean(bounds && bounds.top <= window.innerHeight * 0.5 && bounds.bottom > window.innerHeight * 0.2);
  };
  const applyPose = () => {
    setTransform(scene.boardId, {
      position: array(position),
      scale: array(scale),
      rotation: sectionRotation(rotation, window.innerWidth < 768),
    });
  };
  const pose = () => {
    const mobile = window.innerWidth < 768;
    const fit = Math.min(1, window.innerWidth / window.innerHeight * 1.05);
    const [centerX, centerY, centerZ] = scene.document.camera.target;
    const size = fit * (section === "hero" ? 0.8 : section === "contact" ? 0.75 : section === "skills" ? (mobile ? 0.88 : 1.05) : 0.95);
    const right = !mobile && section === "hero" ? 2.5 : !mobile && section === "contact" ? 3.8 : 0;
    const up = mobile && section === "hero" ? -1.8 : section === "contact" ? -0.8 : 0;
    return {
      // The placement origin is the keyboard's geometry center, independent of its labels.
      position: {
        x: centerX + right / Math.sqrt(2) + up / Math.sqrt(6),
        y: centerY + up * Math.sqrt(2 / 3),
        z: centerZ + right / Math.sqrt(2) - up / Math.sqrt(6),
      },
      rotation: section === "projects" || (mobile && section === "contact")
        ? { x: Math.PI, y: Math.PI / 3, z: Math.PI }
        : { x: 0, y: section === "skills" ? (mobile ? Math.PI / 6 : Math.PI / 12) : 0, z: 0 },
      scale: { x: size, y: size, z: size },
    };
  };
  const kill = (tweens: gsap.core.Tween[]) => {
    tweens.splice(0).forEach((tween) => tween.kill());
  };
  const applySection = (next: KeyboardSection, immediate = false) => {
    if (disposed) return;
    section = next;
    onSection(next);
    kill(sectionTweens);
    kill(loops);
    kill(pending);
    const target = pose();
    for (const [value, destination] of [[position, target.position], [rotation, target.rotation], [scale, target.scale]] as const) {
      sectionTweens.push(gsap.to(value, { ...destination, duration: immediate ? 0 : 1, ease: "power1.out", overwrite: true, onUpdate: applyPose }));
    }
    api.setNodeVisible(scene.labelsId, next === "skills");
    showCounter(next === "skills" && inSkills());
    if (next === "hero") {
      // The legacy restart() skips the configured 2.5s delay. Keep the live
      // rotation so leaving a partially completed spin never snaps to zero.
      loops.push(gsap.to(rotation, { y: Math.PI * 2 + rotation.y, duration: 10,
        repeat: -1, yoyo: true, yoyoEase: true, ease: "back.inOut",
        onUpdate: applyPose,
      }));
    }
    // Legacy manageAnimations waits for the cat, then another 600ms for keys.
    const catDelay = next === "projects" ? 0.3 : 0.2;
    pending.push(gsap.delayedCall(catDelay, () => {
      if (disposed || section !== next) return;
      api.setNodeVisible(scene.catId, next === "projects");
      catFrame.value = 0;
      let displayedFrame = -1;
      const showFrame = () => {
        if (!projectsInView && next === "projects") return;
        const frame = Math.floor(catFrame.value) % 2;
        if (frame === displayedFrame) return;
        displayedFrame = frame;
        scene.frameIds.forEach((id, index) => api.setNodeVisible(id, next === "projects" && index === frame));
      };
      showFrame();
      if (next === "projects") loops.push(gsap.to(catFrame, {
        value: 2, duration: 0.2, repeat: -1, ease: "none", onUpdate: showFrame,
      }));
    }));
    pending.push(gsap.delayedCall(catDelay + 0.6, () => {
      if (disposed || section !== next) return;
      kill(keyTweens);
      if (next === "contact") {
        // The normalized mesh is already upright; retain only the teardown yaw.
        sectionTweens[1]?.kill();
        loops.push(gsap.fromTo(rotation, { x: 0, y: 0, z: 0 }, {
          y: -Math.PI / 2, duration: 5, repeat: -1, yoyo: true,
          yoyoEase: true, ease: "power1.out", onUpdate: applyPose,
        }));
        contactPhase.value = 0;
        let lastStep = -1;
        keyTweens.push(gsap.to(contactPhase, {
          value: Math.PI * 20,
          duration: 30,
          repeat: -1,
          ease: "none",
          onUpdate: () => {
            const now = performance.now();
            if (now - lastStep < 32) return;
            lastStep = now;
            const p = contactPhase.value;
            for (let i = 0; i < scene.keys.length; i++) {
              const s = Math.max(0, Math.sin(p + contactOffsets[i]));
              keyOffsets[i].y = (s * s * 360 * contactAmplitudes[i]) / 296.741333;
              applyKey(i);
            }
          },
        }));
      } else {
        const startOffsets = keyOffsets.map((o) => o.y);
        const settle = { t: 0 };
        keyTweens.push(gsap.to(settle, {
          t: 1,
          duration: 0.9,
          ease: "power2.out",
          onUpdate: () => {
            const remain = 1 - settle.t;
            for (let i = 0; i < scene.keys.length; i++) {
              if (startOffsets[i] === 0 && keyOffsets[i].y === 0) continue;
              keyOffsets[i].y = startOffsets[i] * remain;
              applyKey(i);
            }
          },
        }));
      }
      onVisibility();
    }));
    onVisibility();
  };
  const onVisibility = () => {
    const hidden = document.hidden;
    api.setPaused(hidden);
    [...loops, ...sectionTweens, ...revealTweens, ...pending, ...keyTweens].forEach((t) => t.paused(hidden));
  };
  const syncSection = () => {
    let next: KeyboardSection = "hero";
    for (const { id, threshold } of SCROLL_SECTIONS) {
      if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * threshold) next = id;
    }
    return next;
  };
  const triggers = SCROLL_SECTIONS
    .filter(({ id }) => document.getElementById(id))
    .map(({ id, previous, threshold }) => ScrollTrigger.create({
      trigger: `#${id}`,
      start: `top ${threshold * 100}%`,
      onEnter: () => { if (revealed) applySection(id); },
      onLeaveBack: () => { if (revealed) applySection(previous); },
    }));
  if (document.getElementById("skills")) triggers.push(ScrollTrigger.create({
    trigger: "#skills", start: "top 50%", end: "bottom 20%",
    onToggle: ({ isActive }) => { if (revealed) showCounter(isActive && section === "skills"); },
  }));
  const projectsEl = document.getElementById("projects");
  const projectsObserver = projectsEl ? new IntersectionObserver(
    ([entry]) => { projectsInView = entry.isIntersecting; },
    { rootMargin: "150px" }
  ) : null;
  if (projectsEl && projectsObserver) projectsObserver.observe(projectsEl);

  let resizeRaf = 0;
  const resize = () => {
    if (!revealed || resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      if (revealed && !disposed) applySection(syncSection(), true);
    });
  };
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", onVisibility);
  api.setNodeVisible(scene.boardId, false);
  return {
    // hide until socket connected + counts received
    setCounterEnabled(enabled: boolean) {
      if (disposed || enabled === counterEnabled) return;
      counterEnabled = enabled;
      showCounter(counterWanted);
    },
    reveal() {
      if (revealed || disposed) return;
      revealed = true;
      api.setNodeVisible(scene.boardId, true);
      applySection(syncSection(), true);
      revealScale.value = 0.001;
      setTransform(scene.revealId, { scale: [0.001, 0.001, 0.001] });
      revealTweens.push(gsap.to(revealScale, { value: 1, duration: 0.9, ease: "elastic.out(1,0.65)",
        onUpdate: () => { setTransform(scene.revealId, { scale: [revealScale.value, revealScale.value, revealScale.value] }); },
      }));
      if (section !== "contact") scene.keys.forEach((key, index) => {
        const offset = keyRevealOffsets[index];
        // Crisp staggered cascade across all keys (~1.9s total instead of 4.1s).
        offset.y = (200 - 50) / 296.741333;
        api.setNodeVisible(key.motionId, false);
        applyKey(index);
        revealTweens.push(gsap.delayedCall(0.22 + index * 0.03, () => {
          api.setNodeVisible(key.motionId, true);
        }));
        revealTweens.push(gsap.to(offset, { y: 0, delay: 0.28 + index * 0.03,
          duration: 0.4, ease: "bounce.out", onUpdate: () => { applyKey(index); } }));
      });
      onVisibility();
    },
    dispose() {
      disposed = true;
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      projectsObserver?.disconnect();
      kill(loops); kill(sectionTweens); kill(revealTweens); kill(pending); kill(keyTweens);
      triggers.forEach((t) => t.kill());
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      [scene.boardId, scene.spinId, scene.revealId, ...scene.keys.map((key) => key.motionId), ...scene.frameIds, scene.labelsId].forEach((id) => api.clearNodeOverrides(id));
      api.clearNodeOverrides(scene.counterId);
      api.setNodeVisible(scene.catId, false);
    },
  };
}
