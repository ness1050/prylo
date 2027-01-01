import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
/** Decorative iridescent 3D shapes that follows the pointer. */
export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current!;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
    camera.position.z = 7;
    const pmrem = new THREE.PMREMGenerator(renderer), env = pmrem.fromScene(new RoomEnvironment()).texture;
    scene.environment = env;
    const glass = new THREE.MeshPhysicalMaterial({ color: 0x9fb4ff, metalness: 0.85, roughness: 0.12, iridescence: 1, iridescenceIOR: 1.8, clearcoat: 1 });
    for (const [colour, px, py] of [[0xff2fc0, -4, 2], [0x22ffd5, 4, -2]]) { const light = new THREE.DirectionalLight(colour, 4); light.position.set(px, py, 3); scene.add(light); }
    const geometries = [new THREE.TorusGeometry(1.15, 0.42, 48, 96), new THREE.SphereGeometry(0.55, 48, 48), new THREE.CapsuleGeometry(0.34, 1.1, 12, 32)];
    const spots = [[-0.2, -0.2], [1.5, 1.5], [-1.6, 1.4]];
    const shapes = geometries.map((g, n) => { const m = new THREE.Mesh(g, glass); m.position.set(spots[n][0], spots[n][1], 0); scene.add(m); return m; });
    const size = box.clientWidth;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(size, size);
    box.appendChild(renderer.domElement);
    let x = 0, y = 0;
    const move = (e: PointerEvent) => { x = e.clientX / innerWidth - 0.5; y = e.clientY / innerHeight - 0.5; };
    addEventListener('pointermove', move);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const draw = (t: number) => {
      shapes.forEach((m, n) => {
        m.rotation.set(0.5 + t / (5000 + n * 900) + y, t / (6000 - n * 700) + x, n * 0.8);
        m.position.y = spots[n][1] + Math.sin(t / 900 + n * 2) * 0.12;
      });
      renderer.render(scene, camera);
    };
    if (still) draw(0); else renderer.setAnimationLoop(draw);
    return () => { removeEventListener('pointermove', move); renderer.setAnimationLoop(null); geometries.forEach(g => g.dispose()); glass.dispose(); env.dispose(); pmrem.dispose(); renderer.dispose(); renderer.domElement.remove(); };
  }, []);
  return <div ref={ref} aria-hidden="true" className="mx-auto w-full max-w-md" />;
}
