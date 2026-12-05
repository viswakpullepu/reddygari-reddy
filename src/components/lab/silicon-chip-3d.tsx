"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { playMechanicalClack } from "./audio-synthesizer";

interface PinInfo {
  name: string;
  func: string;
  type: "power" | "gpio" | "uart" | "spi";
}

const PIN_MAP: PinInfo[] = [
  { name: "PIN 01", func: "3V3 (MAIN RAIL)", type: "power" },
  { name: "PIN 02", func: "EN (CHIP ENABLE)", type: "gpio" },
  { name: "PIN 03", func: "GPIO 36 (SENSOR_VP)", type: "gpio" },
  { name: "PIN 04", func: "GPIO 39 (SENSOR_VN)", type: "gpio" },
  { name: "PIN 05", func: "GPIO 34 (ADC1_CH6)", type: "gpio" },
  { name: "PIN 06", func: "GPIO 35 (ADC1_CH7)", type: "gpio" },
  { name: "PIN 07", func: "GPIO 32 (TOUCH_9)", type: "gpio" },
  { name: "PIN 08", func: "GPIO 33 (TOUCH_8)", type: "gpio" },
  { name: "PIN 09", func: "GPIO 25 (DAC_1)", type: "gpio" },
  { name: "PIN 10", func: "GPIO 26 (DAC_2)", type: "gpio" },
  { name: "PIN 11", func: "GPIO 27 (TOUCH_7)", type: "gpio" },
  { name: "PIN 12", func: "GPIO 14 (SPI_CLK)", type: "spi" },
  { name: "PIN 13", func: "GPIO 12 (SPI_MISO)", type: "spi" },
  { name: "PIN 14", func: "GND (GROUND)", type: "power" },
  { name: "PIN 15", func: "GPIO 13 (SPI_MOSI)", type: "spi" },
  { name: "PIN 16", func: "GPIO 15 (SPI_CS)", type: "spi" },
  { name: "PIN 17", func: "GPIO 02 (STRAP/BOOT)", type: "gpio" },
  { name: "PIN 18", func: "GPIO 00 (BOOT_SW)", type: "gpio" },
  { name: "PIN 19", func: "GPIO 04 (TOUCH_0)", type: "gpio" },
  { name: "PIN 20", func: "U0RXD (SERIAL RX)", type: "uart" },
  { name: "PIN 21", func: "U0TXD (SERIAL TX)", type: "uart" },
  { name: "PIN 22", func: "GPIO 05 (VSPI_CS)", type: "spi" },
  { name: "PIN 23", func: "GPIO 18 (VSPI_CLK)", type: "spi" },
  { name: "PIN 24", func: "GND (GROUND)", type: "power" },
];

export function SiliconChip3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedPin, setSelectedPin] = useState<PinInfo>(PIN_MAP[0]);
  const [isRotating, setIsRotating] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Dimensions
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 320;

    // Scene & Camera
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfbfbfa);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 3.8, 6.2);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfffaed, 2.2);
    keyLight.position.set(4, 8, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xebf2ff, 0.9);
    fillLight.position.set(-5, 4, -4);
    scene.add(fillLight);

    // Group for the entire chip assembly
    const chipGroup = new THREE.Group();
    scene.add(chipGroup);

    // 1. Ceramic Chip Body (Dark Matte Charcoal)
    const chipGeo = new THREE.BoxGeometry(3.6, 0.35, 2.6);
    const chipMat = new THREE.MeshStandardMaterial({
      color: 0x222225,
      roughness: 0.85,
      metalness: 0.1,
    });
    const chipMesh = new THREE.Mesh(chipGeo, chipMat);
    chipMesh.castShadow = true;
    chipMesh.receiveShadow = true;
    chipGroup.add(chipMesh);

    // 2. Pin 1 Indication Notch / Dot
    const dotGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.05, 16);
    const dotMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.4,
      metalness: 0.2,
      emissive: 0xd97706,
      emissiveIntensity: 0.3,
    });
    const dotMesh = new THREE.Mesh(dotGeo, dotMat);
    dotMesh.position.set(-1.45, 0.18, -0.95);
    chipGroup.add(dotMesh);

    // 3. Laser Etch Texture Top Canvas
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 360;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#222225";
      ctx.fillRect(0, 0, 512, 360);

      // Gold / Gray silk etch
      ctx.fillStyle = "#8a8a92";
      ctx.font = "bold 26px monospace";
      ctx.fillText("ESP32-S3 // HARDWARE", 36, 68);

      ctx.fillStyle = "#63636c";
      ctx.font = "17px monospace";
      ctx.fillText("TENSILE XTENSA LX7 DUAL-CORE 240MHz", 36, 110);
      ctx.fillText("FLASH: 16MB | PSRAM: 8MB QUAD-SPI", 36, 140);
      ctx.fillText("AGENT: VISWAK.DEV // SYS_ARCH", 36, 170);

      // Chip micro emblem
      ctx.strokeStyle = "#d97706";
      ctx.lineWidth = 3;
      ctx.strokeRect(36, 210, 80, 80);
      ctx.fillStyle = "#d97706";
      ctx.fillRect(56, 230, 40, 40);

      ctx.fillStyle = "#8a8a92";
      ctx.font = "14px monospace";
      ctx.fillText("SECURITY: ECC-P256 + AES-XTS", 140, 235);
      ctx.fillText("FIRMWARE: C / C++ RTOS AGENT", 140, 265);
    }
    const labelTexture = new THREE.CanvasTexture(canvas);
    const labelGeo = new THREE.PlaneGeometry(3.3, 2.3);
    const labelMat = new THREE.MeshStandardMaterial({
      map: labelTexture,
      roughness: 0.9,
      metalness: 0.05,
    });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.rotation.x = -Math.PI / 2;
    labelMesh.position.y = 0.181;
    chipGroup.add(labelMesh);

    // 4. Metallic Pins on Left and Right (12 pins per side)
    const pinGeo = new THREE.BoxGeometry(0.45, 0.08, 0.14);
    const pinMat = new THREE.MeshStandardMaterial({
      color: 0xdfb15b, // gold-plated copper
      metalness: 0.85,
      roughness: 0.25,
    });

    const pinMeshes: THREE.Mesh[] = [];
    // Left side pins (pins 1 to 12)
    for (let i = 0; i < 12; i++) {
      const p = new THREE.Mesh(pinGeo, pinMat);
      const z = -1.05 + (i * 2.1) / 11;
      p.position.set(-1.95, -0.05, z);
      p.castShadow = true;
      chipGroup.add(p);
      pinMeshes.push(p);
    }

    // Right side pins (pins 13 to 24)
    for (let i = 0; i < 12; i++) {
      const p = new THREE.Mesh(pinGeo, pinMat);
      const z = 1.05 - (i * 2.1) / 11;
      p.position.set(1.95, -0.05, z);
      p.castShadow = true;
      chipGroup.add(p);
      pinMeshes.push(p);
    }

    // Ground plane for soft contact shadow
    const floorGeo = new THREE.PlaneGeometry(12, 12);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.08 });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.9;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Interactive mouse parallax & rotation
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0.35;
    let targetRotY = -0.4;

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseX = x;
      mouseY = y;
    };

    container.addEventListener("mousemove", handlePointerMove);

    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      if (autoRotate) {
        chipGroup.rotation.y += delta * 0.4;
        chipGroup.rotation.x = THREE.MathUtils.lerp(
          chipGroup.rotation.x,
          0.35 + mouseY * 0.4,
          0.05
        );
      } else {
        targetRotX = 0.35 + mouseY * 0.5;
        targetRotY = mouseX * 0.9;
        chipGroup.rotation.x = THREE.MathUtils.lerp(chipGroup.rotation.x, targetRotX, 0.08);
        chipGroup.rotation.y = THREE.MathUtils.lerp(chipGroup.rotation.y, targetRotY, 0.08);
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
      container.removeEventListener("mousemove", handlePointerMove);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      chipGeo.dispose();
      chipMat.dispose();
      pinGeo.dispose();
      pinMat.dispose();
      labelTexture.dispose();
    };
  }, [autoRotate]);

  return (
    <div className="flex flex-col p-6 bg-white border border-zinc-200 rounded-xl shadow-sm h-full">
      {/* Header */}
      <div className="flex items-center justify-between text-[11px] font-mono pb-3 border-b border-zinc-100">
        <span className="flex items-center gap-1.5 font-semibold text-zinc-800">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          SILICON IC // ESP32-S3 INSPECTOR
        </span>
        <button
          onClick={() => {
            setAutoRotate(!autoRotate);
            playMechanicalClack(0.15);
          }}
          className="text-xs px-2 py-0.5 border border-zinc-300 rounded bg-zinc-50 hover:bg-zinc-100 text-zinc-600 font-mono transition-colors"
        >
          {autoRotate ? "MODE: AUTO ORBIT" : "MODE: CURSOR PARALLAX"}
        </button>
      </div>

      {/* 3D Canvas Container */}
      <div
        ref={containerRef}
        className="w-full h-56 my-2 relative cursor-move overflow-hidden rounded-lg bg-[#FBFBFA] border border-zinc-100"
      />

      {/* Interactive Pinout Grid */}
      <div className="mt-2">
        <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5 flex justify-between">
          <span>QFN-24 PINOUT SELECTOR</span>
          <span className="text-amber-600 font-semibold">{selectedPin.name}</span>
        </div>
        <div className="grid grid-cols-6 gap-1 mb-3">
          {PIN_MAP.slice(0, 12).map((pin, i) => (
            <button
              key={i}
              onClick={() => {
                setSelectedPin(pin);
                playMechanicalClack(0.1);
              }}
              className={`p-1 text-[9px] font-mono rounded border transition-colors ${
                selectedPin.name === pin.name
                  ? "bg-amber-600 text-white border-amber-700 font-bold"
                  : "bg-zinc-50 hover:bg-zinc-100 text-zinc-600 border-zinc-200"
              }`}
            >
              {pin.name.replace("PIN ", "P")}
            </button>
          ))}
        </div>

        {/* Selected Pin Telemetry Banner */}
        <div className="p-2.5 bg-zinc-50 rounded-lg border border-zinc-200 text-xs font-mono flex items-center justify-between">
          <span className="font-semibold text-zinc-900">{selectedPin.name}:</span>
          <span className="text-amber-700 font-mono">{selectedPin.func}</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded uppercase font-semibold bg-zinc-200 text-zinc-700">
            {selectedPin.type}
          </span>
        </div>
      </div>
    </div>
  );
}
