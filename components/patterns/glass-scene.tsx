"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import type { MotionValue } from "motion/react";

/** One glass shape per page family, so each service has its own object. */
export type GlassShape = "knot" | "torus" | "icosahedron" | "phone" | "sphere" | "octahedron";

/**
 * travel: the object crosses the screen as the section scrolls (home hero).
 * aside: the object stays on the right and turns with scroll (inner pages).
 * center: the object stands centred under a centred headline and turns
 * toward the viewer as you scroll (mobile apps hero).
 */
export type GlassLayout = "travel" | "aside" | "center" | "contained";

export interface GlassSceneProps {
  shape: GlassShape;
  layout: GlassLayout;
  progress: MotionValue<number>;
  reduced: boolean;
  active: boolean;
  onReady: () => void;
}

/*
 * Charte Pièces : les objets 3D sont les trois pièces du symbole (carré,
 * disque, quart de disque), en aplats de couleur de marque. L'accueil les
 * montre dispersées, puis assemblées en logo au fil du défilement ; chaque
 * page de service garde une seule pièce.
 */
const C = { bocage: "#173F31", colza: "#F4C21B", pommier: "#F2B8C6", lin: "#F7F6F2" };
const DEPTH = 0.34;

function quarterGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(1, 0);
  shape.absarc(0, 0, 1, 0, Math.PI / 2, false);
  shape.lineTo(0, 0);
  const g = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 48 });
  g.translate(0, 0, -DEPTH / 2);
  return g;
}

function PieceMaterial({ color }: { color: string }) {
  return <meshPhysicalMaterial color={color} roughness={0.55} metalness={0} clearcoat={0.25} clearcoatRoughness={0.4} envMapIntensity={0.6} />;
}

type PieceKind = "square" | "disc" | "quarter";

function Piece({ kind, color }: { kind: PieceKind; color: string }) {
  const quarter = useMemo(() => (kind === "quarter" ? quarterGeometry() : null), [kind]);
  if (kind === "square") {
    return (
      <RoundedBox args={[1, 1, DEPTH]} radius={0.03} smoothness={3}>
        <PieceMaterial color={color} />
      </RoundedBox>
    );
  }
  if (kind === "disc") {
    return (
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, DEPTH, 96]} />
        <PieceMaterial color={color} />
      </mesh>
    );
  }
  return (
    <mesh geometry={quarter!}>
      <PieceMaterial color={color} />
    </mesh>
  );
}

/* Symbol layout, from the logo SVG (100 × 100, square side 46 → 1 unit). */
const ASSEMBLED: Record<PieceKind, [number, number, number]> = {
  square: [-0.587, 0.587, 0],
  disc: [0.587, 0.587, 0],
  quarter: [-1.087, -1.087, 0],
};
const SCATTERED: Record<PieceKind, { pos: [number, number, number]; rot: [number, number, number]; depth: number }> = {
  square: { pos: [-1.7, 0.95, 0.4], rot: [0.55, 0.7, 0.25], depth: 0.35 },
  disc: { pos: [1.55, 1.25, -0.5], rot: [1.05, -0.35, 0.4], depth: 0.6 },
  quarter: { pos: [0.2, -1.55, 0.6], rot: [-0.45, 0.85, -0.3], depth: 0.25 },
};

/** The home hero: three pieces that follow the pointer and lock into the logo. */
function Assembly({ progress, reduced, light }: { progress: MotionValue<number>; reduced: boolean; light: boolean }) {
  const squareRef = useRef<THREE.Group>(null);
  const discRef = useRef<THREE.Group>(null);
  const quarterRef = useRef<THREE.Group>(null);
  const { pointer, size } = useThree();
  // Phones: the pieces stay in a shallow band above the headline.
  const squash = size.width < 640 ? 0.45 : 1;
  useFrame((state, delta) => {
    // Assembled by the middle of the hero, so the logo is read before it leaves.
    const t = reduced ? 1 : THREE.MathUtils.smoothstep(progress.get(), 0.05, 0.55);
    const time = state.clock.elapsedTime;
    const groups: Record<PieceKind, THREE.Group | null> = { square: squareRef.current, disc: discRef.current, quarter: quarterRef.current };
    (Object.keys(groups) as PieceKind[]).forEach((k, i) => {
      const g = groups[k];
      if (!g) return;
      const sc = SCATTERED[k];
      const float = reduced ? 0 : Math.sin(time * 0.6 + i * 2.1) * 0.08 * (1 - t);
      const px = reduced ? 0 : pointer.x * sc.depth * (1 - t * 0.7);
      const py = reduced ? 0 : pointer.y * sc.depth * (1 - t * 0.7);
      const target = ASSEMBLED[k];
      g.position.x = THREE.MathUtils.damp(g.position.x, THREE.MathUtils.lerp(sc.pos[0], target[0], t) + px, 6, delta);
      g.position.y = THREE.MathUtils.damp(g.position.y, THREE.MathUtils.lerp(sc.pos[1] * squash, target[1], t) + py + float, 6, delta);
      g.position.z = THREE.MathUtils.damp(g.position.z, THREE.MathUtils.lerp(sc.pos[2], target[2], t), 6, delta);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, sc.rot[0] * (1 - t) - py * 0.4, 6, delta);
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, sc.rot[1] * (1 - t) + px * 0.5, 6, delta);
      g.rotation.z = THREE.MathUtils.damp(g.rotation.z, sc.rot[2] * (1 - t), 6, delta);
    });
  });
  return (
    <>
      <group ref={squareRef} position={SCATTERED.square.pos}>
        <Piece kind="square" color={light ? C.bocage : C.lin} />
      </group>
      <group ref={discRef} position={SCATTERED.disc.pos}>
        <Piece kind="disc" color={C.colza} />
      </group>
      <group ref={quarterRef} position={SCATTERED.quarter.pos}>
        <Piece kind="quarter" color={C.pommier} />
      </group>
    </>
  );
}

/** True while the site is in its light theme (class on <html>). */
function useLightTheme() {
  const [light, setLight] = useState(true);
  useEffect(() => {
    const html = document.documentElement;
    const update = () => setLight(!html.classList.contains("dark"));
    update();
    const mo = new MutationObserver(update);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  return light;
}

function GlassObject({ shape, layout, progress, reduced }: Omit<GlassSceneProps, "active" | "onReady">) {
  const ref = useRef<THREE.Group>(null);
  const { viewport, pointer, size } = useThree();
  // Layout switch in CSS pixels: viewport units depend on the aspect ratio.
  const wide = size.width >= 1024;

  const start: [number, number, number] =
    layout === "travel"
      ? [wide ? viewport.width * 0.2 : 0, wide ? 0 : viewport.height * 0.25, 0]
      : layout === "center"
        ? [0, -1.35, 0]
        : layout === "contained"
          ? [0, 0, 0]
          : [wide ? viewport.width * 0.24 : 0, wide ? 0 : 1, 0];

  // Damped toward its target every frame, so a fast flick never snaps it.
  useFrame((state, delta) => {
    const obj = ref.current;
    if (!obj) return;
    const p = progress.get();
    const idle = reduced ? 0 : state.clock.elapsedTime * 0.12;
    const px = reduced ? 0 : pointer.x;
    const py = reduced ? 0 : pointer.y;

    let x: number, y: number, scale: number;
    if (layout === "travel") {
      x = wide ? THREE.MathUtils.lerp(viewport.width * 0.2, -viewport.width * 0.2, p) : 0;
      // Phones: small pieces in the free space above the headline.
      y = wide ? 0 : THREE.MathUtils.lerp(viewport.height * 0.25, viewport.height * 0.2, p);
      scale = (wide ? 0.82 : 0.36) * THREE.MathUtils.lerp(1, 0.85, p);
    } else if (layout === "contained") {
      // The canvas is the hero's own column: the pieces stay inside it,
      // sized to fit, so they never reach the headline.
      x = 0;
      y = -p * 0.25;
      scale = Math.min(viewport.width / 5, viewport.height / 4.6);
    } else if (layout === "center") {
      x = 0;
      y = -1.35 + p * 1.1;
      scale = (wide ? 0.78 : 0.6) * THREE.MathUtils.lerp(1, 1.1, p);
    } else {
      x = wide ? viewport.width * 0.24 : 0;
      y = (wide ? 0 : 1) + p * 0.8;
      scale = (wide ? 0.78 : 0.5) * THREE.MathUtils.lerp(1, 0.9, p);
    }

    obj.position.x = THREE.MathUtils.damp(obj.position.x, x, 5, delta);
    obj.position.y = THREE.MathUtils.damp(obj.position.y, y, 5, delta);
    // A flat face reflects almost nothing head-on: the centred phone is
    // shown three-quarters, then turns to face you as you scroll.
    const spinY = layout === "center" ? 0.6 + idle * 0.5 - p * 0.6 + px * 0.2 : idle + p * Math.PI * 1.25 + px * 0.25;
    const tiltX = layout === "center" ? 0.18 - p * 0.18 - py * 0.1 : 0.35 + p * 0.9 - py * 0.2;
    // The home pieces turn only a little: they must land as a readable logo.
    const assembly = shape === "knot";
    obj.rotation.y = THREE.MathUtils.damp(obj.rotation.y, assembly ? px * 0.12 : spinY, 5, delta);
    obj.rotation.x = THREE.MathUtils.damp(obj.rotation.x, assembly ? -py * 0.08 : tiltX, 5, delta);
    obj.scale.setScalar(THREE.MathUtils.damp(obj.scale.x, scale, 5, delta));
  });

  const light = useLightTheme();
  const square = light ? C.bocage : C.lin;

  return (
    <group ref={ref} position={start}>
      {shape === "knot" ? (
        <Assembly progress={progress} reduced={reduced} light={light} />
      ) : shape === "phone" ? (
        <RoundedBox args={[1.25, 2.4, 0.22]} radius={0.16} smoothness={6}>
          <PieceMaterial color={square} />
        </RoundedBox>
      ) : shape === "torus" || shape === "sphere" ? (
        <group scale={2.2}>
          <Piece kind="disc" color={C.colza} />
        </group>
      ) : shape === "octahedron" ? (
        <group scale={2.1} position={[-0.9, -0.9, 0]}>
          <Piece kind="quarter" color={C.pommier} />
        </group>
      ) : (
        <group scale={1.9}>
          <Piece kind="square" color={square} />
        </group>
      )}
    </group>
  );
}

export default function GlassScene({ active, onReady, ...object }: GlassSceneProps) {
  return (
    <Canvas
      // Stop rendering entirely once the section is off screen.
      frameloop={active ? "always" : "never"}
      // Brand colours must read as the flat swatches of the charte.
      flat
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={onReady}
      // Listen on the page, not the canvas: the canvas can then let clicks
      // through to the text in front of it and still follow the pointer.
      eventSource={document.body}
      eventPrefix="client"
    >
      <ambientLight intensity={1.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} />
      <GlassObject {...object} />
      {/* Studio light built from shapes: no HDR file to download. */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[-4, 3, 3]} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#F7F6F2" position={[4, -1, 2]} scale={[4, 4, 1]} />
        <Lightformer form="ring" intensity={1.5} color="#ffffff" position={[0, 3, -6]} scale={3} />
      </Environment>
    </Canvas>
  );
}
