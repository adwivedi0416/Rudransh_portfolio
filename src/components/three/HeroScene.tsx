"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial, Sphere, MeshDistortMaterial, Float, Ring } from "@react-three/drei";
import * as THREE from "three";

/* ─── Particle Field ─────────────────────────────── */
function ParticleField() {
  const ref = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const count = 1200;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.025;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.012) * 0.1;
    }
  });

  return (
    <Points ref={ref} positions={particles} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#8b92f8"
        size={0.025}
        sizeAttenuation
        depthWrite={false}
        opacity={0.55}
      />
    </Points>
  );
}

/* ─── Core Sphere ────────────────────────────────── */
function CoreSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.18;
      meshRef.current.rotation.z = Math.sin(t * 0.1) * 0.08;
    }
    if (outerRef.current) {
      outerRef.current.rotation.y = -t * 0.12;
      outerRef.current.rotation.x = Math.sin(t * 0.08) * 0.05;
    }
  });

  return (
    <group>
      {/* Inner glowing core */}
      <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.4}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[1.35, 64, 64]} />
          <MeshDistortMaterial
            color="#3730a3"
            emissive="#6366f1"
            emissiveIntensity={0.6}
            roughness={0.1}
            metalness={0.8}
            distort={0.28}
            speed={1.8}
            transparent
            opacity={0.88}
          />
        </mesh>

        {/* Outer wireframe shell */}
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.75, 2]} />
          <meshBasicMaterial
            color="#a5b4fc"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>
      </Float>

      {/* Orbital ring 1 */}
      <mesh rotation={[Math.PI / 2.5, 0.3, 0]}>
        <torusGeometry args={[2.4, 0.008, 8, 120]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.35} />
      </mesh>

      {/* Orbital ring 2 */}
      <mesh rotation={[Math.PI / 4, 1.2, 0]}>
        <torusGeometry args={[3.0, 0.005, 8, 140]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.22} />
      </mesh>

      {/* Glowing aura */}
      <mesh>
        <sphereGeometry args={[2.1, 32, 32]} />
        <meshBasicMaterial
          color="#4f46e5"
          transparent
          opacity={0.07}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

/* ─── Orbiting Satellites ────────────────────────── */
function Satellites() {
  const groupRef = useRef<THREE.Group>(null);
  const group2Ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.4;
    }
    if (group2Ref.current) {
      group2Ref.current.rotation.y = -t * 0.27;
      group2Ref.current.rotation.x = t * 0.08;
    }
  });

  return (
    <>
      <group ref={groupRef}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[
            Math.cos((i / 3) * Math.PI * 2) * 3.5,
            Math.sin((i / 3) * Math.PI * 2) * 0.3,
            Math.sin((i / 3) * Math.PI * 2) * 3.5,
          ]}>
            <octahedronGeometry args={[0.12]} />
            <meshStandardMaterial
              color="#a5b4fc"
              emissive="#6366f1"
              emissiveIntensity={1.5}
              roughness={0}
              metalness={1}
            />
          </mesh>
        ))}
      </group>
      <group ref={group2Ref} rotation={[0.5, 0, 0]}>
        {[0, 1].map((i) => (
          <mesh key={i} position={[
            Math.cos((i / 2) * Math.PI * 2) * 4.5,
            0,
            Math.sin((i / 2) * Math.PI * 2) * 4.5,
          ]}>
            <tetrahedronGeometry args={[0.1]} />
            <meshStandardMaterial
              color="#c084fc"
              emissive="#a855f7"
              emissiveIntensity={2}
              roughness={0}
              metalness={1}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

/* ─── Scene Lighting ─────────────────────────────── */
function Lighting() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#6366f1" />
      <pointLight position={[-4, -3, -4]} intensity={0.8} color="#a855f7" />
      <pointLight position={[0, 4, -3]} intensity={0.5} color="#06b6d4" />
      <directionalLight position={[0, 10, 5]} intensity={0.3} color="#ffffff" />
    </>
  );
}

/* ─── Camera Rig (mouse reactive) ────────────────── */
function CameraRig() {
  const { camera, gl } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useFrame(() => {
    target.current.x += (mouse.current.x - target.current.x) * 0.04;
    target.current.y += (mouse.current.y - target.current.y) * 0.04;
    camera.position.x = target.current.x * 1.5;
    camera.position.y = 0.5 + target.current.y * 0.8;
    camera.lookAt(0, 0, 0);
  });

  const onMove = (e: MouseEvent) => {
    mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
    mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
  };

  if (typeof window !== "undefined") {
    window.addEventListener("mousemove", onMove, { passive: true });
  }

  return null;
}

/* ─── Exported Canvas ────────────────────────────── */
export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 7], fov: 55 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
      style={{ background: "transparent" }}
    >
      <Lighting />
      <CameraRig />
      <ParticleField />
      <CoreSphere />
      <Satellites />
      <fog attach="fog" args={["#030308", 12, 22]} />
    </Canvas>
  );
}
