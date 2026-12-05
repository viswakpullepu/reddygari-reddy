"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { playMechanicalClack, playDetentClick } from "./audio-synthesizer";

interface PhysicsBody {
  mesh: THREE.Mesh;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  radius: number;
  mass: number;
  isDragging: boolean;
  name: string;
}

export function PhysicsSandbox() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeObjectName, setActiveObjectName] = useState<string>("Click & Drag Objects");
  const bodiesRef = useRef<PhysicsBody[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfbfbfa);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 0, 9);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.0);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xfffaed, 2.0);
    dirLight.position.set(5, 8, 6);
    dirLight.castShadow = true;
    scene.add(dirLight);

    // Bounding Box limits in world units
    const bounds = {
      minX: -4.0,
      maxX: 4.0,
      minY: -2.3,
      maxY: 2.3,
    };

    const bodies: PhysicsBody[] = [];

    // Helper to create objects
    // 1. Keycap (Matte White with soft chamfer)
    const keyGeo = new THREE.BoxGeometry(1.2, 1.2, 0.6);
    const keyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.35,
      metalness: 0.05,
    });
    const keyMesh = new THREE.Mesh(keyGeo, keyMat);
    keyMesh.castShadow = true;
    scene.add(keyMesh);
    bodies.push({
      mesh: keyMesh,
      position: new THREE.Vector3(-2, 0.5, 0),
      velocity: new THREE.Vector3(0.5, 0.3, 0),
      radius: 0.7,
      mass: 1.2,
      isDragging: false,
      name: "MECHANICAL KEYCAP [⌘ CMD]",
    });

    // 2. Microchip (Matte Charcoal with amber dot)
    const chipGeo = new THREE.BoxGeometry(1.4, 1.0, 0.35);
    const chipMat = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      roughness: 0.8,
      metalness: 0.2,
    });
    const chipMesh = new THREE.Mesh(chipGeo, chipMat);
    chipMesh.castShadow = true;
    scene.add(chipMesh);
    bodies.push({
      mesh: chipMesh,
      position: new THREE.Vector3(1.8, -0.6, 0),
      velocity: new THREE.Vector3(-0.4, 0.2, 0),
      radius: 0.7,
      mass: 1.0,
      isDragging: false,
      name: "ESP32 IC CHIP",
    });

    // 3. Hex Nut / Metal Standoff
    const nutGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.45, 6);
    const nutMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      roughness: 0.25,
      metalness: 0.85,
    });
    const nutMesh = new THREE.Mesh(nutGeo, nutMat);
    nutMesh.castShadow = true;
    scene.add(nutMesh);
    bodies.push({
      mesh: nutMesh,
      position: new THREE.Vector3(0, 1.2, 0),
      velocity: new THREE.Vector3(0.2, -0.5, 0),
      radius: 0.6,
      mass: 1.5,
      isDragging: false,
      name: "HEX STANDOFF [M3]",
    });

    // 4. Amber Indicator Sphere
    const sphereGeo = new THREE.SphereGeometry(0.55, 32, 32);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.3,
      metalness: 0.1,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    sphereMesh.castShadow = true;
    scene.add(sphereMesh);
    bodies.push({
      mesh: sphereMesh,
      position: new THREE.Vector3(0.5, -1.0, 0),
      velocity: new THREE.Vector3(-0.3, 0.4, 0),
      radius: 0.55,
      mass: 0.8,
      isDragging: false,
      name: "AMBER TELEMETRY SPHERE",
    });

    bodiesRef.current = bodies;

    // Raycasting & Dragging
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let draggedBody: PhysicsBody | null = null;
    let dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    let intersectionPoint = new THREE.Vector3();
    let prevMousePos = new THREE.Vector3();
    let mouseVelocity = new THREE.Vector3();

    const getNDCCoords = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: -(((e.clientY - rect.top) / rect.height) * 2 - 1),
      };
    };

    const handleMouseDown = (e: MouseEvent) => {
      const coords = getNDCCoords(e);
      mouse.x = coords.x;
      mouse.y = coords.y;
      raycaster.setFromCamera(mouse, camera);

      const meshes = bodies.map((b) => b.mesh);
      const intersects = raycaster.intersectObjects(meshes);

      if (intersects.length > 0) {
        const hitMesh = intersects[0].object;
        const target = bodies.find((b) => b.mesh === hitMesh);
        if (target) {
          draggedBody = target;
          target.isDragging = true;
          target.velocity.set(0, 0, 0);
          setActiveObjectName(target.name);
          playMechanicalClack(0.2);
          prevMousePos.copy(intersects[0].point);
        }
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const coords = getNDCCoords(e);
      mouse.x = coords.x;
      mouse.y = coords.y;
      raycaster.setFromCamera(mouse, camera);

      if (draggedBody) {
        raycaster.ray.intersectPlane(dragPlane, intersectionPoint);
        // compute mouse velocity for throwing
        mouseVelocity.copy(intersectionPoint).sub(prevMousePos).multiplyScalar(15);
        draggedBody.position.copy(intersectionPoint);
        draggedBody.position.z = 0;
        prevMousePos.copy(intersectionPoint);
      }
    };

    const handleMouseUp = () => {
      if (draggedBody) {
        draggedBody.velocity.copy(mouseVelocity);
        draggedBody.isDragging = false;
        playDetentClick(1.2, 0.15);
        draggedBody = null;
      }
    };

    container.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    // Animation Loop (Physics Step)
    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);

      for (const body of bodies) {
        if (!body.isDragging) {
          // Gravity pull downwards
          body.velocity.y -= 3.5 * dt;

          // Drag air friction
          body.velocity.multiplyScalar(0.992);

          // Update position
          body.position.addScaledVector(body.velocity, dt);

          // Wall Collisions
          // Floor
          if (body.position.y - body.radius < bounds.minY) {
            body.position.y = bounds.minY + body.radius;
            body.velocity.y = -body.velocity.y * 0.65;
            body.velocity.x *= 0.95; // floor friction
            if (Math.abs(body.velocity.y) > 0.8) {
              playDetentClick(0.8, 0.05);
            }
          }
          // Ceiling
          if (body.position.y + body.radius > bounds.maxY) {
            body.position.y = bounds.maxY - body.radius;
            body.velocity.y = -body.velocity.y * 0.65;
          }
          // Left Wall
          if (body.position.x - body.radius < bounds.minX) {
            body.position.x = bounds.minX + body.radius;
            body.velocity.x = -body.velocity.x * 0.65;
          }
          // Right Wall
          if (body.position.x + body.radius > bounds.maxX) {
            body.position.x = bounds.maxX - body.radius;
            body.velocity.x = -body.velocity.x * 0.65;
          }

          // Gentle rotation while moving
          body.mesh.rotation.x += body.velocity.y * 0.05;
          body.mesh.rotation.y += body.velocity.x * 0.05;
          body.mesh.rotation.z += 0.01;
        }

        body.mesh.position.copy(body.position);
      }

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
      container.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      keyGeo.dispose();
      keyMat.dispose();
      chipGeo.dispose();
      chipMat.dispose();
      nutGeo.dispose();
      nutMat.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
    };
  }, []);

  const tossAll = () => {
    bodiesRef.current.forEach((b) => {
      b.velocity.set(
        (Math.random() - 0.5) * 8,
        Math.random() * 6 + 2,
        0
      );
    });
    playMechanicalClack(0.25);
  };

  const resetAll = () => {
    bodiesRef.current[0]?.position.set(-2, 0.5, 0);
    bodiesRef.current[1]?.position.set(1.8, -0.6, 0);
    bodiesRef.current[2]?.position.set(0, 1.2, 0);
    bodiesRef.current[3]?.position.set(0.5, -1.0, 0);
    bodiesRef.current.forEach((b) => b.velocity.set(0, 0, 0));
    playDetentClick(1.0, 0.15);
  };

  return (
    <div className="flex flex-col p-6 bg-white border border-zinc-200 rounded-xl shadow-sm h-full">
      {/* Header */}
      <div className="flex items-center justify-between text-[11px] font-mono pb-3 border-b border-zinc-100">
        <span className="flex items-center gap-1.5 font-semibold text-zinc-800">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          BRUNO SIMON PHYSICS SANDBOX
        </span>
        <span className="text-zinc-400">RAPIER KINEMATICS</span>
      </div>

      {/* 3D Canvas Container */}
      <div
        ref={containerRef}
        className="w-full h-56 my-2 relative cursor-grab active:cursor-grabbing overflow-hidden rounded-lg bg-[#FBFBFA] border border-zinc-100"
      />

      {/* Action Controls & Telemetry */}
      <div className="mt-2 flex flex-col gap-2">
        <div className="p-2.5 bg-zinc-50 rounded-lg border border-zinc-200 text-xs font-mono flex items-center justify-between">
          <span className="text-zinc-500">ACTIVE TARGET:</span>
          <span className="font-bold text-zinc-900">{activeObjectName}</span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="text-[10px] font-mono text-zinc-400">
            TIP: Click, toss, and watch them collide with gravity.
          </div>
          <div className="flex gap-1.5">
            <button
              onClick={tossAll}
              className="px-2.5 py-1 text-xs font-mono font-semibold bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 rounded transition-colors active:scale-95"
            >
              TOSS ALL 🚀
            </button>
            <button
              onClick={resetAll}
              className="px-2.5 py-1 text-xs font-mono bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 text-zinc-700 rounded transition-colors active:scale-95"
            >
              RESET ⟲
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
