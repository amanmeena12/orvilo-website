import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { spatialState } from '../hooks/useSpatialMotion';
import { useTheme } from '../hooks/useTheme';

const FilmAbberationShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uChromatic: { value: 0 },
    uGrain: { value: 0.03 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uChromatic;
    uniform float uGrain;
    varying vec2 vUv;

    float rand(vec2 co) {
      return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec2 offset = vec2(uChromatic * 0.0055, 0.0);
      float r = texture2D(tDiffuse, vUv + offset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - offset).b;
      vec3 col = vec3(r, g, b);
      float n = (rand(vUv + fract(uTime)) - 0.5) * uGrain;
      col += vec3(n);
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

function readGlPalette() {
  const s = getComputedStyle(document.documentElement);
  return {
    bg: new THREE.Color(s.getPropertyValue('--gl-bg').trim() || '#07080A'),
    grid: new THREE.Color(s.getPropertyValue('--gl-grid').trim() || '#243038'),
    accent: new THREE.Color(s.getPropertyValue('--gl-accent').trim() || '#C6FF3D'),
    secondary: new THREE.Color(s.getPropertyValue('--gl-secondary').trim() || '#7AE7FF'),
    station: new THREE.Color(s.getPropertyValue('--gl-station').trim() || '#FF5A36'),
  };
}

/**
 * Persistent WebGL "ORVILO FIELD":
 * Perspective shader-driven grid terrain, 2,400 elevation contour points,
 * data-route traces, distant station markers, and CatmullRom camera fly-through.
 * Falls back cleanly on mobile/reduced-motion/non-WebGL environments.
 */
const SpatialCanvas: React.FC = () => {
  const hostRef = useRef<HTMLDivElement>(null);
  const { theme, reduceMotion } = useTheme();
  const [webglFailed, setWebglFailed] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const targetColorsRef = useRef({
    bg: new THREE.Color('#07080A'),
    grid: new THREE.Color('#243038'),
    accent: new THREE.Color('#C6FF3D'),
    secondary: new THREE.Color('#7AE7FF'),
    station: new THREE.Color('#FF5A36'),
  });

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    targetColorsRef.current = readGlPalette();
  }, [theme]);

  useEffect(() => {
    if (reduceMotion || isMobile) return;
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const initial = readGlPalette();
    targetColorsRef.current = initial;

    const scene = new THREE.Scene();
    scene.background = initial.bg.clone();
    scene.fog = new THREE.FogExp2(initial.bg.getHex(), 0.014);

    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 220);

    // CatmullRom Fly-Through Path through Hero -> Services -> Products -> Creative -> Contact
    const cameraPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 5.2, 42),
      new THREE.Vector3(6.5, 7.2, 22),
      new THREE.Vector3(-4.5, 5.8, 2),
      new THREE.Vector3(3.2, 8.2, -18),
      new THREE.Vector3(0, 14.5, -36),
    ]);

    // 1. Shader-driven Grid Terrain (optimized 48x48 mesh)
    const terrainGeo = new THREE.PlaneGeometry(160, 160, 48, 48);
    terrainGeo.rotateX(-Math.PI / 2);
    const terrainMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uGridColor: { value: initial.grid.clone() },
        uAccentColor: { value: initial.accent.clone() },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        varying vec3 vWorldPos;
        varying float vElev;
        void main() {
          vec3 p = position;
          float ridge = sin(p.x * 0.14 + uTime * 0.28) * cos(p.z * 0.11 - uTime * 0.18) * 2.2;
          float fine = sin((p.x + p.z) * 0.35 + uTime * 0.4) * 0.45;
          p.y += ridge + fine;
          vElev = p.y;
          vec4 wp = modelMatrix * vec4(p, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uGridColor;
        uniform vec3 uAccentColor;
        varying vec3 vWorldPos;
        varying float vElev;
        void main() {
          float dist = length(vWorldPos.xz);
          float alpha = smoothstep(82.0, 18.0, dist);
          float accentMix = clamp((vElev + 1.2) * 0.14, 0.0, 0.42);
          vec3 col = mix(uGridColor, uAccentColor, accentMix);
          gl_FragColor = vec4(col, alpha * 0.55);
        }
      `,
      wireframe: true,
      transparent: true,
    });
    const terrain = new THREE.Mesh(terrainGeo, terrainMat);
    terrain.position.y = -2.2;
    scene.add(terrain);

    // 2. Contour Points (1,600 particles)
    const count = 1600;
    const posArr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const x = ((i * 73) % 140) - 70;
      const z = ((i * 137) % 140) - 70;
      const y = Math.sin(x * 0.16) * Math.cos(z * 0.14) * 2.4 + 0.35;
      posArr[i * 3] = x;
      posArr[i * 3 + 1] = y - 1.8;
      posArr[i * 3 + 2] = z;
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: initial.secondary,
      size: 0.22,
      transparent: true,
      opacity: 0.65,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    scene.add(points);

    // 3. Distant Architectural Stations + Data Routes
    const stationCoords: [number, number, number][] = [
      [-16, 1.4, 20],
      [15, 2.0, 4],
      [-11, 1.8, -14],
      [14, 2.4, -28],
    ];
    const stationMat = new THREE.LineBasicMaterial({
      color: initial.station,
      transparent: true,
      opacity: 0.68,
    });
    const stationMeshes: THREE.LineSegments[] = [];
    stationCoords.forEach(([sx, sy, sz], idx) => {
      const box = new THREE.BoxGeometry(2.8, 5.2 + idx * 0.7, 2.8);
      const edges = new THREE.EdgesGeometry(box);
      const wire = new THREE.LineSegments(edges, stationMat);
      wire.position.set(sx, sy, sz);
      scene.add(wire);
      stationMeshes.push(wire);
      box.dispose();
    });

    const routeMat = new THREE.LineBasicMaterial({
      color: initial.accent,
      transparent: true,
      opacity: 0.45,
    });
    const routeGeo = new THREE.BufferGeometry().setFromPoints(cameraPath.getPoints(80));
    const routeLine = new THREE.Line(routeGeo, routeMat);
    routeLine.position.y = -3.8;
    scene.add(routeLine);

    // 4. Subtle Composer (Bloom <= 0.08 + 3% Grain + Transition Chromatic Aberration)
    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.07,
      0.35,
      0.85
    );
    const shaderPass = new ShaderPass(FilmAbberationShader);
    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    composer.addPass(shaderPass);

    let raf = 0;
    let lastTime = performance.now();
    let lowFpsCounter = 0;
    let warmupFrames = 0;
    let usePostFx = true;

    const currentBg = initial.bg.clone();
    const currentGrid = initial.grid.clone();
    const currentAccent = initial.accent.clone();
    const currentSec = initial.secondary.clone();
    const currentStation = initial.station.clone();

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const animate = (now: number) => {
      raf = requestAnimationFrame(animate);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;
      warmupFrames += 1;
      if (dt > 0 && warmupFrames > 8) {
        const instantFps = Math.round(1 / dt);
        spatialState.currentFps = Math.round(spatialState.currentFps * 0.85 + instantFps * 0.15);
        if (spatialState.currentFps < 45) {
          lowFpsCounter += 1;
          if (lowFpsCounter > 16 && usePostFx) {
            usePostFx = false; // adaptive quality fallback on constrained GPUs
          }
        } else {
          lowFpsCounter = Math.max(0, lowFpsCounter - 1);
        }
      }

      // Smooth 0.8s palette uniform lerp on theme switches
      const tgt = targetColorsRef.current;
      const lerpFactor = Math.min(1, dt * 3.8);
      currentBg.lerp(tgt.bg, lerpFactor);
      currentGrid.lerp(tgt.grid, lerpFactor);
      currentAccent.lerp(tgt.accent, lerpFactor);
      currentSec.lerp(tgt.secondary, lerpFactor);
      currentStation.lerp(tgt.station, lerpFactor);

      scene.background = currentBg;
      if (scene.fog instanceof THREE.FogExp2) scene.fog.color.copy(currentBg);
      terrainMat.uniforms.uTime.value = now * 0.001;
      terrainMat.uniforms.uGridColor.value.copy(spatialState.signalLostMode ? currentStation : currentGrid);
      terrainMat.uniforms.uAccentColor.value.copy(currentAccent);
      ptsMat.color.copy(currentSec);
      stationMat.color.copy(currentStation);
      routeMat.color.copy(currentAccent);

      // Camera CatmullRom scroll rig + pointer look parallax + dive FOV pulse
      const t = Math.min(0.99, Math.max(0.01, spatialState.scrollProgress));
      const pos = cameraPath.getPointAt(t);
      const lookTarget = cameraPath.getPointAt(Math.min(1, t + 0.14));

      camera.position.set(
        pos.x + spatialState.mouseXNorm * 1.4,
        pos.y - spatialState.mouseYNorm * 0.65,
        pos.z - spatialState.transitionImpulse * 5.0
      );
      camera.lookAt(lookTarget.x, lookTarget.y - 2.4, lookTarget.z - 14);
      camera.fov = 48 + spatialState.transitionImpulse * 9;
      camera.updateProjectionMatrix();

      // Rotate distant architectural station beacons subtly
      stationMeshes.forEach((m, i) => {
        m.rotation.y += dt * (0.12 + i * 0.03);
      });

      spatialState.transitionImpulse = Math.max(0, spatialState.transitionImpulse - dt * 1.6);
      shaderPass.uniforms.uTime.value = now * 0.001;
      shaderPass.uniforms.uChromatic.value = spatialState.transitionImpulse;

      if (usePostFx) {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }
    };

    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      terrainGeo.dispose();
      terrainMat.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      routeGeo.dispose();
      routeMat.dispose();
      stationMeshes.forEach((m) => m.geometry.dispose());
      stationMat.dispose();
      composer.dispose();
      renderer.dispose();
      container.innerHTML = '';
    };
  }, [reduceMotion, isMobile]);

  // Fallback on mobile, reduced-motion, or non-WebGL browsers (zero-dependency perspective CSS grid)
  if (reduceMotion || isMobile || webglFailed) {
    return (
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 'var(--z-field)',
          pointerEvents: 'none',
          backgroundImage:
            'linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          opacity: 0.45,
        }}
      />
    );
  }

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-field)',
        pointerEvents: 'none',
      }}
    />
  );
};

export default SpatialCanvas;
