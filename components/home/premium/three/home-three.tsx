"use client";

import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, PerspectiveCamera, RoundedBox, View, useTexture } from "@react-three/drei";

import { Assembly, C, Piece } from "@/components/patterns/glass-scene";
import { markThreeReady, threeBus } from "./bus";

/*
 * The home page's 3D, in one WebGL canvas fixed over the page. Each scene is
 * a drei <View> that draws only inside the rectangle of its DOM slot
 * ([data-three]), so the scenes never cover text: the slots are laid out
 * beside it. Same three pieces from the hero to the final call to action.
 */

const ENCRE = "#111412";
const damp = THREE.MathUtils.damp;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Studio light built from shapes (no HDR file), one per scene. */
function Studio({ intensity = 1 }: { intensity?: number }) {
  return (
    <>
      <ambientLight intensity={1.5 * intensity} />
      <directionalLight position={[3, 4, 5]} intensity={1.1 * intensity} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[-4, 3, 3]} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#F7F6F2" position={[4, -1, 2]} scale={[4, 4, 1]} />
        <Lightformer form="ring" intensity={1.5} color="#ffffff" position={[0, 3, -6]} scale={3} />
      </Environment>
    </>
  );
}

/**
 * World units visible in this view at z = 0, from the view's own rectangle
 * and its camera (drei's `viewport` is the whole canvas's, not the view's).
 */
function useViewUnits(fov: number, z: number) {
  const size = useThree((st) => st.size);
  const height = 2 * z * Math.tan(THREE.MathUtils.degToRad(fov) / 2);
  return { width: height * (size.width / Math.max(1, size.height)), height };
}

/** Calls `onFirst` after the scene's first frame (to fade out the 2D stand-in). */
function useFirstFrame(onFirst: () => void) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    requestAnimationFrame(onFirst);
  });
}

type DragState = { down: boolean; x: number; y: number; yaw: number; pitch: number; vYaw: number };
const dragInit = (): DragState => ({ down: false, x: 0, y: 0, yaw: 0, pitch: 0, vYaw: 0 });

/** Inertia after a release, then back to the readable logo (a whole turn). */
function settle(d: DragState, delta: number) {
  if (d.down) return;
  d.yaw += d.vYaw;
  d.vYaw *= 0.92;
  d.yaw = damp(d.yaw, Math.round(d.yaw / (Math.PI * 2)) * Math.PI * 2, 2.2, delta);
  d.pitch = damp(d.pitch, 0, 2.2, delta);
}

/** Rotation from dragging the slot (state held in the caller's ref). */
function useDrag(el: HTMLElement, reduced: boolean, s: RefObject<DragState>) {
  useEffect(() => {
    if (reduced) return;
    const st = s.current;
    const onDown = (e: PointerEvent) => {
      st.down = true;
      st.x = e.clientX;
      st.y = e.clientY;
      el.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!st.down) return;
      const dx = e.clientX - st.x;
      const dy = e.clientY - st.y;
      st.x = e.clientX;
      st.y = e.clientY;
      st.vYaw = dx * 0.012;
      st.yaw += st.vYaw;
      st.pitch = THREE.MathUtils.clamp(st.pitch + dy * 0.008, -0.6, 0.6);
    };
    const onUp = () => (st.down = false);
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
  }, [el, reduced, s]);
}

/* ------------------------------------------------------------------ */
/* Hero: the three pieces, large, that you can grab and spin; they lock */
/* into the logo as the hero scrolls away.                              */
/* ------------------------------------------------------------------ */
function HeroScene({ el, reduced, small }: { el: HTMLElement; reduced: boolean; small: boolean }) {
  const group = useRef<THREE.Group>(null);
  const section = useMemo(() => (el.closest("section") as HTMLElement) ?? el, [el]);
  const progress = useMemo(
    () => ({ get: () => { const r = section.getBoundingClientRect(); return clamp01(-r.top / Math.max(1, r.height * 0.8)); } }),
    [section],
  );
  const drag = useRef(dragInit());
  useDrag(el, reduced, drag);
  const viewport = useViewUnits(35, 6);
  const scale = Math.min(viewport.width / 4.4, viewport.height / 4.3);

  useFirstFrame(() => markThreeReady(el));
  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    settle(drag.current, delta);
    g.rotation.y = drag.current.yaw;
    g.rotation.x = drag.current.pitch;
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={35} />
      <Studio />
      <group ref={group} scale={scale}>
        <Assembly progress={progress} reduced={reduced} light />
      </group>
      {!small && (
        <ContactShadows position={[0, -viewport.height * 0.44, 0]} scale={viewport.width * 1.2} blur={2.6} opacity={0.22} far={4} resolution={256} color={C.bocage} />
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Final call to action: the pieces come back, scattered, and lock into */
/* the logo as the section reaches the middle of the screen.            */
/* ------------------------------------------------------------------ */
function CtaScene({ el, reduced }: { el: HTMLElement; reduced: boolean }) {
  const progress = useMemo(
    () => ({ get: () => { const r = el.getBoundingClientRect(); const vh = window.innerHeight; return clamp01((vh - r.top) / (vh * 0.9)); } }),
    [el],
  );
  const drag = useRef(dragInit());
  useDrag(el, reduced, drag);
  const group = useRef<THREE.Group>(null);
  const viewport = useViewUnits(35, 6);
  const scale = Math.min(viewport.width / 3.5, viewport.height / 3.7);
  useFirstFrame(() => markThreeReady(el));
  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    settle(drag.current, delta);
    g.rotation.y = drag.current.yaw;
    g.rotation.x = drag.current.pitch;
  });
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={35} />
      <Studio intensity={1.1} />
      <group ref={group} scale={scale}>
        {/* light={false}: the square is Ivoire on the Bocage band. */}
        <Assembly progress={progress} reduced={reduced} light={false} />
      </group>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Services: the pieces rearrange (and turn once) for each service line. */
/* ------------------------------------------------------------------ */
type Spot = { l: number; t: number; s: number };
/** Same compositions as the flat fallback: % of the 4:3 frame (left, top, size as % of width). */
const SERVICE_SPOTS: [Spot, Spot, Spot][] = [
  [{ l: 14, t: 18, s: 30 }, { l: 52, t: 14, s: 30 }, { l: 30, t: 58, s: 24 }],
  [{ l: 56, t: 14, s: 28 }, { l: 14, t: 20, s: 26 }, { l: 40, t: 56, s: 26 }],
  [{ l: 16, t: 52, s: 22 }, { l: 40, t: 14, s: 34 }, { l: 64, t: 60, s: 22 }],
  [{ l: 62, t: 18, s: 24 }, { l: 18, t: 60, s: 24 }, { l: 26, t: 14, s: 32 }],
  [{ l: 22, t: 16, s: 28 }, { l: 54, t: 16, s: 28 }, { l: 22, t: 57, s: 26 }],
];
const SERVICE_PIECES: { kind: "square" | "disc" | "quarter"; color: string }[] = [
  { kind: "square", color: C.lin },
  { kind: "disc", color: C.colza },
  { kind: "quarter", color: C.pommier },
];

function ServicesScene({ el, reduced }: { el: HTMLElement; reduced: boolean }) {
  const refs = [useRef<THREE.Group>(null), useRef<THREE.Group>(null), useRef<THREE.Group>(null)];
  const spin = useRef({ last: -1, turns: 0 });
  const { pointer } = useThree();
  const viewport = useViewUnits(30, 8);
  useFirstFrame(() => markThreeReady(el));
  useFrame((state, delta) => {
    const i = threeBus.service % SERVICE_SPOTS.length;
    if (i !== spin.current.last) {
      if (spin.current.last !== -1) spin.current.turns += 1;
      spin.current.last = i;
    }
    const vw = viewport.width;
    const vh = viewport.height;
    SERVICE_SPOTS[i].forEach((sp, k) => {
      const g = refs[k].current;
      if (!g) return;
      const size = (sp.s / 100) * vw;
      // Pieces are 1 unit wide; the quarter's origin is its corner.
      const cx = ((sp.l + sp.s / 2) / 100) * vw - vw / 2;
      const cy = vh / 2 - ((sp.t / 100) * vh + size / 2);
      const float = reduced ? 0 : Math.sin(state.clock.elapsedTime * 0.8 + k * 2) * 0.03 * vh;
      g.position.x = damp(g.position.x, cx, 6, delta);
      g.position.y = damp(g.position.y, cy + float, 6, delta);
      g.scale.setScalar(damp(g.scale.x, size, 6, delta));
      // A standing three-quarter tilt shows the pieces' thickness; one full
      // turn on each change of service, staggered piece by piece.
      const target = -0.45 + spin.current.turns * Math.PI * 2 + (reduced ? 0 : pointer.x * 0.3);
      g.rotation.y = damp(g.rotation.y, target, 4 - k * 0.6, delta);
      g.rotation.x = damp(g.rotation.x, 0.32 + (reduced ? 0 : -pointer.y * 0.2), 4, delta);
    });
  });
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={30} />
      <Studio />
      {SERVICE_PIECES.map((p, k) => (
        <group key={p.kind} ref={refs[k]} scale={0.01}>
          <group position={p.kind === "quarter" ? [-0.5, -0.5, 0] : [0, 0, 0]}>
            <Piece kind={p.kind} color={p.color} />
          </group>
        </group>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Case studies: a screen and a phone with the real captures, turning as */
/* the case crosses the screen and leaning toward the mouse on hover.    */
/* ------------------------------------------------------------------ */
function Devices({ slug, el, reduced }: { slug: string; el: HTMLElement; reduced: boolean }) {
  const [desk, mob] = useTexture([`/projects/${slug}-desktop.webp`, `/projects/${slug}-mobile.webp`]);
  useMemo(() => {
    for (const t of [desk, mob]) {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
    }
  }, [desk, mob]);
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const viewport = useViewUnits(30, 7);
  // Bounds of the pair: screen 3.3 × 2.15 plus the phone in front, to the right.
  const fit = Math.min((viewport.width * 0.84) / 3.75, (viewport.height * 0.86) / 2.45);
  useFirstFrame(() => markThreeReady(el));
  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = clamp01((vh - r.top) / (vh + r.height));
    const hover = threeBus.hover[slug] && !reduced;
    const yaw = reduced ? -0.12 : THREE.MathUtils.lerp(-0.42, 0.18, p) + (hover ? pointer.x * 0.12 : 0);
    const pitch = reduced ? 0.04 : 0.07 + (hover ? -pointer.y * 0.06 : 0);
    g.rotation.y = damp(g.rotation.y, yaw, 4, delta);
    g.rotation.x = damp(g.rotation.x, pitch, 4, delta);
    g.scale.setScalar(damp(g.scale.x, fit * (hover ? 1.04 : 1), 5, delta));
    g.position.y = reduced ? 0 : Math.sin(state.clock.elapsedTime * 0.6) * 0.03;
  });
  return (
    <group ref={group} scale={fit}>
      <group position={[-0.2, 0.08, 0]}>
        {/* Screen: dark body, the capture on its face (unlit, true colours). */}
        <RoundedBox args={[3.3, 2.15, 0.09]} radius={0.04} smoothness={4}>
          <meshPhysicalMaterial color={ENCRE} roughness={0.35} metalness={0.2} clearcoat={0.6} />
        </RoundedBox>
        <mesh position={[0, 0, 0.047]}>
          <planeGeometry args={[3.2, 2.0]} />
          <meshBasicMaterial map={desk} toneMapped={false} />
        </mesh>
      </group>
      <group position={[1.42, -0.42, 0.55]} rotation={[0, -0.18, 0]}>
        <RoundedBox args={[0.96, 2.02, 0.1]} radius={0.12} smoothness={6}>
          <meshPhysicalMaterial color={ENCRE} roughness={0.3} metalness={0.25} clearcoat={0.8} />
        </RoundedBox>
        <mesh position={[0, 0, 0.052]}>
          <planeGeometry args={[0.86, 1.86]} />
          <meshBasicMaterial map={mob} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function CaseScene({ el, slug, reduced }: { el: HTMLElement; slug: string; reduced: boolean }) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 7]} fov={30} />
      <Studio />
      <Suspense fallback={null}>
        <Devices slug={slug} el={el} reduced={reduced} />
      </Suspense>
    </>
  );
}

/* ------------------------------------------------------------------ */

type Slot = { el: HTMLElement; ref: RefObject<HTMLElement> };
type Slots = {
  hero: Slot | null;
  cta: Slot | null;
  services: Slot | null;
  cases: (Slot & { slug: string })[];
};

/** A slot and a stable ref to it (drei tracks the element's rectangle). */
const slot = (el: HTMLElement | null): Slot | null => (el ? { el, ref: { current: el } } : null);

export default function HomeThree() {
  // Client-only module (loaded after the page is on screen): the DOM slots
  // already exist, so they are read once, at first render.
  const [env] = useState(() => ({
    small: window.innerWidth < 1024,
    reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  }));
  const [slots] = useState<Slots>(() => {
    const q = (s: string) => document.querySelector<HTMLElement>(`[data-three="${s}"]`);
    const small = env.small;
    return {
      hero: slot(q("hero")),
      cta: slot(q("cta")),
      // Phones and tablets keep the flat versions of the heavier scenes.
      services: small ? null : slot(q("services")),
      cases: small
        ? []
        : Array.from(document.querySelectorAll<HTMLElement>('[data-three="case"]')).map((el) => ({ ...slot(el)!, slug: el.dataset.slug ?? "" })),
    };
  });
  const { small, reduced } = env;

  return (
    <Canvas
      className="kp-three"
      flat
      dpr={[1, small ? 1.25 : 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      eventSource={document.body}
      eventPrefix="client"
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 30 }}
    >
      {slots.hero && (
        <View track={slots.hero.ref} index={1}>
          <HeroScene el={slots.hero.el} reduced={reduced} small={small} />
        </View>
      )}
      {slots.cases.map((c, i) => (
        <View key={c.slug} track={c.ref} index={2 + i}>
          <CaseScene el={c.el} slug={c.slug} reduced={reduced} />
        </View>
      ))}
      {slots.services && (
        <View track={slots.services.ref} index={10}>
          <ServicesScene el={slots.services.el} reduced={reduced} />
        </View>
      )}
      {slots.cta && (
        <View track={slots.cta.ref} index={11}>
          <CtaScene el={slots.cta.el} reduced={reduced} />
        </View>
      )}
    </Canvas>
  );
}
