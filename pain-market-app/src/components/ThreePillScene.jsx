import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const STATE_INTENSITY = {
  overview: 0.2,
  birth: 0.45,
  marketing: 0.9,
  risk: 0.7,
  'human-cost': 1,
  evidence: 0.35,
};

export default function ThreePillScene({ state, pressed, onPressStart, onPressEnd }) {
  const mountRef = useRef(null);
  const intensityRef = useRef(STATE_INTENSITY.overview);

  useEffect(() => {
    intensityRef.current = STATE_INTENSITY[state] ?? 0.35;
  }, [state]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0.5, 5.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambient);
    const leftLight = new THREE.PointLight(0x86d7ff, 3.4, 20);
    leftLight.position.set(-3, 1, 2);
    scene.add(leftLight);
    const rightLight = new THREE.PointLight(0xff2d2d, 2.7, 20);
    rightLight.position.set(3, -1, 1);
    scene.add(rightLight);

    const splitPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.12, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25 })
    );
    splitPlane.rotation.z = 0.18;
    scene.add(splitPlane);

    const pill = new THREE.Group();
    const capsuleGeom = new THREE.CapsuleGeometry(1.1, 0.9, 16, 30);
    const capsuleMat = new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.42, metalness: 0.08 });
    const capsule = new THREE.Mesh(capsuleGeom, capsuleMat);
    capsule.rotation.z = Math.PI / 2;
    pill.add(capsule);

    const crack = new THREE.Mesh(
      new THREE.PlaneGeometry(2.2, 0.12),
      new THREE.MeshBasicMaterial({ color: 0xd71a1a, transparent: true, opacity: 0 })
    );
    crack.position.set(0.4, 0.02, 0.92);
    crack.rotation.z = 0.22;
    pill.add(crack);

    const textCanvas = document.createElement('canvas');
    textCanvas.width = 512;
    textCanvas.height = 256;
    const ctx = textCanvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, 512, 256);
      ctx.fillStyle = '#b4bdc8';
      ctx.font = 'bold 84px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('OC 80', 256, 145);
    }
    const textTexture = new THREE.CanvasTexture(textCanvas);
    const textMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.2, 0.55),
      new THREE.MeshBasicMaterial({ map: textTexture, transparent: true })
    );
    textMesh.position.set(0, 0, 1.02);
    pill.add(textMesh);
    scene.add(pill);

    const total = 550;
    const positions = new Float32Array(total * 3);
    const colors = new Float32Array(total * 3);
    const speeds = new Float32Array(total);
    const phases = new Float32Array(total);

    for (let i = 0; i < total; i += 1) {
      const fromLeft = i < total * 0.65;
      positions[i * 3] = fromLeft ? -3 - Math.random() * 2.2 : -0.25;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1.2;
      const c = fromLeft ? new THREE.Color(0x8ae5ff) : new THREE.Color(0xff4545);
      colors.set([c.r, c.g, c.b], i * 3);
      speeds[i] = 0.002 + Math.random() * 0.006;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const pointsGeom = new THREE.BufferGeometry();
    pointsGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointsGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const points = new THREE.Points(
      pointsGeom,
      new THREE.PointsMaterial({ size: 0.04, vertexColors: true, transparent: true, opacity: 0.85 })
    );
    scene.add(points);

    let raf;
    let mx = 0;
    let my = 0;
    const onMouseMove = (e) => {
      const rect = mount.getBoundingClientRect();
      mx = ((e.clientX - rect.left) / rect.width - 0.5) * 0.35;
      my = ((e.clientY - rect.top) / rect.height - 0.5) * 0.2;
    };
    mount.addEventListener('mousemove', onMouseMove);

    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      const flow = intensityRef.current + (pressed ? 0.8 : 0);

      pill.rotation.y = mx + Math.sin(t * 0.6) * 0.08;
      pill.rotation.x = -my + Math.cos(t * 0.4) * 0.05;
      pill.scale.setScalar(state === 'human-cost' ? 0.82 : 1);
      crack.material.opacity = state === 'risk' || state === 'human-cost' ? 0.8 : 0;
      capsuleMat.emissive.set(state === 'birth' || pressed ? 0x1b6d9c : 0x000000);
      capsuleMat.emissiveIntensity = pressed ? 0.45 : 0.14;

      const attr = pointsGeom.attributes.position;
      for (let i = 0; i < total; i += 1) {
        const i3 = i * 3;
        let x = attr.array[i3];
        let y = attr.array[i3 + 1];
        const s = speeds[i] * flow;
        x += s * (i < total * 0.65 ? 1 : 1.6);
        y += Math.sin(t * 2 + phases[i]) * 0.0023;
        if (x > 3.5) {
          x = -3 - Math.random() * 2.4;
          y = (Math.random() - 0.5) * 2.2;
        }
        if (x > -0.2 && x < 0.6) {
          y *= 0.98;
        }
        attr.array[i3] = x;
        attr.array[i3 + 1] = y;
      }
      attr.needsUpdate = true;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      if (!mount.clientWidth || !mount.clientHeight) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      mount.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    };
  }, [pressed, state]);

  return (
    <div className="pill-scene-wrap">
      <button
        className="pill-hitbox"
        onMouseDown={onPressStart}
        onMouseUp={onPressEnd}
        onMouseLeave={onPressEnd}
        onTouchStart={onPressStart}
        onTouchEnd={onPressEnd}
      >
        Press + Hold
      </button>
      <div className="pill-scene" ref={mountRef} />
    </div>
  );
}
