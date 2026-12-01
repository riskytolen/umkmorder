"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { MapFallback } from "./map-fallback";

const PICKUP: [number, number] = [-3.45, -2.5];
const STORAGE: [number, number] = [0, 0.05];
const DROPOFF: [number, number] = [3.45, 2.5];

const LABELS = [
  { text: "UMKM Frozen", position: PICKUP },
  { text: "Cold storage", position: STORAGE },
  { text: "Pelanggan", position: DROPOFF },
] as const;

const ROUTE_POINTS: Array<[number, number]> = [
  [-3.45, -2.5],
  [-3.2, -2.55],
  [-2.8, -2.6],
  [-1.4, -2.62],
  [-0.45, -2.62],
  [0, -2.2],
  [0, -0.8],
  [0, 0.05],
  [0.6, 0.1],
  [1.8, 0.05],
  [2.55, 0.22],
  [2.65, 0.9],
  [2.65, 1.8],
  [2.65, 2.35],
  [2.9, 2.48],
  [3.2, 2.5],
  [3.45, 2.5],
];

const BLOCKS = [-3.45, -1.3, 1.3, 3.45];

const COLORS = {
  islandSide: "#c4d9ed",
  surface: "#ffffff",
  road: "#c4d1df",
  lane: "#eef5fc",
  walk: "#e8f0f7",
  office: "#e9f2fa",
  officeRoof: "#a8c4de",
  shop: "#ffffff",
  shopRoof: "#0862e5",
  glass: "#5ba6dd",
  dark: "#203c58",
  park: "#d9e9e7",
  tree: "#79c0ad",
  treeDark: "#51ad9a",
  trunk: "#9aafac",
  route: "#1672f5",
  routeGlow: "#8bbdff",
};

type StructureKind = "office" | "shop" | "home";

const STRUCTURES: Array<{
  pos: [number, number];
  size: [number, number, number];
  kind: StructureKind;
}> = [
  { pos: [-3.45, -3.45], size: [1.0, 0.54, 0.86], kind: "office" },
  { pos: [-1.3, -3.45], size: [1.32, 0.86, 1.0], kind: "office" },
  { pos: [1.3, -3.45], size: [1.24, 1.04, 0.96], kind: "office" },
  { pos: [3.45, -3.45], size: [0.78, 0.55, 0.72], kind: "home" },
  { pos: [-3.45, -1.3], size: [0.78, 0.52, 0.72], kind: "home" },
  { pos: [1.15, -1.2], size: [1.38, 0.66, 1.04], kind: "shop" },
  { pos: [-1.3, 1.3], size: [1.34, 0.9, 1.02], kind: "office" },
  { pos: [1.3, 1.3], size: [1.16, 0.52, 0.9], kind: "shop" },
  { pos: [-3.45, 1.3], size: [0.78, 0.5, 0.72], kind: "home" },
  { pos: [-1.3, 3.45], size: [0.82, 0.56, 0.74], kind: "home" },
  { pos: [1.3, 3.45], size: [0.78, 0.5, 0.72], kind: "home" },
  { pos: [3.45, 3.45], size: [0.94, 0.52, 0.82], kind: "office" },
];

const TREES: Array<[number, number, number]> = [
  [-3.75, 2.6, 0.85],
  [-3.2, 3.95, 1],
  [-2.7, 3.3, 0.7],
  [3.0, -2.4, 0.8],
  [-2.5, -0.1, 0.68],
  [2.2, -2.9, 0.62],
  [2.9, 0.9, 0.66],
  [-0.5, 2.6, 0.72],
  [2.0, 2.7, 0.6],
  [-2.9, -2.0, 0.62],
];

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function CameraFit({
  cameraRef,
}: {
  cameraRef: React.RefObject<THREE.OrthographicCamera | null>;
}) {
  const size = useThree((state) => state.size);
  const applied = useRef("");

  useFrame(() => {
    const camera = cameraRef.current;
    if (!camera || size.width === 0 || size.height === 0) return;
    const aspect = size.width / size.height;
    const view = Math.max(5.6, 6.2 / aspect);
    const key = `${aspect.toFixed(3)}`;
    if (applied.current === key) return;

    applied.current = key;
    camera.position.set(9.5, 13.5, 13);
    camera.left = -view * aspect;
    camera.right = view * aspect;
    camera.top = view;
    camera.bottom = -view;
    camera.lookAt(0, 0.5, 0);
    camera.updateProjectionMatrix();
  });

  return null;
}

function LabelProjector({
  cameraRef,
  labelRefs,
}: {
  cameraRef: React.RefObject<THREE.OrthographicCamera | null>;
  labelRefs: React.RefObject<Array<HTMLSpanElement | null>>;
}) {
  const size = useThree((state) => state.size);
  const vector = useRef(new THREE.Vector3());

  useFrame(() => {
    const camera = cameraRef.current;
    if (!camera) return;

    LABELS.forEach((label, index) => {
      const element = labelRefs.current[index];
      if (!element) return;
      vector.current
        .set(label.position[0], 1.55, label.position[1])
        .project(camera);
      const x = (vector.current.x * 0.5 + 0.5) * size.width;
      const y = (-vector.current.y * 0.5 + 0.5) * size.height;
      const clampedX = THREE.MathUtils.clamp(x, 27, size.width - 27);
      element.style.transform = `translate3d(${clampedX}px, ${y}px, 0) translate(-50%, -115%)`;
    });
  });

  return null;
}

function Tree({ position, scale }: { position: [number, number]; scale: number }) {
  return (
    <group position={[position[0], 0.275, position[1]]} scale={scale}>
      <mesh position={[0, 0.13, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.06, 0.26, 8]} />
        <meshStandardMaterial color={COLORS.trunk} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.38, 0]} castShadow>
        <icosahedronGeometry args={[0.24, 1]} />
        <meshStandardMaterial color={COLORS.tree} roughness={0.85} flatShading />
      </mesh>
      <mesh position={[0.12, 0.3, 0.04]} castShadow>
        <icosahedronGeometry args={[0.16, 1]} />
        <meshStandardMaterial color={COLORS.treeDark} roughness={0.85} flatShading />
      </mesh>
    </group>
  );
}

function Roof({
  position,
  size,
  color,
}: {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
}) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.72} />
    </mesh>
  );
}

function Office({
  position,
  size,
  roof,
}: {
  position: [number, number];
  size: [number, number, number];
  roof: string;
}) {
  const [width, height, depth] = size;
  const rows = height > 0.95 ? 3 : 2;
  const columns = 3;

  return (
    <group position={[position[0], 0.27, position[1]]}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={COLORS.office} roughness={0.72} />
      </mesh>
      <Roof
        position={[0, height + 0.05, 0]}
        size={[width + 0.07, 0.1, depth + 0.07]}
        color={roof}
      />
      {Array.from({ length: rows }).flatMap((_, row) =>
        Array.from({ length: columns }).map((__, column) => {
          const y = height * (0.24 + row * (0.6 / Math.max(rows - 1, 1)));
          const x = (column - (columns - 1) / 2) * (width * 0.26);
          return (
            <group key={`${row}-${column}`}>
              <mesh position={[x, y, depth / 2 + 0.006]}>
                <planeGeometry args={[width * 0.14, height * 0.12]} />
                <meshBasicMaterial color={COLORS.glass} />
              </mesh>
              <mesh
                position={[width / 2 + 0.006, y, -x]}
                rotation={[0, Math.PI / 2, 0]}
              >
                <planeGeometry args={[width * 0.14, height * 0.12]} />
                <meshBasicMaterial color={COLORS.glass} />
              </mesh>
            </group>
          );
        }),
      )}
      <mesh position={[width * 0.28, height + 0.13, -depth * 0.22]} castShadow>
        <boxGeometry args={[width * 0.22, 0.1, depth * 0.24]} />
        <meshStandardMaterial color="#f4f9fd" roughness={0.7} />
      </mesh>
    </group>
  );
}

function Shop({
  position,
  size,
}: {
  position: [number, number];
  size: [number, number, number];
}) {
  const [width, height, depth] = size;

  return (
    <group position={[position[0], 0.27, position[1]]}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={COLORS.shop} roughness={0.68} />
      </mesh>
      <Roof
        position={[0, height + 0.06, 0]}
        size={[width + 0.08, 0.12, depth + 0.08]}
        color={COLORS.shopRoof}
      />
      <mesh position={[0, height * 0.42, depth / 2 + 0.006]}>
        <planeGeometry args={[width * 0.72, height * 0.34]} />
        <meshBasicMaterial color={COLORS.glass} />
      </mesh>
      {[-2, -1, 1, 2].map((strip) => (
        <mesh
          key={strip}
          position={[strip * width * 0.11, height * 0.68, depth / 2 + 0.05]}
          castShadow
        >
          <boxGeometry args={[width * 0.11, 0.06, 0.12]} />
          <meshStandardMaterial
            color={strip % 2 === 0 ? COLORS.shopRoof : "#ffffff"}
            roughness={0.6}
          />
        </mesh>
      ))}
      <mesh position={[width * 0.24, height * 0.24, depth / 2 + 0.01]}>
        <planeGeometry args={[width * 0.16, height * 0.34]} />
        <meshBasicMaterial color={COLORS.dark} />
      </mesh>
    </group>
  );
}

function Home({ position, size }: { position: [number, number]; size: [number, number, number] }) {
  const [width, height, depth] = size;
  const roofHeight = height * 0.62;

  return (
    <group position={[position[0], 0.27, position[1]]}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color="#ffffff" roughness={0.72} />
      </mesh>
      <mesh
        position={[0, height + roofHeight / 2, 0]}
        rotation={[0, Math.PI / 4, 0]}
        castShadow
      >
        <coneGeometry args={[width * 0.78, roofHeight, 4]} />
        <meshStandardMaterial color={COLORS.officeRoof} roughness={0.7} flatShading />
      </mesh>
      <mesh position={[0, height * 0.3, depth / 2 + 0.006]}>
        <planeGeometry args={[width * 0.2, height * 0.5]} />
        <meshBasicMaterial color={COLORS.dark} />
      </mesh>
      <mesh position={[-width * 0.26, height * 0.52, depth / 2 + 0.006]}>
        <planeGeometry args={[width * 0.2, height * 0.26]} />
        <meshBasicMaterial color={COLORS.glass} />
      </mesh>
    </group>
  );
}

function Pin({
  position,
  color,
  phase,
  reduceMotion,
}: {
  position: [number, number];
  color: string;
  phase: number;
  reduceMotion: boolean;
}) {
  const pulse = useRef<THREE.Mesh>(null);
  const head = useRef<THREE.Group>(null);
  const front = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (pulse.current) {
      const cycle = (((time * 0.75 + phase) % 1) + 1) % 1;
      pulse.current.scale.setScalar(1 + cycle * 0.6);
      const material = pulse.current.material as THREE.MeshBasicMaterial;
      material.opacity = reduceMotion ? 0.3 : 0.6 * (1 - cycle);
    }

    if (head.current) {
      head.current.position.y = reduceMotion ? 0 : Math.sin(time * 2 + phase * 6) * 0.055;
    }

    if (front.current) {
      front.current.quaternion.copy(state.camera.quaternion);
    }
  });

  return (
    <group position={[position[0], 0.275, position[1]]}>
      <mesh ref={pulse} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[0.34, 0.44, 40]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.38, 32]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      <group ref={head}>
        <mesh position={[0, 0.4, 0]} rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.22, 0.58, 24]} />
          <meshStandardMaterial color={color} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.82, 0]} castShadow>
          <sphereGeometry args={[0.3, 26, 20]} />
          <meshStandardMaterial color={color} roughness={0.38} />
        </mesh>
        <group ref={front} position={[0, 0.82, 0.302]}>
          <mesh>
            <circleGeometry args={[0.135, 28]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0, 0, 0.002]}>
            <circleGeometry args={[0.055, 22]} />
            <meshBasicMaterial color={color} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function Truck({
  curve,
  reduceMotion,
}: {
  curve: THREE.CatmullRomCurve3;
  reduceMotion: boolean;
}) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    const node = group.current;
    if (!node) return;

    const duration = 19;
    const elapsed = reduceMotion ? 4.6 : state.clock.elapsedTime;
    const phase = (elapsed % duration) / duration;
    const t = Math.min(phase / 0.86, 1);
    const point = curve.getPointAt(t);
    const tangent = curve.getTangentAt(Math.min(t, 0.999));

    node.position.set(point.x, 0.27, point.z);
    node.rotation.y = -Math.atan2(tangent.z, tangent.x);
    node.visible = phase < 0.94;
    const shrink = phase > 0.88 ? Math.max(0.001, 1 - (phase - 0.88) / 0.06) : 1;
    node.scale.setScalar(0.82 * shrink);
  });

  return (
    <group ref={group} scale={0.72}>
      <mesh position={[0, 0.18, 0]} castShadow>
        <boxGeometry args={[1.4, 0.13, 0.6]} />
        <meshStandardMaterial color={COLORS.dark} roughness={0.8} />
      </mesh>
      <mesh position={[-0.2, 0.61, 0]} castShadow>
        <boxGeometry args={[0.92, 0.7, 0.63]} />
        <meshStandardMaterial color="#ffffff" roughness={0.42} />
      </mesh>
      <mesh position={[-0.2, 0.99, 0]}>
        <boxGeometry args={[0.95, 0.075, 0.66]} />
        <meshStandardMaterial color="#dbe9f7" roughness={0.6} />
      </mesh>
      <mesh position={[0.48, 0.44, 0]} castShadow>
        <boxGeometry args={[0.46, 0.49, 0.58]} />
        <meshStandardMaterial color={COLORS.shopRoof} roughness={0.42} />
      </mesh>
      <mesh position={[0.43, 0.74, 0]}>
        <boxGeometry args={[0.38, 0.15, 0.57]} />
        <meshStandardMaterial color={COLORS.shopRoof} roughness={0.42} />
      </mesh>
      <mesh position={[0.718, 0.58, 0]}>
        <boxGeometry args={[0.025, 0.22, 0.43]} />
        <meshStandardMaterial color={COLORS.glass} roughness={0.25} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[0.47, 0.62, side * 0.297]}>
          <boxGeometry args={[0.25, 0.2, 0.017]} />
          <meshStandardMaterial color={COLORS.glass} roughness={0.25} />
        </mesh>
      ))}
      {[-0.43, 0.49].flatMap((x) =>
        [-0.33, 0.33].map((z) => (
          <group key={`${x}-${z}`} position={[x, 0.22, z]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.19, 0.19, 0.105, 20]} />
              <meshStandardMaterial color={COLORS.dark} roughness={0.85} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.095, 0.095, 0.112, 16]} />
              <meshStandardMaterial color="#c9d5e3" roughness={0.6} />
            </mesh>
          </group>
        )),
      )}
      <mesh position={[0.735, 0.36, 0.19]}>
        <boxGeometry args={[0.04, 0.1, 0.13]} />
        <meshBasicMaterial color="#fffbe8" />
      </mesh>
      <mesh position={[0.735, 0.36, -0.19]}>
        <boxGeometry args={[0.04, 0.1, 0.13]} />
        <meshBasicMaterial color="#fffbe8" />
      </mesh>
    </group>
  );
}

function FlowDots({
  curve,
  reduceMotion,
}: {
  curve: THREE.CatmullRomCurve3;
  reduceMotion: boolean;
}) {
  const count = 24;
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useRef(new THREE.Object3D());

  useFrame((state) => {
    const instance = mesh.current;
    if (!instance) return;
    const elapsed = reduceMotion ? 0 : state.clock.elapsedTime;
    for (let index = 0; index < count; index += 1) {
      const t = (index / count + elapsed * 0.045) % 1;
      curve.getPointAt(t, dummy.current.position);
      dummy.current.position.y += 0.09;
      dummy.current.updateMatrix();
      instance.setMatrixAt(index, dummy.current.matrix);
    }
    instance.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.075, 10, 8]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.85} depthWrite={false} />
    </instancedMesh>
  );
}

function City({ reduceMotion }: { reduceMotion: boolean }) {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        ROUTE_POINTS.map(([x, z]) => new THREE.Vector3(x, 0.32, z)),
        false,
        "centripetal",
        0.32,
      ),
    [],
  );

  const routeGeometry = useMemo(
    () => new THREE.TubeGeometry(curve, 220, 0.062, 8, false),
    [curve],
  );

  const glowGeometry = useMemo(
    () => new THREE.TubeGeometry(curve, 220, 0.115, 8, false),
    [curve],
  );

  return (
    <group>
      <mesh position={[0, -0.09, 0]} receiveShadow>
        <boxGeometry args={[8.2, 0.46, 8.2]} />
        <meshStandardMaterial color={COLORS.islandSide} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.165, 0]} receiveShadow>
        <boxGeometry args={[8.18, 0.14, 8.18]} />
        <meshStandardMaterial color={COLORS.surface} roughness={0.95} />
      </mesh>

      {[-2.6, 0, 2.6].map((z) => (
        <group key={`h-${z}`}>
          <mesh position={[0, 0.245, z]} receiveShadow>
            <boxGeometry args={[8.18, 0.035, 0.95]} />
            <meshStandardMaterial color={COLORS.road} roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.266, z]}>
            <boxGeometry args={[8.1, 0.006, 0.03]} />
            <meshBasicMaterial color={COLORS.lane} />
          </mesh>
        </group>
      ))}
      {[-2.6, 0, 2.6].map((x) => (
        <group key={`v-${x}`}>
          <mesh position={[x, 0.245, 0]} receiveShadow>
            <boxGeometry args={[0.95, 0.035, 8.18]} />
            <meshStandardMaterial color={COLORS.road} roughness={0.85} />
          </mesh>
          <mesh position={[x, 0.266, 0]}>
            <boxGeometry args={[0.03, 0.006, 8.1]} />
            <meshBasicMaterial color={COLORS.lane} />
          </mesh>
        </group>
      ))}

      {BLOCKS.flatMap((x) =>
        BLOCKS.map((z) => {
          const edgeX = Math.abs(x) > 3;
          const edgeZ = Math.abs(z) > 3;
          const width = edgeX ? 1.02 : 1.62;
          const depth = edgeZ ? 1.02 : 1.62;
          return (
            <mesh key={`pad-${x}-${z}`} position={[x, 0.255, z]} receiveShadow>
              <boxGeometry args={[width, 0.032, depth]} />
              <meshStandardMaterial color={COLORS.walk} roughness={0.9} />
            </mesh>
          );
        }),
      )}

      <mesh position={[3.45, 0.26, -1.3]} receiveShadow>
        <boxGeometry args={[1.0, 0.03, 1.5]} />
        <meshStandardMaterial color={COLORS.park} roughness={0.92} />
      </mesh>
      <mesh position={[-3.45, 0.26, 3.45]} receiveShadow>
        <boxGeometry args={[1.05, 0.03, 1.15]} />
        <meshStandardMaterial color={COLORS.park} roughness={0.92} />
      </mesh>

      {STRUCTURES.map((structure) =>
        structure.kind === "office" ? (
          <Office
            key={`${structure.pos[0]}-${structure.pos[1]}`}
            position={structure.pos}
            size={structure.size}
            roof={COLORS.officeRoof}
          />
        ) : structure.kind === "shop" ? (
          <Shop
            key={`${structure.pos[0]}-${structure.pos[1]}`}
            position={structure.pos}
            size={structure.size}
          />
        ) : (
          <Home
            key={`${structure.pos[0]}-${structure.pos[1]}`}
            position={structure.pos}
            size={structure.size}
          />
        ),
      )}

      {TREES.map(([x, z, scale]) => (
        <Tree key={`${x}-${z}`} position={[x, z]} scale={scale} />
      ))}

      <mesh geometry={glowGeometry}>
        <meshBasicMaterial color={COLORS.routeGlow} transparent opacity={0.35} depthWrite={false} />
      </mesh>
      <mesh geometry={routeGeometry}>
        <meshStandardMaterial
          color={COLORS.route}
          roughness={0.5}
          emissive={COLORS.route}
          emissiveIntensity={0.12}
        />
      </mesh>

      <FlowDots curve={curve} reduceMotion={reduceMotion} />
      <Truck curve={curve} reduceMotion={reduceMotion} />

      <Pin position={PICKUP} color="#075ce5" phase={0} reduceMotion={reduceMotion} />
      <Pin position={STORAGE} color="#15a6ab" phase={0.33} reduceMotion={reduceMotion} />
      <Pin position={DROPOFF} color="#075ce5" phase={0.66} reduceMotion={reduceMotion} />
    </group>
  );
}

export default function CityMapScene() {
  const [ready] = useState(supportsWebGL);
  const [reduceMotion] = useState(prefersReducedMotion);
  const cameraRef = useRef<THREE.OrthographicCamera | null>(null);
  const labelRefs = useRef<Array<HTMLSpanElement | null>>([]);

  if (!ready) {
    return <MapFallback />;
  }

  return (
    <div className="scene-enter relative h-full w-full" style={{ touchAction: "pan-y" }}>
      <Canvas
        orthographic
        shadows
        flat
        camera={{ position: [9.5, 13.5, 13], near: 0.1, far: 100 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        style={{ touchAction: "pan-y" }}
        onCreated={({ camera }) => {
          cameraRef.current = camera as THREE.OrthographicCamera;
          camera.lookAt(0, 0.5, 0);
        }}
      >
        <CameraFit cameraRef={cameraRef} />
        <hemisphereLight args={["#ffffff", "#93b1d4", 2.3]} />
        <directionalLight
          position={[-6, 14, 9]}
          intensity={3.2}
          color="#fff9ed"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-8}
          shadow-camera-right={8}
          shadow-camera-top={8}
          shadow-camera-bottom={-8}
          shadow-camera-near={1}
          shadow-camera-far={40}
          shadow-normalBias={0.025}
        />
        <directionalLight position={[8, 7, -8]} intensity={1.2} color="#97c8ff" />

        <City reduceMotion={reduceMotion} />
        <LabelProjector cameraRef={cameraRef} labelRefs={labelRefs} />
      </Canvas>

      <div className="pointer-events-none absolute inset-0 z-10">
        {LABELS.map((label, index) => (
          <span
            key={label.text}
            ref={(element) => {
              labelRefs.current[index] = element;
            }}
            className="absolute top-0 left-0 rounded-[5px] border border-[#d6e6f7] bg-white px-1.5 py-[2px] text-[6.5px] font-bold whitespace-nowrap text-[#183958] shadow-[0_4px_10px_rgba(37,77,125,0.14)] after:absolute after:left-1/2 after:bottom-[-3px] after:size-1.5 after:-translate-x-1/2 after:rotate-45 after:border-r after:border-b after:border-[#d6e6f7] after:bg-white after:content-['']"
            style={{ transform: "translate3d(-200px, -200px, 0)" }}
          >
            {label.text}
          </span>
        ))}
      </div>
    </div>
  );
}
