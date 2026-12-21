import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroCanvas({ theme }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.set(0, 2.2, isMobile ? 10 : 7.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    container.appendChild(renderer.domElement);

    const cyan = theme === "light" ? 0x0284c7 : 0x00e5ff;
    const violet = theme === "light" ? 0x7c3aed : 0x8b5cf6;

    // 3D Particle Wave Plane
    const cols = isMobile ? 28 : 48;
    const rows = isMobile ? 20 : 32;
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const c1 = new THREE.Color(cyan);
    const c2 = new THREE.Color(violet);

    let idx = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const x = (ix - cols / 2) * 0.45;
        const z = (iz - rows / 2) * 0.45;
        positions[idx * 3] = x;
        positions[idx * 3 + 1] = -1.6;
        positions[idx * 3 + 2] = z;

        const mixed = c1.clone().lerp(c2, ix / cols);
        colors[idx * 3] = mixed.r;
        colors[idx * 3 + 1] = mixed.g;
        colors[idx * 3 + 2] = mixed.b;
        idx++;
      }
    }

    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    waveGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const waveMat = new THREE.PointsMaterial({
      size: isMobile ? 0.065 : 0.055,
      vertexColors: true,
      transparent: true,
      opacity: theme === "light" ? 0.6 : 0.8,
    });
    const wavePoints = new THREE.Points(waveGeo, waveMat);
    scene.add(wavePoints);

    // Floating Wireframe Geodesic Sphere
    const sphereGeo = new THREE.IcosahedronGeometry(1.5, 2);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: cyan,
      wireframe: true,
      transparent: true,
      opacity: theme === "light" ? 0.18 : 0.25,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.position.set(isMobile ? 0 : 3.2, isMobile ? 1.4 : 0.5, -1.5);
    scene.add(sphere);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      const posAttr = waveGeo.attributes.position;

      let i = 0;
      for (let ix = 0; ix < cols; ix++) {
        for (let iz = 0; iz < rows; iz++) {
          const y =
            -1.65 +
            Math.sin((ix + t * 2.2) * 0.3) * 0.38 +
            Math.cos((iz + t * 1.8) * 0.35) * 0.32;
          posAttr.setY(i, y);
          i++;
        }
      }
      posAttr.needsUpdate = true;

      sphere.rotation.y = t * 0.18 + pointer.x * 0.4;
      sphere.rotation.x = t * 0.12 + pointer.y * 0.3;

      camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      waveGeo.dispose();
      waveMat.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return <div ref={containerRef} className="hero-canvas-wrap" aria-hidden="true" />;
}
