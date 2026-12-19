"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { CupDesign } from "@/content/cupDesigns";
import { drawCupTexture, drawShadowTexture } from "./cupTexture";

const BODY_PROFILE = [
  new THREE.Vector2(0.74, 0),
  new THREE.Vector2(0.76, 0.06),
  new THREE.Vector2(0.78, 0.12),
  new THREE.Vector2(1.1, 2.86),
  new THREE.Vector2(1.12, 2.92),
];
const LID_PROFILE = [
  new THREE.Vector2(0.0, 3.36),
  new THREE.Vector2(0.55, 3.34),
  new THREE.Vector2(0.95, 3.24),
  new THREE.Vector2(1.1, 3.14),
  new THREE.Vector2(1.18, 3.12),
  new THREE.Vector2(1.22, 3.06),
  new THREE.Vector2(1.22, 2.94),
  new THREE.Vector2(1.17, 2.88),
  new THREE.Vector2(1.08, 2.88),
];

function yShape() {
  // Same proportions as the 2D Y mark, centred, 1 unit tall.
  const pts: [number, number][] = [[6, 6], [35, 6], [50, 33], [65, 6], [94, 6], [63, 55], [63, 94], [37, 94], [37, 55]];
  const s = new THREE.Shape();
  pts.forEach(([x, y], i) => {
    const px = (x - 50) / 88;
    const py = -(y - 50) / 88;
    if (i === 0) s.moveTo(px, py);
    else s.lineTo(px, py);
  });
  s.closePath();
  return s;
}

/** Lathe UVs are spaced per profile point; remap V by height so the wrap isn't stretched. */
function bodyGeometry() {
  const g = new THREE.LatheGeometry(BODY_PROFILE, 72, Math.PI, Math.PI * 2);
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  const top = BODY_PROFILE[BODY_PROFILE.length - 1].y;
  for (let i = 0; i < uv.count; i++) uv.setY(i, pos.getY(i) / top);
  uv.needsUpdate = true;
  return g;
}

const shared = (() => {
  let cache: null | {
    body: THREE.LatheGeometry;
    lid: THREE.LatheGeometry;
    base: THREE.CircleGeometry;
    charm: THREE.ExtrudeGeometry;
    cord: THREE.CylinderGeometry;
    ring: THREE.TorusGeometry;
    shadow: THREE.CanvasTexture;
  } = null;
  return () => {
    if (!cache) {
      const shadow = new THREE.CanvasTexture(drawShadowTexture());
      cache = {
        body: bodyGeometry(),
        lid: new THREE.LatheGeometry(LID_PROFILE, 72),
        base: new THREE.CircleGeometry(0.74, 48),
        charm: new THREE.ExtrudeGeometry(yShape(), { depth: 0.08, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 }),
        cord: new THREE.CylinderGeometry(0.008, 0.008, 0.6, 6),
        ring: new THREE.TorusGeometry(0.06, 0.014, 8, 20),
        shadow,
      };
    }
    return cache;
  };
})();

function Cup({ design, angle, radius, active, index }: { design: CupDesign; angle: number; radius: number; active: boolean; index: number }) {
  const g = shared();
  const ref = useRef<THREE.Group>(null);
  const charmRef = useRef<THREE.Group>(null);
  const tex = useMemo(() => {
    const t = new THREE.CanvasTexture(drawCupTexture(design));
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, [design]);
  const mats = useMemo(
    () => ({
      body: new THREE.MeshStandardMaterial({ map: tex, roughness: 0.62, metalness: 0, side: THREE.FrontSide }),
      inner: new THREE.MeshStandardMaterial({ color: "#f3e6d2", roughness: 0.9, side: THREE.BackSide }),
      lid: new THREE.MeshStandardMaterial({ color: design.lid, roughness: 0.38, metalness: 0.02 }),
      charm: new THREE.MeshStandardMaterial({ color: design.charm, roughness: 0.25, metalness: 0.15 }),
      gold: new THREE.MeshStandardMaterial({ color: "#c9a36a", roughness: 0.3, metalness: 0.8 }),
      cord: new THREE.MeshStandardMaterial({ color: "#301A13", roughness: 0.8 }),
      base: new THREE.MeshStandardMaterial({ color: design.body, roughness: 0.8 }),
    }),
    [tex, design]
  );
  useEffect(() => () => { tex.dispose(); Object.values(mats).forEach((m) => m.dispose()); }, [tex, mats]);

  useFrame((state, dt) => {
    if (!ref.current) return;
    const target = active ? 1.18 : 0.86;
    const s = THREE.MathUtils.damp(ref.current.scale.x, target, 6, dt);
    ref.current.scale.setScalar(s);
    const lift = active ? Math.sin(state.clock.elapsedTime * 1.4) * 0.06 + 0.12 : 0;
    ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, lift, 5, dt);
    if (charmRef.current) {
      charmRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.8 + index) * (active ? 0.12 : 0.05);
    }
  });

  return (
    <group position={[Math.sin(angle) * radius, 0, Math.cos(angle) * radius]} rotation={[0, angle, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <planeGeometry args={[2.6, 2.6]} />
        <meshBasicMaterial map={g.shadow} transparent depthWrite={false} opacity={active ? 0.9 : 0.6} />
      </mesh>
      <group ref={ref} rotation={[0, -0.32, 0]}>
        <mesh geometry={g.body} material={mats.body} castShadow />
        <mesh geometry={g.body} material={mats.inner} />
        <mesh geometry={g.base} material={mats.base} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} />
        <mesh geometry={g.lid} material={mats.lid} castShadow />
        {/* charm hangs from the lid rim, front-right */}
        <group position={[0.78, 2.92, 0.86]} ref={charmRef}>
          <mesh geometry={g.cord} material={mats.cord} position={[0, -0.3, 0]} />
          <mesh geometry={g.ring} material={mats.gold} position={[0, -0.64, 0]} rotation={[0, Math.PI / 2, 0]} />
          <mesh geometry={g.charm} material={mats.charm} position={[0, -0.92, -0.04]} scale={0.42} />
        </group>
      </group>
    </group>
  );
}

function Rig({ designs, index, drag }: { designs: CupDesign[]; index: number; drag: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const { size, camera } = useThree();
  const radius = size.width < 900 ? 3.4 : 4.2;
  const step = (Math.PI * 2) / designs.length;
  useEffect(() => {
    camera.position.set(0, 3.4, radius + 10.5);
    camera.lookAt(0, 1.75, 0);
  }, [camera, radius]);
  useFrame((_, dt) => {
    if (!group.current) return;
    const target = -index * step + drag.current;
    // shortest-path damping
    let cur = group.current.rotation.y;
    let diff = target - cur;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    cur += diff * (1 - Math.exp(-7 * dt));
    group.current.rotation.y = cur;
  });
  return (
    <group ref={group}>
      {designs.map((d, i) => (
        <Cup key={d.id} design={d} angle={i * step} radius={radius} active={i === index} index={i} />
      ))}
    </group>
  );
}

export default function CupCarousel3D({ designs, index, onIndex }: { designs: CupDesign[]; index: number; onIndex: (i: number) => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const drag = useRef(0);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Fonts must be ready before cup wraps are painted onto canvases.
    document.fonts?.ready.then(() => setReady(true)).catch(() => setReady(true));
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let startX = 0, down = false, moved = false;
    const step = (Math.PI * 2) / designs.length;
    const onDown = (e: PointerEvent) => { down = true; moved = false; startX = e.clientX; el.setPointerCapture(e.pointerId); el.classList.add("is-dragging"); };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      drag.current = (dx / el.clientWidth) * Math.PI * 1.1;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      el.classList.remove("is-dragging");
      const shift = Math.round(drag.current / step);
      drag.current = 0;
      if (moved && shift !== 0) onIndex((((index - shift) % designs.length) + designs.length) % designs.length);
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, [index, onIndex, designs.length]);

  return (
    <div ref={wrap} className="cups-canvas" aria-hidden>
      {ready && (
        <Canvas
          dpr={[1, 1.5]}
          frameloop={visible ? "always" : "never"}
          camera={{ fov: 30, near: 0.1, far: 80, position: [0, 3.4, 14.7] }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <hemisphereLight args={["#fff6e8", "#b45839", 0.9]} />
          <directionalLight position={[-4, 6, 6]} intensity={2.1} color="#fff1dc" />
          <directionalLight position={[5, 3, -4]} intensity={1.2} color="#ffb48a" />
          <pointLight position={[0, 2, 5]} intensity={6} distance={12} color="#ffffff" />
          <Rig designs={designs} index={index} drag={drag} />
        </Canvas>
      )}
    </div>
  );
}
