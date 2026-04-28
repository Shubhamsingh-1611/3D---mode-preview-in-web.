// "use client";

// import { Canvas } from "@react-three/fiber";
// import { useGLTF } from "@react-three/drei";
// import { useRef } from "react";
// import { useFrame } from "@react-three/fiber";

// function Ring() {
//   const { scene } = useGLTF("/ring.glb");
//   const ref = useRef();

//   useFrame(({ mouse }) => {
//     if (!ref.current) return;

//     // smooth rotation
//     ref.current.rotation.y += (mouse.x * Math.PI - ref.current.rotation.y) * 0.1;
//     ref.current.rotation.x += (mouse.y * Math.PI - ref.current.rotation.x) * 0.1;
//   });

//   return <primitive ref={ref} object={scene} scale={5} />;
// }

// export default function RingViewer() {
//   return (
//     <Canvas style={{ height: "500px" }}  gl={{ alpha: true }}>
//       {/* Lights */}
//       <ambientLight intensity={0.6} />
//       <directionalLight position={[5, 5, 5]} intensity={2} />

//       {/* Model */}
//       <Ring />
//     </Canvas>
//   );
// }
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Center, Environment } from "@react-three/drei";
import { useRef } from "react";

function Ring() {
  const { scene } = useGLTF("/ring.glb");
  const ref = useRef();

  useFrame(({ mouse }) => {
    if (!ref.current) return;

    ref.current.rotation.y += (mouse.x * Math.PI - ref.current.rotation.y) * 0.1;
    ref.current.rotation.x += (mouse.y * Math.PI - ref.current.rotation.x) * 0.1;
  });

  return (
    <Center>
      <primitive ref={ref} object={scene} scale={5} />
    </Center>
  );
}

export default function RingViewer() {
  return (
    <Canvas
      camera={{ position: [0, 0, 3] }}
      className="w-full h-full bg-white"
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[100, 100, 100]} intensity={10} />
      <Environment preset="studio" />

      <Ring />
    </Canvas>
  );
}