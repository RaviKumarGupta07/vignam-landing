"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import { useRef } from "react";
import { motion } from "framer-motion";
import type * as THREE from "three";

// --------- Rotating 3D Model (Y-axis only) ---------
function RotatingModel({ scale }: { scale?: [number, number, number] }) {
  const { scene } = useGLTF("/assets/landing_page_motor.glb");
  const modelRef = useRef<THREE.Group>(null);

  // Metallic polish
  scene.traverse((child: THREE.Object3D) => {
    if ((child as THREE.Mesh).isMesh && (child as THREE.Mesh).material) {
      const mesh = child as THREE.Mesh;
      const material = mesh.material as THREE.MeshStandardMaterial;
      material.metalness = 1;
      material.roughness = 0.15;
      material.envMapIntensity = 2.0;
    }
  });

  // Smooth rotation
  useFrame((_, delta) => {
    if (modelRef.current) {
      modelRef.current.rotation.y += delta * 0.15;
    }
  });

  return <primitive ref={modelRef} object={scene} scale={scale || [2, 2, 2]} />;
}

useGLTF.preload("/assets/landing_page_motor.glb");

// --------- Hero Section ---------
export default function HeroSection() {
  return (
    <section
      id="Home"
      className="relative w-full min-h-screen flex flex-col justify-center items-center overflow-hidden 
      bg-gradient-to-b from-white via-gray-50 to-white 
      pt-28 sm:pt-32 md:pt-40"
    >
      {/* Gradient background blobs */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.12),transparent_60%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.1),transparent_60%)]" />

      {/* Floating glow */}
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[420px] h-[420px] bg-blue-500/10 blur-3xl rounded-full -z-10 animate-pulse" />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-gray-900"
        >
          Bring{" "}
          <span className="italic text-blue-600 drop-shadow-md">
            Educational
          </span>{" "}
          Concepts <br />
          <span className="text-gray-800">to Life</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-6 text-base md:text-lg text-gray-600 max-w-2xl leading-relaxed"
        >
          Create <span className="font-semibold">immersive 3D content</span> with
          just a few clicks – perfect for{" "}
          <span className="text-blue-500 font-medium">education</span> and{" "}
          <span className="text-green-500 font-medium">innovation</span>.
        </motion.p>
      </div>

      {/* 3D Model */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        viewport={{ once: true }}
        className="relative w-full h-[340px] md:h-[540px] mt-10"
      >
        <Canvas camera={{ position: [0, 0, 8], fov: 55 }} className="absolute inset-0">
          <ambientLight intensity={1} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} />
          <RotatingModel scale={[2.4, 2.4, 2.4]} />
          <Environment files="/assets/forest.exr" background={false} />
        </Canvas>
      </motion.div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        viewport={{ once: true }}
        className="mt-12 mb-10"
      >
        <button className="group px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
          🚀 Book Free Demo{" "}
          <span className="ml-1 group-hover:translate-x-1 inline-block transition-transform">
            →
          </span>
        </button>
      </motion.div>
    </section>
  );
}
