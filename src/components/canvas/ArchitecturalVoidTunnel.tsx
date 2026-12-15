"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function ArchitecturalVoidTunnel() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // --- Scene, Camera, Renderer ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070a, 0.018);

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 500);
    camera.position.set(0, 0, 14);

    const renderer = new THREE.WebGLRenderer({
      powerPreference: "high-performance",
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0x0e1726, 2.0);
    scene.add(ambientLight);

    // Dynamic light tracking camera
    const cameraSpot = new THREE.PointLight(0xfef08a, 4.5, 35, 1.8);
    scene.add(cameraSpot);

    // Golden ambient beacon lights placed at key spatial waypoints
    const beaconColors = [0xd4af37, 0xf59e0b, 0xe5c07b, 0xd4af37, 0xf59e0b, 0xffd700];
    const beaconCoords = [
      new THREE.Vector3(0, 2, 0),
      new THREE.Vector3(4, 3, -25),
      new THREE.Vector3(-4, -1, -50),
      new THREE.Vector3(6, 4, -80),
      new THREE.Vector3(-5, 2, -110),
      new THREE.Vector3(0, 6, -145),
    ];

    beaconCoords.forEach((coord, i) => {
      const beacon = new THREE.PointLight(beaconColors[i], 3.5, 40, 1.6);
      beacon.position.copy(coord);
      scene.add(beacon);

      // Glowing core mesh for each beacon
      const coreGeo = new THREE.SphereGeometry(0.25, 16, 16);
      const coreMat = new THREE.MeshBasicMaterial({ color: beaconColors[i] });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      coreMesh.position.copy(coord);
      scene.add(coreMesh);
    });

    // --- Architectural Monolith Pillars & Frames ---
    const tunnelGroup = new THREE.Group();
    scene.add(tunnelGroup);

    // Materials
    const obsidianMaterial = new THREE.MeshStandardMaterial({
      color: 0x080c14,
      roughness: 0.16,
      metalness: 0.88,
      wireframe: false,
    });

    const titaniumEdgeMaterial = new THREE.MeshStandardMaterial({
      color: 0x222d3d,
      roughness: 0.35,
      metalness: 0.95,
    });

    const goldFilamentMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      emissive: 0xd4af37,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.9,
    });

    // Generate Architectural Colonnade along Z axis (-160 to +15)
    const pillarCount = 28;
    const tunnelLength = 160;

    for (let i = 0; i < pillarCount; i++) {
      const zPos = 12 - (i / pillarCount) * tunnelLength;
      const angle = (i / pillarCount) * Math.PI * 2.2;
      const xOffset = Math.sin(angle) * 7.5;
      const yOffset = Math.cos(angle * 0.8) * 1.5;

      // Left & Right Monolithic Pillars
      const pillarGeo = new THREE.BoxGeometry(1.6, 14, 2.4);

      // Left Pillar
      const leftPillar = new THREE.Mesh(pillarGeo, obsidianMaterial);
      leftPillar.position.set(xOffset - 6.5, yOffset, zPos);
      leftPillar.rotation.y = Math.PI * 0.08 + angle * 0.15;
      tunnelGroup.add(leftPillar);

      // Left Pillar Gold Inset
      const goldStripeGeo = new THREE.BoxGeometry(0.08, 13.8, 0.08);
      const leftStripe = new THREE.Mesh(goldStripeGeo, goldFilamentMaterial);
      leftStripe.position.set(xOffset - 5.6, yOffset, zPos);
      tunnelGroup.add(leftStripe);

      // Right Pillar
      const rightPillar = new THREE.Mesh(pillarGeo, obsidianMaterial);
      rightPillar.position.set(xOffset + 6.5, yOffset, zPos);
      rightPillar.rotation.y = -Math.PI * 0.08 - angle * 0.15;
      tunnelGroup.add(rightPillar);

      // Right Pillar Gold Inset
      const rightStripe = new THREE.Mesh(goldStripeGeo, goldFilamentMaterial);
      rightStripe.position.set(xOffset + 5.6, yOffset, zPos);
      tunnelGroup.add(rightStripe);

      // Architectural Arch Frames every 4 pillars
      if (i % 4 === 0) {
        const lintelGeo = new THREE.BoxGeometry(15, 0.8, 1.2);
        const lintel = new THREE.Mesh(lintelGeo, titaniumEdgeMaterial);
        lintel.position.set(xOffset, yOffset + 6.5, zPos);
        tunnelGroup.add(lintel);

        // Halo ring inside portal
        const ringGeo = new THREE.TorusGeometry(3.6, 0.04, 16, 64);
        const ring = new THREE.Mesh(ringGeo, goldFilamentMaterial);
        ring.position.set(xOffset, yOffset + 0.5, zPos);
        tunnelGroup.add(ring);
      }
    }

    // --- Floating Gold Dust Particle Field ---
    const particleCount = 900;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      particlePositions[i3] = (Math.random() - 0.5) * 32;
      particlePositions[i3 + 1] = (Math.random() - 0.5) * 22;
      particlePositions[i3 + 2] = 20 - Math.random() * 180;
      particleScales[i] = Math.random() * 1.5 + 0.5;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );

    // Circular particle texture
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, "rgba(254, 240, 138, 1)");
      gradient.addColorStop(0.3, "rgba(212, 175, 55, 0.8)");
      gradient.addColorStop(0.7, "rgba(245, 158, 11, 0.3)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(16, 16, 16, 0, Math.PI * 2);
      ctx.fill();
    }
    const particleTexture = new THREE.CanvasTexture(canvas);

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.32,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // --- Waypoint Spline Definition (Architectural Orbit Sweep) ---
    // Smooth 3D trajectory guiding the camera through 60-90 deg sweep orbits
    const cameraWaypoints = [
      { t: 0.0,  pos: new THREE.Vector3(0, 0.4, 14),       lookAt: new THREE.Vector3(0, 0, -15) },
      { t: 0.16, pos: new THREE.Vector3(5.8, 1.8, -12),     lookAt: new THREE.Vector3(-1.5, 0.2, -28) },
      { t: 0.33, pos: new THREE.Vector3(-6.2, -0.6, -38),   lookAt: new THREE.Vector3(1.2, 1.0, -56) },
      { t: 0.52, pos: new THREE.Vector3(7.4, 3.2, -72),     lookAt: new THREE.Vector3(-1.0, 0.5, -92) },
      { t: 0.70, pos: new THREE.Vector3(-5.5, 1.2, -105),   lookAt: new THREE.Vector3(0.5, 0, -122) },
      { t: 0.86, pos: new THREE.Vector3(4.5, -1.8, -132),   lookAt: new THREE.Vector3(-0.5, 0.5, -145) },
      { t: 1.0,  pos: new THREE.Vector3(0, 3.5, -152),     lookAt: new THREE.Vector3(0, 8.0, -175) },
    ];

    // Mouse coordinates for interactive parallax
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMouseMove);

    // Resize handler
    const onResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Current interpolation states
    let currentScroll = 0;
    let targetScroll = 0;
    const currentCamPos = camera.position.clone();
    const currentLookAt = new THREE.Vector3(0, 0, -20);

    // Helper: evaluate position & lookAt at scroll fraction t
    const getTrajectory = (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));
      // Find bounding segments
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
      // Smooth cubic hermite curve
      const smoothT = localT * localT * (3 - 2 * localT);

      const pos = new THREE.Vector3().lerpVectors(p0.pos, p1.pos, smoothT);
      const look = new THREE.Vector3().lerpVectors(p0.lookAt, p1.lookAt, smoothT);
      return { pos, look };
    };

    // --- Animation Loop ---
    let animationFrameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Read scroll progress
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      currentScroll += (targetScroll - currentScroll) * 0.055;

      // Mouse smoothing
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      // Get target waypoint from spline
      const { pos: splinePos, look: splineLook } = getTrajectory(currentScroll);

      // Add mouse parallax offset to camera position and target
      const parallaxX = mouse.x * 0.9;
      const parallaxY = mouse.y * 0.6;

      currentCamPos.lerp(
        new THREE.Vector3(
          splinePos.x + parallaxX,
          splinePos.y + parallaxY,
          splinePos.z
        ),
        0.065
      );

      currentLookAt.lerp(
        new THREE.Vector3(
          splineLook.x + parallaxX * 0.4,
          splineLook.y + parallaxY * 0.4,
          splineLook.z
        ),
        0.065
      );

      camera.position.copy(currentCamPos);
      camera.lookAt(currentLookAt);

      // Follow camera with dynamic headlight
      cameraSpot.position.set(
        currentCamPos.x + parallaxX * 0.5,
        currentCamPos.y + 0.8,
        currentCamPos.z - 1.2
      );

      // Subtle particle float
      particles.rotation.z = elapsedTime * 0.015;
      particles.rotation.y = elapsedTime * 0.008;

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      camera.lookAt(currentLookAt);
      renderer.render(scene, camera);
    } else {
      animate();
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      particleTexture.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden opacity-55"
    />
  );
}
