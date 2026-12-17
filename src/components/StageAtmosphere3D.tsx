"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useAudioPlayer } from "./AudioProvider";

export function StageAtmosphere3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const energyRef = useRef(0);
  const [fallbackMode, setFallbackMode] = useState(false);
  const { audioEnergy, isPlaying } = useAudioPlayer();

  useEffect(() => {
    energyRef.current = isPlaying ? audioEnergy : 0;
  }, [audioEnergy, isPlaying]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setFallbackMode(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.3, 6.2);

    // Acoustic particle wave field
    const count = isMobile ? 420 : 1050;
    const positions = new Float32Array(count * 3);
    const basePositions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const goldColor = new THREE.Color("#D99B52");
    const crimsonColor = new THREE.Color("#9E3832");
    const ivoryColor = new THREE.Color("#F5F0E8");

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const radius = 0.8 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const x = Math.cos(theta) * radius;
      const y = (Math.random() - 0.5) * 3.6;
      const z = Math.sin(theta) * radius * 0.65 - 1.2;

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      basePositions[i3] = x;
      basePositions[i3 + 1] = y;
      basePositions[i3 + 2] = z;

      const mix = Math.random();
      const c =
        mix < 0.65 ? goldColor : mix < 0.88 ? ivoryColor : crimsonColor;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: isMobile ? 0.036 : 0.028,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Subtle acoustic resonance ring
    const ringGeo = new THREE.TorusGeometry(2.15, 0.008, 12, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: "#D99B52",
      transparent: true,
      opacity: 0.16,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.38;
    ring.position.set(1.2, -0.1, -0.8);
    scene.add(ring);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 0.8;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 0.5;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      const energy = energyRef.current;

      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const waveAmp = 0.09 + energy * 0.35;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const bx = basePositions[i3];
        const by = basePositions[i3 + 1];
        arr[i3 + 1] =
          by + Math.sin(t * 0.9 + bx * 0.85) * waveAmp;
      }
      posAttr.needsUpdate = true;

      particles.rotation.y = t * 0.035 + pointer.x * 0.25;
      particles.rotation.x = pointer.y * 0.18;

      const ringScale = 1 + energy * 0.14;
      ring.scale.set(ringScale, ringScale, ringScale);
      ring.rotation.z = t * 0.08;
      ringMat.opacity = 0.14 + energy * 0.24;
      material.opacity = 0.55 + energy * 0.3;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackMode) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,rgba(217,155,82,0.12),transparent_65%)]"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
