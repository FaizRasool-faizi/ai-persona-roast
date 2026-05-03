"use client";
import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";

export default function HeroScene() {
  return (
    // The Canvas is our "3D Window"
    <div className="absolute inset-0 -z-10 h-screen w-full">
      <Canvas camera={{ position: [0, 0, 5] }}>
        {/* Lights make the object visible */}
        <ambientLight intensity={1} />
        <directionalLight position={[2, 1, 1]} intensity={2} />
        
        {/* Float makes it move up and down gently */}
        <Float speed={4} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[1, 100, 200]} scale={2.4}>
            {/* Distort makes it look like liquid/plasma */}
            <MeshDistortMaterial
              color="#22d3ee" // Cyan color to match your button
              attach="material"
              distort={0.5}
              speed={2}
              roughness={0}
            />
          </Sphere>
        </Float>
      </Canvas>
    </div>
  );
}