import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial } from '@react-three/drei';
import { useControls } from 'leva';
import * as THREE from 'three';

export function CoreObject() {
  const groupRef = useRef();
  const mainMeshRef = useRef();

  // Smooth scroll tracker
  const scrollProgress = useRef(0);
  const smoothScroll = useRef(0);

  // Clean, transparent glass settings suited for a geometric shape
  const materialProps = useControls({
    thickness: { value: 1.5, min: 0, max: 5, step: 0.01 },
    backsideThickness: { value: 0.5, min: 0, max: 5, step: 0.01 },
    reflectivity: { value: 0.9, min: 0, max: 1, step: 0.01 },
    roughness: { value: 0.0, min: 0, max: 1, step: 0.01 },
    chromaticAberration: { value: 0.8, min: 0, max: 1, step: 0.01 },
    distortion: { value: 0.0, min: 0, max: 2, step: 0.01 },
    backside: true,
    color: '#ffffff', 
  });

  const targetRotation = useRef(new THREE.Vector2(0, 0));

  useFrame((state, delta) => {
    // 1. Read scroll progress (0 = top, 1 = bottom)
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const raw = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    scrollProgress.current = raw;

    // 2. Smooth lerp for organic feel
    smoothScroll.current += (scrollProgress.current - smoothScroll.current) * 0.04;

    // 3. Scroll-driven horizontal drift:
    //    At scroll=0: x stays near 0 (center hero)
    //    At scroll=0.3+ (about section): x moves to ~3.5 (right side)
    const targetX = THREE.MathUtils.lerp(0, 3.5, Math.min(smoothScroll.current / 0.3, 1));
    const targetY = THREE.MathUtils.lerp(0, -0.5, Math.min(smoothScroll.current / 0.3, 1));

    if (groupRef.current) {
      groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.05;
      groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.05;
    }

    // 4. Mouse Parallax Effect (dampened when scrolled away)
    const parallaxStrength = 1 - Math.min(smoothScroll.current / 0.3, 1) * 0.5;
    targetRotation.current.x = (state.pointer.x * Math.PI) / 4 * parallaxStrength;
    targetRotation.current.y = (state.pointer.y * Math.PI) / 4 * parallaxStrength;

    if (groupRef.current) {
      groupRef.current.rotation.x += 0.05 * (targetRotation.current.y - groupRef.current.rotation.x);
      groupRef.current.rotation.y += 0.05 * (targetRotation.current.x - groupRef.current.rotation.y);
    }

    // 5. Continuous elegant rotation
    if (mainMeshRef.current) {
      mainMeshRef.current.rotation.x += delta * 0.2;
      mainMeshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={mainMeshRef} position={[0, 0, 0]} scale={1.8}>
        {/* Transparent Octahedral Shape as requested */}
        <octahedronGeometry args={[1, 0]} />
        
        <MeshTransmissionMaterial
          {...materialProps}
          transmission={1}
          ior={1.2}
          thickness={1.5}
          roughness={0}
          chromaticAberration={0.8}
          resolution={512}
        />
      </mesh>
    </group>
  );
}
