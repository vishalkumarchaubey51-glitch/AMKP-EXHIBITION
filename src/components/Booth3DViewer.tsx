import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type BoothKind = 'inline' | 'corner' | 'peninsula' | 'island' | 'kiosk';
export type BoothFinish = 'oak' | 'walnut' | 'graphite' | 'emerald';
export type LightingMood = 'hall' | 'day' | 'night';

export interface BoothConfig {
  kind: BoothKind;
  width: number; // meters
  depth: number; // meters
  finish: BoothFinish;
  lighting: LightingMood;
  showGrid?: boolean;
  showShadows?: boolean;
  showHalo?: boolean;
  showScreen?: boolean;
  showLounge?: boolean;
  showCounter?: boolean;
  showPlants?: boolean;
  autoRotate?: boolean;
  transparent?: boolean;
}

const FINISH_PALETTE: Record<BoothFinish, { wood: number; wall: number; trim: number; floor: number }> = {
  oak: { wood: 0xc8a47b, wall: 0xf7f6f2, trim: 0x16a765, floor: 0xd9c2a3 },
  walnut: { wood: 0x6e4f38, wall: 0xf0ede6, trim: 0x16a765, floor: 0x8f735b },
  graphite: { wood: 0x3b4046, wall: 0xe6e8ea, trim: 0x3ed68e, floor: 0x52575e },
  emerald: { wood: 0x1a5f46, wall: 0xf4faf7, trim: 0x3ed68e, floor: 0xc7d9cf },
};

export const Booth3DViewer: React.FC<{
  config: BoothConfig;
  className?: string;
  onCaptureReady?: (captureFn: () => string | null) => void;
}> = ({ config, className = '', onCaptureReady }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<{
    renderer?: THREE.WebGLRenderer;
    scene?: THREE.Scene;
    camera?: THREE.PerspectiveCamera;
    group?: THREE.Group;
    grid?: THREE.GridHelper;
    ambient?: THREE.AmbientLight;
    dir?: THREE.DirectionalLight;
    rim?: THREE.PointLight;
    theta: number;
    phi: number;
    radius: number;
    dragging: boolean;
    lastX: number;
    lastY: number;
    autoRotate: boolean;
  }>({
    theta: 0.72,
    phi: 0.96,
    radius: 13.5,
    dragging: false,
    lastX: 0,
    lastY: 0,
    autoRotate: config.autoRotate ?? true,
  });

  useEffect(() => {
    stateRef.current.autoRotate = config.autoRotate ?? true;
  }, [config.autoRotate]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      Math.max(el.clientWidth, 1) / Math.max(el.clientHeight, 1),
      0.1,
      100
    );

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(el.clientWidth || 400, el.clientHeight || 300);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);

    const dir = new THREE.DirectionalLight(0xfffcf4, 1.3);
    dir.position.set(10, 14, 10);
    dir.castShadow = true;
    dir.shadow.mapSize.width = 1024;
    dir.shadow.mapSize.height = 1024;
    dir.shadow.camera.near = 1;
    dir.shadow.camera.far = 40;
    const d = 11;
    dir.shadow.camera.left = -d;
    dir.shadow.camera.right = d;
    dir.shadow.camera.top = d;
    dir.shadow.camera.bottom = -d;
    dir.shadow.bias = -0.0005;
    scene.add(dir);

    const rim = new THREE.PointLight(0x3ed68e, 0.8, 18);
    rim.position.set(-6, 4, -5);
    scene.add(rim);

    const grid = new THREE.GridHelper(22, 22, 0x3a4048, 0x262b33);
    grid.position.y = -0.01;
    scene.add(grid);

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 36),
      new THREE.ShadowMaterial({ opacity: 0.24 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.005;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const group = new THREE.Group();
    scene.add(group);

    stateRef.current = {
      ...stateRef.current,
      renderer,
      scene,
      camera,
      group,
      grid,
      ambient,
      dir,
      rim,
    };

    if (onCaptureReady) {
      onCaptureReady(() => {
        renderer.render(scene, camera);
        return renderer.domElement.toDataURL('image/png');
      });
    }

    const updateCamera = () => {
      const s = stateRef.current;
      const x = s.radius * Math.sin(s.phi) * Math.sin(s.theta);
      const y = s.radius * Math.cos(s.phi);
      const z = s.radius * Math.sin(s.phi) * Math.cos(s.theta);
      camera.position.set(x, Math.max(y, 1.4), z);
      camera.lookAt(0, 1.35, 0);
    };

    const onDown = (e: PointerEvent) => {
      stateRef.current.dragging = true;
      stateRef.current.lastX = e.clientX;
      stateRef.current.lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      const s = stateRef.current;
      if (!s.dragging) return;
      const dx = e.clientX - s.lastX;
      const dy = e.clientY - s.lastY;
      s.theta -= dx * 0.008;
      s.phi = Math.max(0.38, Math.min(1.38, s.phi - dy * 0.006));
      s.lastX = e.clientX;
      s.lastY = e.clientY;
    };
    const onUp = () => {
      stateRef.current.dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      stateRef.current.radius = Math.max(6.5, Math.min(24, stateRef.current.radius + e.deltaY * 0.008));
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    const ro = new ResizeObserver(() => {
      const w = el.clientWidth || 400;
      const h = el.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(el);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (stateRef.current.autoRotate && !stateRef.current.dragging) {
        stateRef.current.theta += 0.0032;
      }
      updateCamera();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      dom.removeEventListener('wheel', onWheel);
      renderer.dispose();
    };
  }, []);

  // Rebuild parametric booth geometry whenever config changes
  useEffect(() => {
    const s = stateRef.current;
    if (!s.group || !s.scene || !s.grid || !s.ambient || !s.dir || !s.rim) return;

    const pal = FINISH_PALETTE[config.finish];
    const w = Math.max(2.5, Math.min(12, config.width));
    const d = Math.max(2.5, Math.min(10, config.depth));
    const wallH = config.kind === 'kiosk' ? 2.6 : 3.2;

    // Clear previous meshes
    while (s.group.children.length > 0) {
      const child = s.group.children.pop()!;
      if ((child as THREE.Mesh).geometry) (child as THREE.Mesh).geometry.dispose();
      const mat = (child as THREE.Mesh).material;
      if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
      else if (mat) mat.dispose();
    }

    // Lighting mood
    if (config.lighting === 'night') {
      s.scene.background = config.transparent ? null : new THREE.Color(0x0b0e13);
      s.ambient.intensity = 0.35;
      s.dir.intensity = 0.55;
      s.dir.color.setHex(0xcbd9ff);
      s.rim.intensity = 2.4;
      s.grid.material = new THREE.LineBasicMaterial({ color: 0x26323e });
    } else if (config.lighting === 'day') {
      s.scene.background = config.transparent ? null : new THREE.Color(0xeef2f5);
      s.ambient.intensity = 0.95;
      s.dir.intensity = 1.65;
      s.dir.color.setHex(0xffffff);
      s.rim.intensity = 0.5;
      s.grid.material = new THREE.LineBasicMaterial({ color: 0xcbd2d8 });
    } else {
      s.scene.background = config.transparent ? null : new THREE.Color(0x16181c);
      s.ambient.intensity = 0.72;
      s.dir.intensity = 1.25;
      s.dir.color.setHex(0xfffcf4);
      s.rim.intensity = 1.1;
      s.grid.material = new THREE.LineBasicMaterial({ color: 0x2a2f38 });
    }

    s.grid.visible = config.showGrid ?? true;
    s.dir.castShadow = config.showShadows ?? true;

    // Adjust camera radius to nicely frame booth
    s.radius = Math.max(w, d) * 1.48 + 3.2;

    const wallMat = new THREE.MeshStandardMaterial({ color: pal.wall, roughness: 0.55, metalness: 0.05 });
    const woodMat = new THREE.MeshStandardMaterial({ color: pal.wood, roughness: 0.6, metalness: 0.06 });
    const floorMat = new THREE.MeshStandardMaterial({ color: pal.floor, roughness: 0.5, metalness: 0.08 });
    const trimMat = new THREE.MeshStandardMaterial({
      color: pal.trim,
      emissive: pal.trim,
      emissiveIntensity: config.lighting === 'night' ? 1.5 : 0.75,
      roughness: 0.25,
    });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1b1e23, roughness: 0.4, metalness: 0.2 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x2e8555, roughness: 0.8 });

    const addBox = (
      bw: number,
      bh: number,
      bd: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material
    ) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      s.group!.add(mesh);
      return mesh;
    };

    // Raised Plinth Floor
    addBox(w, 0.16, d, 0, 0.08, 0, floorMat);
    // Subtle glowing plinth LED edge
    addBox(w + 0.04, 0.04, 0.04, 0, 0.03, d / 2, trimMat);
    addBox(w + 0.04, 0.04, 0.04, 0, 0.03, -d / 2, trimMat);
    addBox(0.04, 0.04, d + 0.04, -w / 2, 0.03, 0, trimMat);
    addBox(0.04, 0.04, d + 0.04, w / 2, 0.03, 0, trimMat);

    // Walls depending on booth kind
    if (config.kind === 'inline' || config.kind === 'corner' || config.kind === 'peninsula') {
      // Back wall
      addBox(w, wallH, 0.22, 0, wallH / 2 + 0.16, -d / 2 + 0.11, wallMat);
      // Warm oak vertical slats on back wall
      const slatCount = Math.max(4, Math.floor(w * 2.2));
      for (let i = 0; i < slatCount; i++) {
        const sx = -w * 0.42 + (i / (slatCount - 1)) * (w * 0.84);
        if (Math.abs(sx) > w * 0.22) {
          addBox(0.08, wallH - 0.35, 0.08, sx, wallH / 2 + 0.16, -d / 2 + 0.24, woodMat);
        }
      }
      // Top emerald light strip on back wall
      addBox(w - 0.4, 0.06, 0.06, 0, wallH + 0.12, -d / 2 + 0.25, trimMat);
    }

    if (config.kind === 'inline') {
      // Both left and right side walls enclosed
      addBox(0.22, wallH, d, -w / 2 + 0.11, wallH / 2 + 0.16, 0, wallMat);
      addBox(0.22, wallH, d, w / 2 - 0.11, wallH / 2 + 0.16, 0, wallMat);
      // Top front fascia canopy
      addBox(w, 0.22, d, 0, wallH + 0.22, 0, wallMat);
      addBox(w - 0.1, 0.06, 0.06, 0, wallH + 0.12, d / 2 - 0.04, trimMat);
    } else if (config.kind === 'corner') {
      // Left side wall only
      addBox(0.22, wallH, d, -w / 2 + 0.11, wallH / 2 + 0.16, 0, wallMat);
      // L-shaped canopy beam
      addBox(w, 0.24, 1.35, 0, wallH + 0.24, -d / 2 + 0.68, wallMat);
      addBox(1.2, 0.24, d, -w / 2 + 0.6, wallH + 0.24, 0, wallMat);
      // Slender front-left accent column
      addBox(0.22, wallH, 0.22, -w / 2 + 0.2, wallH / 2 + 0.16, d / 2 - 0.2, woodMat);
    } else if (config.kind === 'peninsula') {
      // Arched central feature canopy spanning forward
      addBox(w * 0.48, 0.22, d * 0.72, 0, wallH + 0.24, -d * 0.12, woodMat);
      addBox(w * 0.5, 0.05, d * 0.7, 0, wallH + 0.12, -d * 0.12, trimMat);
      addBox(0.24, wallH, 0.24, -w * 0.22, wallH / 2 + 0.16, d * 0.22, wallMat);
      addBox(0.24, wallH, 0.24, w * 0.22, wallH / 2 + 0.16, d * 0.22, wallMat);
    } else if (config.kind === 'island') {
      // Central illuminated monolith core
      const cw = Math.min(2.2, w * 0.28);
      const cd = Math.min(2.2, d * 0.28);
      addBox(cw, wallH - 0.3, cd, 0, (wallH - 0.3) / 2 + 0.16, 0, wallMat);
      addBox(cw + 0.06, 0.12, cd + 0.06, 0, wallH - 0.14, 0, woodMat);
      // Corner timber louver fins
      addBox(0.95, 2.2, 0.14, -w / 2 + 0.55, 1.26, -d / 2 + 0.5, woodMat);
      addBox(0.14, 2.2, 0.95, w / 2 - 0.5, 1.26, d / 2 - 0.55, woodMat);
    } else if (config.kind === 'kiosk') {
      // Freestanding 4-post open canopy pavilion
      const px = w / 2 - 0.18;
      const pz = d / 2 - 0.18;
      addBox(0.14, wallH, 0.14, -px, wallH / 2 + 0.16, -pz, woodMat);
      addBox(0.14, wallH, 0.14, px, wallH / 2 + 0.16, -pz, woodMat);
      addBox(0.14, wallH, 0.14, -px, wallH / 2 + 0.16, pz, woodMat);
      addBox(0.14, wallH, 0.14, px, wallH / 2 + 0.16, pz, woodMat);
      // Slatted roof beams
      addBox(w + 0.15, 0.18, 0.22, 0, wallH + 0.18, -pz, wallMat);
      addBox(w + 0.15, 0.18, 0.22, 0, wallH + 0.18, pz, wallMat);
      addBox(0.22, 0.18, d + 0.15, -px, wallH + 0.18, 0, wallMat);
      addBox(0.22, 0.18, d + 0.15, px, wallH + 0.18, 0, wallMat);
      addBox(w, 0.05, 0.05, 0, wallH + 0.08, pz, trimMat);
    }

    // Overhead suspended halo ring (for Island, Peninsula, or toggled on)
    if ((config.showHalo ?? (config.kind === 'island' || config.kind === 'peninsula'))) {
      const hy = wallH + 1.15;
      const hw = w * 0.86;
      const hd = d * 0.86;
      addBox(hw, 0.42, 0.16, 0, hy, -hd / 2, wallMat);
      addBox(hw, 0.42, 0.16, 0, hy, hd / 2, wallMat);
      addBox(0.16, 0.42, hd, -hw / 2, hy, 0, wallMat);
      addBox(0.16, 0.42, hd, hw / 2, hy, 0, wallMat);
      addBox(hw + 0.02, 0.05, 0.05, 0, hy - 0.22, hd / 2 + 0.06, trimMat);
      addBox(hw + 0.02, 0.05, 0.05, 0, hy - 0.22, -hd / 2 - 0.06, trimMat);
    }

    // Widescreen LED Screen
    if (config.showScreen ?? true) {
      const screenMat = new THREE.MeshStandardMaterial({
        color: 0x0f2e22,
        emissive: 0x16a765,
        emissiveIntensity: config.lighting === 'night' ? 0.9 : 0.42,
        roughness: 0.2,
      });
      if (config.kind === 'island') {
        addBox(1.5, 1.15, 0.08, 0, 1.65, Math.min(2.2, d * 0.28) / 2 + 0.05, darkMat);
        addBox(1.38, 1.02, 0.04, 0, 1.65, Math.min(2.2, d * 0.28) / 2 + 0.09, screenMat);
      } else if (config.kind === 'kiosk') {
        addBox(0.55, 0.85, 0.08, -0.5, 1.35, -0.3, darkMat);
        addBox(0.46, 0.72, 0.04, -0.5, 1.35, -0.25, screenMat);
      } else {
        const sw = Math.min(2.5, w * 0.44);
        addBox(sw + 0.14, 1.35, 0.08, 0, 1.85, -d / 2 + 0.26, darkMat);
        addBox(sw, 1.2, 0.04, 0, 1.85, -d / 2 + 0.3, screenMat);
      }
    }

    // Reception Counter
    if (config.showCounter ?? true) {
      const cz = config.kind === 'kiosk' ? 0.15 : d / 2 - 0.95;
      const cx = config.kind === 'island' ? 0 : config.kind === 'kiosk' ? 0 : -w * 0.22;
      addBox(1.65, 0.98, 0.56, cx, 0.65, cz, wallMat);
      addBox(1.75, 0.08, 0.64, cx, 1.14, cz, woodMat);
      addBox(1.66, 0.05, 0.05, cx, 0.22, cz + 0.29, trimMat);
    }

    // Meeting Lounge (table + chairs)
    if ((config.showLounge ?? true) && config.kind !== 'kiosk') {
      const lx = w * 0.24;
      const lz = d * 0.12;
      const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.06, 20), woodMat);
      tableTop.position.set(lx, 0.88, lz);
      tableTop.castShadow = true;
      s.group.add(tableTop);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, 0.72, 12), darkMat);
      leg.position.set(lx, 0.52, lz);
      s.group.add(leg);

      // 2-3 minimal lounge chairs
      const offsets = [
        [-0.78, 0],
        [0.78, 0],
        [0, 0.78],
      ];
      offsets.forEach(([ox, oz]) => {
        addBox(0.46, 0.42, 0.46, lx + ox, 0.37, lz + oz, wallMat);
      });
    }

    // Greenery Planters
    if (config.showPlants ?? true) {
      const addPlant = (px: number, pz: number) => {
        addBox(0.52, 0.46, 0.52, px, 0.39, pz, woodMat);
        const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(0.38, 1), leafMat);
        foliage.position.set(px, 0.92, pz);
        foliage.castShadow = true;
        s.group!.add(foliage);
      };
      addPlant(-w / 2 + 0.55, d / 2 - 0.55);
      if (w >= 4) addPlant(w / 2 - 0.55, -d / 2 + 0.55);
    }
  }, [config]);

  return <div ref={containerRef} className={`w-full h-full touch-none ${className}`} />;
};
