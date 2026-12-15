"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface VoidTunnelCanvasProps {
  onReady?: () => void;
}

export function VoidTunnelCanvas({ onReady }: VoidTunnelCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCompactViewport = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // --- Scene, Camera, Renderer ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070a, 0.019);

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 220);
    camera.position.set(0, 0, 14);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        powerPreference: "high-performance",
        antialias: false, // Background sits at low opacity behind cards; disabling MSAA greatly cuts GPU cost
        alpha: true,
        stencil: false,
      });
    } catch {
      return;
    }

    const maxDpr = isCompactViewport ? 1 : 1.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // --- Lightweight Lighting (Hemisphere + 2 PointLights instead of 7 PBR PointLights) ---
    const hemiLight = new THREE.HemisphereLight(0x283652, 0x05070a, 2.0);
    scene.add(hemiLight);

    const cameraSpot = new THREE.PointLight(0xfef08a, 5.5, 42, 1.6);
    scene.add(cameraSpot);

    const forwardBeaconLight = new THREE.PointLight(0xd4af37, 4.2, 55, 1.5);
    scene.add(forwardBeaconLight);

    // Beacon waypoint coordinates
    const beaconColors = [0xd4af37, 0xf59e0b, 0xe5c07b, 0xd4af37, 0xf59e0b, 0xffd700];
    const beaconCoords = [
      new THREE.Vector3(0, 2, 0),
      new THREE.Vector3(4, 3, -25),
      new THREE.Vector3(-4, -1, -50),
      new THREE.Vector3(6, 4, -80),
      new THREE.Vector3(-5, 2, -110),
      new THREE.Vector3(0, 6, -145),
    ];

    // --- Shared Materials (Phong instead of full PBR Standard: ~4x faster fragment shader) ---
    const obsidianMaterial = new THREE.MeshPhongMaterial({
      color: 0x0a101b,
      specular: 0x3b4963,
      shininess: 90,
    });

    const titaniumEdgeMaterial = new THREE.MeshPhongMaterial({
      color: 0x1e293b,
      specular: 0x64748b,
      shininess: 70,
    });

    const goldFilamentMaterial = new THREE.MeshBasicMaterial({
      color: 0xe6c04d,
    });

    const beaconCoreMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
    });

    // --- Instanced Architectural Colonnade (5 draw calls total instead of ~130) ---
    const pillarCount = isCompactViewport ? 20 : 28;
    const tunnelLength = 160;
    const archCount = Math.ceil(pillarCount / 4);

    const pillarGeo = new THREE.BoxGeometry(1.6, 14, 2.4);
    const goldStripeGeo = new THREE.BoxGeometry(0.08, 13.8, 0.08);
    const lintelGeo = new THREE.BoxGeometry(15, 0.8, 1.2);
    const ringGeo = new THREE.TorusGeometry(3.6, 0.04, 10, 40);
    const coreGeo = new THREE.SphereGeometry(0.25, 10, 10);

    const pillarMesh = new THREE.InstancedMesh(pillarGeo, obsidianMaterial, pillarCount * 2);
    const stripeMesh = new THREE.InstancedMesh(goldStripeGeo, goldFilamentMaterial, pillarCount * 2);
    const lintelMesh = new THREE.InstancedMesh(lintelGeo, titaniumEdgeMaterial, archCount);
    const ringMesh = new THREE.InstancedMesh(ringGeo, goldFilamentMaterial, archCount);
    const coreMesh = new THREE.InstancedMesh(coreGeo, beaconCoreMaterial, beaconCoords.length);

    const dummy = new THREE.Object3D();
    const tempColor = new THREE.Color();

    let pillarIdx = 0;
    let archIdx = 0;

    for (let i = 0; i < pillarCount; i++) {
      const zPos = 12 - (i / pillarCount) * tunnelLength;
      const angle = (i / pillarCount) * Math.PI * 2.2;
      const xOffset = Math.sin(angle) * 7.5;
      const yOffset = Math.cos(angle * 0.8) * 1.5;

      // Left Pillar
      dummy.position.set(xOffset - 6.5, yOffset, zPos);
      dummy.rotation.set(0, Math.PI * 0.08 + angle * 0.15, 0);
      dummy.updateMatrix();
      pillarMesh.setMatrixAt(pillarIdx, dummy.matrix);

      // Left Gold Inset
      dummy.position.set(xOffset - 5.6, yOffset, zPos);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      stripeMesh.setMatrixAt(pillarIdx, dummy.matrix);
      pillarIdx++;

      // Right Pillar
      dummy.position.set(xOffset + 6.5, yOffset, zPos);
      dummy.rotation.set(0, -Math.PI * 0.08 - angle * 0.15, 0);
      dummy.updateMatrix();
      pillarMesh.setMatrixAt(pillarIdx, dummy.matrix);

      // Right Gold Inset
      dummy.position.set(xOffset + 5.6, yOffset, zPos);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      stripeMesh.setMatrixAt(pillarIdx, dummy.matrix);
      pillarIdx++;

      // Architectural Arch Frames every 4 pillars
      if (i % 4 === 0 && archIdx < archCount) {
        dummy.position.set(xOffset, yOffset + 6.5, zPos);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        lintelMesh.setMatrixAt(archIdx, dummy.matrix);

        dummy.position.set(xOffset, yOffset + 0.5, zPos);
        dummy.updateMatrix();
        ringMesh.setMatrixAt(archIdx, dummy.matrix);
        archIdx++;
      }
    }

    for (let i = 0; i < beaconCoords.length; i++) {
      dummy.position.copy(beaconCoords[i]);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      coreMesh.setMatrixAt(i, dummy.matrix);
      coreMesh.setColorAt(i, tempColor.setHex(beaconColors[i]));
    }

    pillarMesh.instanceMatrix.needsUpdate = true;
    stripeMesh.instanceMatrix.needsUpdate = true;
    lintelMesh.instanceMatrix.needsUpdate = true;
    ringMesh.instanceMatrix.needsUpdate = true;
    coreMesh.instanceMatrix.needsUpdate = true;
    if (coreMesh.instanceColor) coreMesh.instanceColor.needsUpdate = true;

    // Disable per-frame frustum cull overhead on static spanning instanced meshes
    pillarMesh.frustumCulled = false;
    stripeMesh.frustumCulled = false;
    lintelMesh.frustumCulled = false;
    ringMesh.frustumCulled = false;
    coreMesh.frustumCulled = false;

    scene.add(pillarMesh, stripeMesh, lintelMesh, ringMesh, coreMesh);

    // --- Floating Gold Dust Particle Field ---
    const particleCount = isCompactViewport ? 280 : 520;
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      particlePositions[i3] = (Math.random() - 0.5) * 32;
      particlePositions[i3 + 1] = (Math.random() - 0.5) * 22;
      particlePositions[i3 + 2] = 20 - Math.random() * 180;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));

    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, "rgba(254, 240, 138, 1)");
      gradient.addColorStop(0.35, "rgba(212, 175, 55, 0.8)");
      gradient.addColorStop(0.7, "rgba(245, 158, 11, 0.25)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(16, 16, 16, 0, Math.PI * 2);
      ctx.fill();
    }
    const particleTexture = new THREE.CanvasTexture(canvas);

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.34,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // --- Waypoint Spline Definition ---
    const cameraWaypoints = [
      { t: 0.0, pos: new THREE.Vector3(0, 0.4, 14), lookAt: new THREE.Vector3(0, 0, -15) },
      { t: 0.16, pos: new THREE.Vector3(5.8, 1.8, -12), lookAt: new THREE.Vector3(-1.5, 0.2, -28) },
      { t: 0.33, pos: new THREE.Vector3(-6.2, -0.6, -38), lookAt: new THREE.Vector3(1.2, 1.0, -56) },
      { t: 0.52, pos: new THREE.Vector3(7.4, 3.2, -72), lookAt: new THREE.Vector3(-1.0, 0.5, -92) },
      { t: 0.7, pos: new THREE.Vector3(-5.5, 1.2, -105), lookAt: new THREE.Vector3(0.5, 0, -122) },
      { t: 0.86, pos: new THREE.Vector3(4.5, -1.8, -132), lookAt: new THREE.Vector3(-0.5, 0.5, -145) },
      { t: 1.0, pos: new THREE.Vector3(0, 3.5, -152), lookAt: new THREE.Vector3(0, 8.0, -175) },
    ];

    // --- Cached Scroll & Viewport Metrics (zero DOM layout reads inside RAF) ---
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    let targetScroll = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    let currentScroll = targetScroll;

    const updateMaxScroll = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };

    const onScroll = () => {
      targetScroll = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const resizeObserver = new ResizeObserver(updateMaxScroll);
    resizeObserver.observe(document.documentElement);

    // Mouse coordinates for interactive parallax (desktop only)
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / width) * 2 - 1;
      mouse.targetY = -(e.clientY / height) * 2 + 1;
    };
    if (!isCompactViewport) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
    }

    const onResize = () => {
      if (!containerRef.current) return;
      width = containerRef.current.clientWidth || window.innerWidth;
      height = containerRef.current.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
      renderer.setSize(width, height, false);
      updateMaxScroll();
    };
    window.addEventListener("resize", onResize, { passive: true });

    // Pre-allocated scratch vectors (0 allocations per frame)
    const currentCamPos = camera.position.clone();
    const currentLookAt = new THREE.Vector3(0, 0, -20);
    const splinePos = new THREE.Vector3();
    const splineLook = new THREE.Vector3();
    const targetCamPos = new THREE.Vector3();
    const targetLookAt = new THREE.Vector3();

    const evalTrajectory = (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));
      let seg = 0;
      for (let i = 0; i < cameraWaypoints.length - 1; i++) {
        if (clamped >= cameraWaypoints[i].t && clamped <= cameraWaypoints[i + 1].t) {
          seg = i;
          break;
        }
      }
      const p0 = cameraWaypoints[seg];
      const p1 = cameraWaypoints[seg + 1];
      const localT = (clamped - p0.t) / (p1.t - p0.t);
      const smoothT = localT * localT * (3 - 2 * localT);

      splinePos.lerpVectors(p0.pos, p1.pos, smoothT);
      splineLook.lerpVectors(p0.lookAt, p1.lookAt, smoothT);
    };

    // Initialize camera at current scroll position immediately
    evalTrajectory(currentScroll);
    currentCamPos.copy(splinePos);
    currentLookAt.copy(splineLook);
    camera.position.copy(currentCamPos);
    camera.lookAt(currentLookAt);

    // --- Animation Loop with Delta-Time Smoothing & Visibility Pause ---
    let animationFrameId = 0;
    let isTabVisible = !document.hidden;
    let lastTimestamp = performance.now();
    let elapsedTime = 0;

    const animate = (now: number) => {
      if (!isTabVisible) return;
      animationFrameId = requestAnimationFrame(animate);

      // Clamp delta to avoid jumps after tab switches or hiccups
      const delta = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;
      elapsedTime += delta;

      // Frame-rate independent exponential smoothing
      const scrollAlpha = 1 - Math.exp(-7.5 * delta);
      const mouseAlpha = 1 - Math.exp(-5.0 * delta);
      const camAlpha = 1 - Math.exp(-8.5 * delta);

      currentScroll += (targetScroll - currentScroll) * scrollAlpha;
      mouse.x += (mouse.targetX - mouse.x) * mouseAlpha;
      mouse.y += (mouse.targetY - mouse.y) * mouseAlpha;

      evalTrajectory(currentScroll);

      const parallaxX = mouse.x * 0.85;
      const parallaxY = mouse.y * 0.55;

      targetCamPos.set(splinePos.x + parallaxX, splinePos.y + parallaxY, splinePos.z);
      targetLookAt.set(
        splineLook.x + parallaxX * 0.4,
        splineLook.y + parallaxY * 0.4,
        splineLook.z
      );

      currentCamPos.lerp(targetCamPos, camAlpha);
      currentLookAt.lerp(targetLookAt, camAlpha);

      camera.position.copy(currentCamPos);
      camera.lookAt(currentLookAt);

      // Dynamic lights track camera corridor
      cameraSpot.position.set(
        currentCamPos.x + parallaxX * 0.5,
        currentCamPos.y + 0.8,
        currentCamPos.z - 1.5
      );
      forwardBeaconLight.position.set(
        splineLook.x,
        splineLook.y + 2.5,
        currentCamPos.z - 22
      );

      particles.rotation.z = elapsedTime * 0.015;
      particles.rotation.y = elapsedTime * 0.008;

      renderer.render(scene, camera);
    };

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && !prefersReducedMotion) {
        lastTimestamp = performance.now();
        animationFrameId = requestAnimationFrame(animate);
      } else {
        cancelAnimationFrame(animationFrameId);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (prefersReducedMotion) {
      cameraSpot.position.set(currentCamPos.x, currentCamPos.y + 0.8, currentCamPos.z - 1.5);
      forwardBeaconLight.position.set(0, 2, -12);
      renderer.render(scene, camera);
    } else {
      animationFrameId = requestAnimationFrame(animate);
    }

    onReady?.();

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      resizeObserver.disconnect();

      pillarGeo.dispose();
      goldStripeGeo.dispose();
      lintelGeo.dispose();
      ringGeo.dispose();
      coreGeo.dispose();
      particleGeometry.dispose();

      obsidianMaterial.dispose();
      titaniumEdgeMaterial.dispose();
      goldFilamentMaterial.dispose();
      beaconCoreMaterial.dispose();
      particleMaterial.dispose();
      particleTexture.dispose();

      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onReady]);

  return <div ref={containerRef} className="h-full w-full" />;
}
