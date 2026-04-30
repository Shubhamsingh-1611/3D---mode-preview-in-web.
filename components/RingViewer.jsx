"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  useGLTF,
  Center,
  Environment,
  ContactShadows,
  Bounds,
  OrbitControls,
} from "@react-three/drei";
import { useRef, useEffect } from "react";
import * as THREE from "three";

function Ring() {
  const { scene, error } = useGLTF("/ring2.glb");

  const ref = useRef();
  // const isClickingRef = useRef(false);
  // const mouseDownRef = useRef({ x: 0, y: 0 });
  // const currentRotationRef = useRef({ x: 0, y: 0 });

  // 🎮 Interactive rotation - ONLY on click and drag
  // useFrame(() => {
  //   if (!ref.current) return;

  //   // Apply smooth rotation
  //   ref.current.rotation.y = currentRotationRef.current.y;
  //   ref.current.rotation.x = currentRotationRef.current.x;

  //   // Subtle auto rotation when not clicking
  //   if (!isClickingRef.current) {
  //     ref.current.rotation.y += 0.0008;
  //   }
  // });

  // Handle click and drag events
  // useEffect(() => {
  //   const handleMouseDown = (e) => {
  //     isClickingRef.current = true;
  //     mouseDownRef.current = { x: e.clientX, y: e.clientY };
  //   };

  //   const handleMouseMove = (e) => {
  //     if (!isClickingRef.current) return;

  //     // Calculate mouse delta
  //     const deltaX = e.clientX - mouseDownRef.current.x;
  //     const deltaY = e.clientY - mouseDownRef.current.y;

  //     // Update rotation based on mouse movement
  //     currentRotationRef.current.y += deltaX * 0.01;
  //     currentRotationRef.current.x += deltaY * 0.01;

  //     // Update last mouse position for continuous tracking
  //     mouseDownRef.current = { x: e.clientX, y: e.clientY };
  //   };

  //   const handleMouseUp = () => {
  //     isClickingRef.current = false;
  //   };

  //   window.addEventListener("mousedown", handleMouseDown);
  //   window.addEventListener("mousemove", handleMouseMove);
  //   window.addEventListener("mouseup", handleMouseUp);

  //   return () => {
  //     window.removeEventListener("mousedown", handleMouseDown);
  //     window.removeEventListener("mousemove", handleMouseMove);
  //     window.removeEventListener("mouseup", handleMouseUp);
  //   };
  // }, []);

  // 🎨 Material Fix (Gold / Silver / Diamond separation)
  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        const mat = child.material;

        // 💎 DIAMOND - Ultra realistic with advanced properties
        if (
          mat.name?.toLowerCase().includes("diamond") ||
          mat.transmission > 0
        ) {
          // Reset to basic transparent material first
          const diamondMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            metalness: 0,
            roughness: 0.01, // Ultra smooth for max sparkle
            transmission: 1,
            ior: 2.42, // Accurate diamond IOR
            thickness: 1.2, // Better light refraction
            transparent: true,
            envMapIntensity: 3.5, // Very strong reflections
            side: THREE.DoubleSide,
            // Advanced properties for realism
            chromaticAberration: 0.1, // Strong light dispersion (fire)
            sheen: 0.5, // Subtle surface scattering
            sheenRoughness: 0.2,
            sheenColor: new THREE.Color(0xffffff),
          });

          // Copy any existing textures
          if (mat.map) diamondMaterial.map = mat.map;
          if (mat.normalMap) diamondMaterial.normalMap = mat.normalMap;

          child.material = diamondMaterial;
        }

        // 🪙 METAL (Gold / Silver) - More realistic properties
        else {
          mat.metalness = 1;
          mat.flatShading = false; // Enable smooth shading

          // Detect gold vs silver from color
          const color = mat.color;

          if (color.r > color.b) {
            // GOLD - More realistic
            mat.color.set("#FFD700");
            mat.roughness = 0.15; // Smoother for more shine
            mat.envMapIntensity = 2.2; // Stronger reflections
            mat.emissive.setHex(0x332200); // Warm glow
            mat.emissiveIntensity = 0.1;
          } else {
            // SILVER - More realistic
            mat.color.set("#E8E8E8"); // Brighter silver
            mat.roughness = 0.12; // Smoother than before
            mat.envMapIntensity = 2.5; // Stronger mirror effect
            mat.emissive.setHex(0x444444); // Cool glow
            mat.emissiveIntensity = 0.05;
          }
        }
      }
    });
  }, [scene]); // 

  // Handle GLB loading error
  if (error) {
    console.error("Failed to load GLB file:", error); //
    return (
      <Center>
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="red" />
        </mesh>
      </Center>
    );
  }// Render the loaded model

  return (
    <Center>
      <primitive ref={ref} object={scene} />
    </Center>
  );
}   

export default function RingViewer() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 4], fov: 45 }}
      className="w-full h-full bg-gray-100"
      gl={{
        antialias: true,
        physicallyCorrectLights: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
    >
      {/* 🌍 Base lighting - Balanced to prevent dark areas */}
      <ambientLight intensity={0.6} color="#ffffff" />

      {/* 🔆 Main lights from all directions */}
      {/* Top light */}
      <directionalLight position={[0, 5, 0]} intensity={1.5} />

      {/* Bottom light */}
      <directionalLight position={[0, -5, 0]} intensity={1.3} />

      {/* Front-right light */}
      <directionalLight position={[3, 2, 3]} intensity={1.5} />

      {/* Front-left light */}
      <directionalLight position={[-3, 2, 3]} intensity={1.5} />

      {/* Back-right light */}
      <directionalLight position={[3, 2, -3]} intensity={1.4} />

      {/* Back-left light */}
      <directionalLight position={[-3, 2, -3]} intensity={1.4} />

      {/* Side lights for perfect coverage */}
      <directionalLight position={[5, 0, 0]} intensity={1.2} />
      <directionalLight position={[-5, 0, 0]} intensity={1.2} />

      {/* 💎 Studio environment - Makes diamonds very attractive */}
      <Environment preset="sunset" intensity={1.5} />

      {/* 🌑 Barely visible ground shadow */}
      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.05}
        scale={10}
        blur={4}
        far={4} 
      />

      {/* 📦 Auto fit model */}
      <Bounds fit clip observe margin={1.5}>
        <OrbitControls enableRotate={true} />
        <Ring />
      </Bounds>
    </Canvas>
  );
}
