'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { activeLayer, PLATE_Y, requestY } from '@/lib/request';

const PLATE_SIZE: [number, number, number] = [4.6, 0.34, 2.4];
const ACCENTS = ['#6EE7F9', '#FFB454', '#6EE7F9'];
const REQUEST_Z = 1.45;

type ProgressRef = { current: number };

function Plate({ index, progress }: { index: number; progress: ProgressRef }) {
  const material = useRef<THREE.MeshStandardMaterial>(null);
  const edges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(...PLATE_SIZE)),
    [],
  );

  useFrame((_, delta) => {
    if (!material.current) return;
    const target = activeLayer(progress.current) === index ? 0.5 : 0.07;
    material.current.emissiveIntensity = THREE.MathUtils.damp(
      material.current.emissiveIntensity,
      target,
      5,
      Math.min(delta, 0.05),
    );
  });

  return (
    <group position={[0, PLATE_Y[index], 0]}>
      <mesh>
        <boxGeometry args={PLATE_SIZE} />
        <meshStandardMaterial
          ref={material}
          color="#0F1830"
          emissive={ACCENTS[index]}
          emissiveIntensity={0.07}
          metalness={0.35}
          roughness={0.5}
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={ACCENTS[index]} transparent opacity={0.55} />
      </lineSegments>
    </group>
  );
}

function Traveler({ progress }: { progress: ProgressRef }) {
  const orb = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.PointLight>(null);

  // A raw THREE.Line avoids the <line> / SVGLineElement name clash in JSX.
  const trail = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 32; i += 1) {
      const p = i / 32;
      points.push(new THREE.Vector3(0, 3.2 - p * 6.4, REQUEST_Z));
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: new THREE.Color('#6EE7F9'),
      transparent: true,
      opacity: 0.15,
    });
    return new THREE.Line(geometry, material);
  }, []);

  useFrame((state) => {
    const y = requestY(progress.current);
    orb.current?.position.set(0, y, REQUEST_Z);
    if (light.current) light.current.position.set(0, y, REQUEST_Z + 0.6);
    (trail.material as THREE.LineBasicMaterial).opacity =
      0.12 + Math.abs(Math.sin(state.clock.elapsedTime * 0.6)) * 0.08;
  });

  return (
    <>
      <primitive object={trail} />
      <mesh ref={orb}>
        <sphereGeometry args={[0.11, 14, 14]} />
        <meshBasicMaterial color="#FFD9A0" />
        <pointLight ref={light} color="#FFB454" intensity={6} distance={4.5} decay={2} />
      </mesh>
    </>
  );
}

function Rig() {
  const { camera } = useThree();
  useEffect(() => {
    camera.lookAt(0, 0, 0);
  }, [camera]);
  return null;
}

function Scene({ progress }: { progress: ProgressRef }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.045;
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 6]} intensity={0.9} color="#DCE7FF" />
      <pointLight position={[-4, -2, 4]} intensity={12} color="#6EE7F9" distance={12} />
      <group ref={group}>
        {[0, 1, 2].map((index) => (
          <Plate key={index} index={index} progress={progress} />
        ))}
        <Traveler progress={progress} />
      </group>
    </>
  );
}

export default function RequestScene({ progress }: { progress: ProgressRef }) {
  const host = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={host} className="h-full w-full">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 0, 9], fov: 40, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Rig />
        <Scene progress={progress} />
      </Canvas>
    </div>
  );
}
