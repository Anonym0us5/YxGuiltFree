"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { CupDesign } from "@/content/cupDesigns";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Y_PATH } from "@/components/art/YMark";
import { drawCupTexture, drawLeatherBump, drawPaperBump, drawShadowTexture } from "./cupTexture";

// Paper cup, roughly a 12 oz takeaway cup: recessed base skirt, straight taper, rolled rim.
const BODY_PROFILE = [
  new THREE.Vector2(0.69, 0),
  new THREE.Vector2(0.71, 0.015),
  new THREE.Vector2(0.72, 0.09),
  new THREE.Vector2(1.075, 2.86),
];
const RIM_Y = 2.885;
// Domed lid modelled on Y's lids: skirt hugging the rim, shoulder, recessed ring, raised deck.
const LID_PROFILE = [
  new THREE.Vector2(0.0, 3.27),
  new THREE.Vector2(0.52, 3.27),
  new THREE.Vector2(0.66, 3.255),
  new THREE.Vector2(0.72, 3.22),
  new THREE.Vector2(0.76, 3.155),
  new THREE.Vector2(0.86, 3.14),
  new THREE.Vector2(0.98, 3.135),
  new THREE.Vector2(1.06, 3.11),
  new THREE.Vector2(1.13, 3.065),
  new THREE.Vector2(1.165, 3.0),
  new THREE.Vector2(1.17, 2.87),
  new THREE.Vector2(1.15, 2.835),
  new THREE.Vector2(1.09, 2.835),
];

/** The brush-script y from the logo, extruded like a cut leather tag. */
function charmGeometry() {
  const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="${Y_PATH}"/></svg>`);
  const shapes = data.paths.flatMap((p) => SVGLoader.createShapes(p));
  const g = new THREE.ExtrudeGeometry(shapes, { depth: 5, bevelEnabled: true, bevelThickness: 1.6, bevelSize: 1.4, bevelSegments: 3, curveSegments: 18 });
  g.rotateX(Math.PI); // SVG y runs down
  g.computeBoundingBox();
  const bb = g.boundingBox!;
  g.translate(-(bb.min.x + bb.max.x) / 2, -bb.max.y, -(bb.min.z + bb.max.z) / 2); // hang from the top edge
  g.scale(0.0058, 0.0058, 0.0058);
  return g;
}

/** Lathe UVs are spaced per profile point; remap V by height so the wrap isn't stretched. */
function bodyGeometry() {
  const g = new THREE.LatheGeometry(BODY_PROFILE, 96, Math.PI, Math.PI * 2);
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
    rim: THREE.TorusGeometry;
    lid: THREE.LatheGeometry;
    spout: THREE.CylinderGeometry;
    hole: THREE.CircleGeometry;
    base: THREE.CircleGeometry;
    charm: THREE.ExtrudeGeometry;
    cord: THREE.CylinderGeometry;
    ring: THREE.TorusGeometry;
    shadow: THREE.CanvasTexture;
    paper: THREE.CanvasTexture;
    leather: THREE.CanvasTexture;
  } = null;
  return () => {
    if (!cache) {
      const paper = new THREE.CanvasTexture(drawPaperBump());
      paper.wrapS = paper.wrapT = THREE.RepeatWrapping;
      paper.repeat.set(3, 2);
      const leather = new THREE.CanvasTexture(drawLeatherBump());
      leather.wrapS = leather.wrapT = THREE.RepeatWrapping;
      leather.repeat.set(0.03, 0.03);
      cache = {
        body: bodyGeometry(),
        rim: new THREE.TorusGeometry(1.08, 0.04, 12, 96),
        lid: new THREE.LatheGeometry(LID_PROFILE, 96),
        spout: new THREE.CylinderGeometry(0.085, 0.095, 0.11, 28),
        hole: new THREE.CircleGeometry(0.058, 24),
        base: new THREE.CircleGeometry(0.71, 48),
        charm: charmGeometry(),
        cord: new THREE.CylinderGeometry(0.006, 0.006, 0.62, 6),
        ring: new THREE.TorusGeometry(0.028, 0.008, 8, 20),
        shadow: new THREE.CanvasTexture(drawShadowTexture()),
        paper,
        leather,
      };
    }
    return cache;
  };
})();

function Cup({ design, angle, radius, active, index }: { design: CupDesign; angle: number; radius: number; active: boolean; index: number }) {
  const g = shared();
  const ref = useRef<THREE.Group>(null);
  const charmRef = useRef<THREE.Group>(null);
  const shadowRef = useRef<THREE.Mesh>(null);
  const tex = useMemo(() => {
    const t = new THREE.CanvasTexture(drawCupTexture(design));
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [design]);
  const mats = useMemo(
    () => ({
      body: new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72, metalness: 0, bumpMap: g.paper, bumpScale: 0.5, envMapIntensity: 0.28 }),
      rim: new THREE.MeshStandardMaterial({ color: design.body, roughness: 0.6, envMapIntensity: 0.5 }),
      inner: new THREE.MeshStandardMaterial({ color: "#e9dcc6", roughness: 0.95, side: THREE.BackSide }),
      lid: new THREE.MeshPhysicalMaterial({ color: design.lid, roughness: 0.34, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.4, envMapIntensity: 0.55 }),
      hole: new THREE.MeshBasicMaterial({ color: "#1b100b" }),
      charm: new THREE.MeshStandardMaterial({ color: design.charm, roughness: 0.82, metalness: 0, bumpMap: g.leather, bumpScale: 1.6, envMapIntensity: 0.35 }),
      metal: new THREE.MeshStandardMaterial({ color: "#d8d2c6", roughness: 0.25, metalness: 0.9, envMapIntensity: 1 }),
      cord: new THREE.MeshStandardMaterial({ color: "#191512", roughness: 0.7 }),
      base: new THREE.MeshStandardMaterial({ color: design.body, roughness: 0.85 }),
    }),
    [tex, design, g.paper, g.leather]
  );
  useEffect(() => () => { tex.dispose(); Object.values(mats).forEach((m) => m.dispose()); }, [tex, mats]);

  useFrame((state, dt) => {
    if (!ref.current) return;
    const target = active ? 1.16 : 0.86;
    const s = THREE.MathUtils.damp(ref.current.scale.x, target, 6, dt);
    ref.current.scale.setScalar(s);
    const lift = active ? Math.sin(state.clock.elapsedTime * 1.3) * 0.05 + 0.1 : 0;
    ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, lift, 5, dt);
    // the shadow tightens and darkens as the cup comes down, spreads and fades as it lifts
    if (shadowRef.current) {
      const y = ref.current.position.y;
      shadowRef.current.scale.setScalar(s * (1 + y * 0.9));
      (shadowRef.current.material as THREE.MeshBasicMaterial).opacity = (active ? 0.95 : 0.7) - y * 1.6;
    }
    if (charmRef.current) {
      const t = state.clock.elapsedTime;
      charmRef.current.rotation.z = Math.sin(t * 1.7 + index) * (active ? 0.09 : 0.04) + Math.sin(t * 3.1 + index * 2) * 0.015;
      charmRef.current.rotation.y = Math.sin(t * 0.9 + index) * 0.25;
    }
  });

  return (
    <group position={[Math.sin(angle) * radius, 0, Math.cos(angle) * radius]} rotation={[0, angle, 0]}>
      <mesh ref={shadowRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}>
        <planeGeometry args={[2.5, 2.5]} />
        <meshBasicMaterial map={g.shadow} transparent depthWrite={false} opacity={0.8} />
      </mesh>
      <group ref={ref} rotation={[0, -0.32, 0]}>
        <mesh geometry={g.body} material={mats.body} />
        <mesh geometry={g.body} material={mats.inner} />
        <mesh geometry={g.rim} material={mats.rim} position={[0, RIM_Y, 0]} rotation={[Math.PI / 2, 0, 0]} />
        <mesh geometry={g.base} material={mats.base} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.09, 0]} />
        <mesh geometry={g.lid} material={mats.lid} />
        <mesh geometry={g.spout} material={mats.lid} position={[0.36, 3.32, 0.2]} />
        <mesh geometry={g.hole} material={mats.hole} position={[0.36, 3.3755, 0.2]} rotation={[-Math.PI / 2, 0, 0]} />
        {/* leather charm on a thin black cord, hanging from the lid's front edge */}
        <group position={[0.74, 3.02, 0.9]} ref={charmRef}>
          <mesh geometry={g.cord} material={mats.cord} position={[0, -0.31, 0]} />
          <mesh geometry={g.ring} material={mats.metal} position={[0, -0.63, 0.02]} />
          <mesh geometry={g.charm} material={mats.charm} position={[0.09, -0.6, 0]} />
        </group>
      </group>
    </group>
  );
}

/** Soft studio reflections without downloading an HDR: a procedural room environment. */
function StudioEnvironment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.06).texture;
    scene.environment = env;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
      room.dispose?.();
    };
  }, [gl, scene]);
  return null;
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
          <StudioEnvironment />
          {/* warm key from the upper left (matches the café photography), cool fill, warm rim */}
          <hemisphereLight args={["#fff4e4", "#6b3a26", 0.3]} />
          <directionalLight position={[-5, 7, 6]} intensity={2.8} color="#ffe6c8" />
          <directionalLight position={[6, 2.5, 4]} intensity={0.35} color="#dfe7ff" />
          <directionalLight position={[3, 4, -6]} intensity={1.3} color="#ffb27a" />
          <Rig designs={designs} index={index} drag={drag} />
        </Canvas>
      )}
    </div>
  );
}
