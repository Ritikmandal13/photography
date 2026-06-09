'use client';

import { useRef, useMemo, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

/* ──────────────────────────────────────────────
   Mouse Parallax Rig
   Tracks mouse position and smoothly rotates
   the entire scene group for a parallax effect
   ────────────────────────────────────────────── */
function ParallaxRig({ children }) {
  const groupRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetRotY = mouse.current.x * 0.2;
    const targetRotX = -mouse.current.y * 0.1;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, delta * 2);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, delta * 2);
  });

  return <group ref={groupRef}>{children}</group>;
}

/* ──────────────────────────────────────────────
   Wedding Ring with Diamond (Solitaire Style)
   A luxurious gold ring with a sparkling gemstone,
   now centered and scaled up as the focal point.
   ────────────────────────────────────────────── */
function WeddingRing() {
  const ringRef = useRef();

  useFrame((state) => {
    if (ringRef.current) {
      const t = state.clock.elapsedTime;
      // Continuous rotation around the tilted vertical axis so the diamond spins elegantly at the top
      ringRef.current.rotation.y = t * 0.25;
      // Tilted forward (around X) so we see the circular shape, with a gentle sway
      ringRef.current.rotation.x = 0.45 + Math.sin(t * 0.2) * 0.05;
      ringRef.current.rotation.z = Math.cos(t * 0.15) * 0.04;
    }
  });

  return (
    <group ref={ringRef} position={[0, -0.3, 0]} scale={1.15}>
      {/* Ring band (oriented vertically in the XY plane by default) */}
      <mesh castShadow>
        <torusGeometry args={[1.0, 0.12, 16, 64]} />
        <meshStandardMaterial
          color="#dfb15b"
          metalness={0.95}
          roughness={0.08}
          emissive="#dfb15b"
          emissiveIntensity={0.03}
        />
      </mesh>

      {/* Solitaire Setting at the top edge of the band */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.25, 0.16, 8]} />
        <meshStandardMaterial
          color="#dfb15b"
          metalness={0.95}
          roughness={0.08}
        />
      </mesh>

      {/* Diamond Gemstone sitting on the top setting */}
      <mesh position={[0, 1.21, 0]} castShadow>
        <octahedronGeometry args={[0.22, 0]} />
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0.0}
          roughness={0.0}
          transmission={0.98}
          thickness={0.6}
          ior={2.42} // Diamond Index of Refraction
          clearcoat={1.0}
          clearcoatRoughness={0.0}
          envMapIntensity={5.0}
          attenuationColor={new THREE.Color('#f0f8ff')}
          attenuationDistance={0.5}
        />
      </mesh>
    </group>
  );
}

/* ──────────────────────────────────────────────
   Floating Bokeh Particles
   Gold-tinted transparent spheres that drift
   lazily through the scene
   ────────────────────────────────────────────── */
function BokehParticles3D({ count = 30 }) {
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 8,
        ],
        scale: Math.random() * 0.08 + 0.02,
        speed: Math.random() * 0.2 + 0.08,
        offset: Math.random() * Math.PI * 2,
      });
    }
    return temp;
  }, [count]);

  return (
    <group>
      {particles.map((p, i) => (
        <BokehSphere key={i} {...p} />
      ))}
    </group>
  );
}

function BokehSphere({ position, scale, speed, offset }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.45;
    meshRef.current.position.x = position[0] + Math.cos(t * 0.6) * 0.25;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshStandardMaterial
        color="#dfb15b"
        emissive="#dfb15b"
        emissiveIntensity={0.3}
        transparent
        opacity={0.25}
        depthWrite={false}
      />
    </mesh>
  );
}

/* ──────────────────────────────────────────────
   Main 3D Scene Export
   ────────────────────────────────────────────── */
export default function Hero3DScene() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-20 h-20 rounded-full border-2 border-gold/20 border-t-gold animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full h-full" style={{ minHeight: '400px' }}>
      <Canvas
        camera={{ position: [0, 0, 4.7], fov: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
        dpr={[1, 1.5]}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(0x000000, 0);
          scene.background = null;
        }}
      >
        {/* Cinematic Studio Lighting */}
        <ambientLight intensity={0.5} />
        {/* Soft Key Light */}
        <directionalLight position={[3, 4, 3]} intensity={1.5} color="#fcf8f2" castShadow />
        {/* Fill Light to light up diamond facets */}
        <directionalLight position={[-4, 1, 3]} intensity={0.8} color="#ffffff" />
        {/* Rim Lights for luxury gold sheen */}
        <directionalLight position={[-3, 4, -4]} intensity={2.0} color="#dfb15b" />
        <directionalLight position={[3, 3, -4]} intensity={1.5} color="#ffffff" />
        {/* Bottom soft bounce light */}
        <pointLight position={[0, -3, 2]} intensity={1.0} color="#dfb15b" />

        {/* Environment for reflections — wrapped in Suspense so it doesn't block render */}
        <Suspense fallback={null}>
          <Environment preset="city" environmentIntensity={0.6} />
        </Suspense>

        {/* Parallax Rig wraps everything */}
        <ParallaxRig>
          <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.3}>
            <WeddingRing />
          </Float>
          <BokehParticles3D count={25} />
        </ParallaxRig>
      </Canvas>
    </div>
  );
}
