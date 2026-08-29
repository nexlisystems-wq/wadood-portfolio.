import { Suspense, useRef } from "react";
import type React from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Points, PointMaterial, Icosahedron } from "@react-three/drei";
import * as THREE from "three";

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 800;

  const positions = useRef<Float32Array>();
  if (!positions.current) {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    positions.current = arr;
  }

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02;
      pointsRef.current.rotation.x += delta * 0.005;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions.current} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#ff1f3d"
        size={0.02}
        sizeAttenuation
        depthWrite={false}
        opacity={0.55}
      />
    </Points>
  );
}

function CoreShape({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mouse.current.y * 0.3,
        0.05
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        mouse.current.x * 0.15,
        0.05
      );
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.3;
      innerRef.current.rotation.x += delta * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Icosahedron args={[1.6, 1]}>
        <meshStandardMaterial
          color="#ff1f3d"
          wireframe
          emissive="#ff1f3d"
          emissiveIntensity={0.6}
          transparent
          opacity={0.85}
        />
      </Icosahedron>
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.85, 0]} />
        <meshStandardMaterial
          color="#f5f3ef"
          wireframe
          transparent
          opacity={0.25}
        />
      </mesh>
    </group>
  );
}

function Rig({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const { camera } = useThree();
  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.current.x * 0.6, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.current.y * 0.4, 0.04);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

interface Props {
  reducedMotion: boolean;
}

export default function HeroScene({ reducedMotion }: Props) {
  const mouse = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent) => {
    if (reducedMotion) return;
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    mouse.current = { x, y: -y };
  };

  return (
    <div
      className="absolute inset-0"
      onPointerMove={handlePointerMove}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[4, 4, 4]} intensity={1.2} color="#ff1f3d" />
        <pointLight position={[-4, -2, -4]} intensity={0.6} color="#ffffff" />

        <Suspense fallback={null}>
          {reducedMotion ? (
            <Icosahedron args={[1.6, 1]}>
              <meshStandardMaterial color="#ff1f3d" wireframe emissive="#ff1f3d" emissiveIntensity={0.6} />
            </Icosahedron>
          ) : (
            <>
              <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.8}>
                <CoreShape mouse={mouse} />
              </Float>
              <ParticleField />
              <Rig mouse={mouse} />
            </>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
