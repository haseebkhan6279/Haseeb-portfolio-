"use client";

import { PerformanceMonitor, useTexture } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { Color, DoubleSide, type Mesh, NoColorSpace, PlaneGeometry, type PerspectiveCamera, ShaderMaterial, type Texture, Vector3 } from "three";

/** Textures live in public/images/ring (768×480). Ten per row, no repeats. */
const SCREENS = [
  "getyourstorelive", "tekvers-tms", "gt-estate", "vellay", "voxdesk", "hajar", "tekvers-erp", "reworrked",
  "zallo", "ostello", "aureon-lims", "splendid", "veltrix", "mugs-and-bottles", "hostelos", "s-oil",
  "field-sales", "colorwings", "buildos", "exalted",
];
const PER_ROW = 10;
const RADIUS = 4.4;
const STEP = (Math.PI * 2) / PER_ROW;
const WIDTH = STEP * RADIUS * 0.93;
const HEIGHT = WIDTH * 0.625;

const LIGHT = new Color("#e7eaee");
const INK = new Color("#0d1020");

const vertexShader = /* glsl */ `
  uniform float uAngle;
  uniform float uRadius;
  uniform float uLean;
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vUv = uv;
    // Wrap the flat screen around the ring.
    float a = uAngle + position.x / uRadius;
    vec3 p = vec3(sin(a) * uRadius, position.y + uLean * position.x, cos(a) * uRadius);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uFog;
  uniform float uFogNear;
  uniform float uFogFar;
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    // Rounded corners, cut in the shader.
    vec2 q = abs(vUv - 0.5) * vec2(1.6, 1.0) - (vec2(0.8, 0.5) - 0.035);
    float d = length(max(q, 0.0)) - 0.035;
    float alpha = 1.0 - smoothstep(-fwidth(d), 0.0, d);
    if (alpha < 0.02) discard;
    // Seen from inside the ring the texture would be mirrored, so flip it back.
    vec2 uv = gl_FrontFacing ? vUv : vec2(1.0 - vUv.x, vUv.y);
    vec3 c = texture2D(uMap, uv).rgb;
    float fog = smoothstep(uFogNear, uFogFar, vDepth) * 0.82;
    gl_FragColor = vec4(mix(c, uFog, fog), alpha);
  }
`;

const probe = new Vector3();

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

type Panel = { material: ShaderMaterial; row: 0 | 1; slot: number };

function Ring({ progress, copyEnd, onReady }: { progress: React.RefObject<number>; copyEnd: React.RefObject<number>; onReady: () => void }) {
  const textures = useTexture(SCREENS.map((s) => `/images/ring/${s}.webp`)) as Texture[];
  const gl = useThree((s) => s.gl);
  const meshes = useRef<(Mesh | null)[]>([]);
  const state = useRef({ p: 0, spin: 0, intro: 0, vel: 0, px: 0, py: 0 });

  const geometry = useMemo(() => new PlaneGeometry(WIDTH, HEIGHT, 20, 1), []);
  const panels = useMemo<Panel[]>(
    () =>
      Array.from({ length: PER_ROW * 2 }, (_, i) => {
        const map = textures[i % textures.length];
        return {
          row: i < PER_ROW ? 0 : 1,
          slot: i % PER_ROW,
          material: new ShaderMaterial({
            vertexShader,
            fragmentShader,
            transparent: true,
            side: DoubleSide,
            uniforms: {
              uMap: { value: map },
              uAngle: { value: 0 },
              uRadius: { value: RADIUS },
              uLean: { value: 0 },
              uFog: { value: LIGHT.clone() },
              uFogNear: { value: 8 },
              uFogFar: { value: 17 },
            },
          }),
        } as Panel;
      }),
    [textures],
  );

  useEffect(() => {
    // Upload every texture before the intro so no frame stalls mid-animation.
    textures.forEach((t) => {
      t.colorSpace = NoColorSpace;
      t.anisotropy = 4;
      t.needsUpdate = true;
      gl.initTexture(t);
    });
    onReady();
    return () => panels.forEach((p) => p.material.dispose());
  }, [textures, panels, gl, onReady]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(({ camera, pointer, size }, rawDelta) => {
    const s = state.current;
    const dt = Math.min(rawDelta, 1 / 20);
    const prev = s.p;
    s.p += (progress.current - s.p) * Math.min(1, dt * 9);
    s.vel += ((s.p - prev) / dt - s.vel) * Math.min(1, dt * 6);
    s.intro = Math.min(1, s.intro + dt / 1.9);
    s.px += (pointer.x - s.px) * Math.min(1, dt * 3);
    s.py += (pointer.y - s.py) * Math.min(1, dt * 3);
    s.spin += dt * 0.05;

    const open = 1 - Math.pow(1 - s.intro, 4);
    const enter = smooth(0.08, 0.72, s.p);
    // The rows part to let the camera through, then stay apart so the text has clear space.
    const gap = 0.05 + smooth(0.12, 0.42, s.p) * 0.75 + smooth(0.45, 0.72, s.p) * 0.2;
    const turn = s.spin + s.p * 1.9 + (1 - open) * -1.6;
    const night = smooth(0.26, 0.56, s.p);
    const lean = Math.max(-0.12, Math.min(0.12, s.vel * 0.09));

    panels.forEach((panel, i) => {
      const u = panel.material.uniforms;
      const dir = panel.row === 0 ? 1 : -1;
      u.uAngle.value = panel.slot * STEP * open + dir * turn + panel.row * STEP * 0.5;
      u.uLean.value = lean * dir;
      (u.uFog.value as Color).copy(LIGHT).lerp(INK, night);
      u.uFogNear.value = mix(7.5, 5, enter);
      u.uFogFar.value = mix(17, 13, enter);
      const mesh = meshes.current[i];
      if (mesh) mesh.position.y = (panel.row === 0 ? -1 : 1) * (HEIGHT / 2 + gap) * open;
    });

    const cam = camera as PerspectiveCamera;
    const portrait = size.width < size.height;
    cam.position.set(
      s.px * mix(0.5, 0.15, enter),
      mix(portrait ? 1.4 : 1.9, 0, enter) + s.py * 0.15 * (1 - enter),
      mix(portrait ? 14 : 11.4, 0.4, enter),
    );
    // Aim above the ring at first, which seats it in the lower half under the headline.
    cam.lookAt(s.px * 0.3 * enter, mix(portrait ? 2.1 : 1.95, 0, enter), mix(0, -4, enter));
    cam.fov = mix(36, portrait ? 78 : 62, enter);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    // Whatever the screen size, slide the picture down until the ring starts below the hero copy.
    const rim = HEIGHT + 0.12;
    const top = Math.max(probe.set(0, rim, RADIUS).project(cam).y, probe.set(0, rim, -RADIUS).project(cam).y);
    const shift = Math.min(0, 1 - 2 * copyEnd.current - top) * (1 - enter);
    cam.projectionMatrix.elements[9] -= shift;
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  });

  return (
    <>
      {panels.map((p, i) => (
        <mesh
          key={i}
          ref={(m) => {
            meshes.current[i] = m;
          }}
          geometry={geometry}
          material={p.material}
          frustumCulled={false}
        />
      ))}
    </>
  );
}

/** Two counter-rotating rows of real project screens. Scroll flies the camera inside. */
export default function ProjectRing({
  progress,
  copyEnd,
  active,
  onReady,
}: {
  progress: React.RefObject<number>;
  /** Where the hero copy ends, as a fraction of the stage height. */
  copyEnd: React.RefObject<number>;
  /** False once the hero is off screen, which stops rendering completely. */
  active: boolean;
  onReady: () => void;
}) {
  const [dpr, setDpr] = useState(1.5);
  return (
    <Canvas
      flat
      dpr={[1, dpr]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 1.9, 11.4], fov: 36, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, stencil: false, powerPreference: "high-performance" }}
    >
      {/* Drops resolution before it ever drops frames on weaker GPUs. */}
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <Ring progress={progress} copyEnd={copyEnd} onReady={onReady} />
    </Canvas>
  );
}
