import React, { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";
import { CanvasErrorBoundary, isWebGLAvailable } from "./CanvasErrorBoundary";

const Earth = () => {
  const earth = useGLTF("./planet/scene.gltf");

  return (
    <primitive object={earth.scene} scale={2.5} position-y={0} rotation-y={0} />
  );
};

const EarthFallback = () => {
  return (
    <div className='w-full h-full flex flex-col items-center justify-center relative select-none'>
      <div className='relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center'>
        {/* Outer glowing atmospheric haze */}
        <div className='absolute inset-0 rounded-full bg-gradient-to-tr from-[#915EFF]/20 via-[#40b0ff]/30 to-transparent blur-2xl animate-pulse' />
        {/* Orbital ring */}
        <div className='absolute w-full h-full border border-[#915EFF]/30 rounded-full animate-spin [animation-duration:18s]' />
        {/* Stylized planet orb */}
        <div
          className='w-52 h-52 sm:w-64 sm:h-64 rounded-full relative overflow-hidden shadow-[inset_-25px_-25px_50px_rgba(0,0,0,0.8),0_0_50px_rgba(64,176,255,0.4)]'
          style={{
            background:
              "radial-gradient(circle at 30% 30%, #5dade2 0%, #2e86c1 35%, #1b4f72 70%, #0b172a 100%)",
          }}
        >
          {/* Subtle cloud-like sheen */}
          <div className='absolute inset-0 opacity-40 mix-blend-overlay bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white via-transparent to-black' />
        </div>
      </div>
      <p className='text-secondary text-sm mt-4 font-mono tracking-wider opacity-80'>
        Planet Earth [Orbit View]
      </p>
    </div>
  );
};

const EarthCanvas = () => {
  const [canRenderWebGL, setCanRenderWebGL] = useState(true);

  useEffect(() => {
    setCanRenderWebGL(isWebGLAvailable());
  }, []);

  if (!canRenderWebGL) {
    return <EarthFallback />;
  }

  return (
    <CanvasErrorBoundary name='Earth' fallback={<EarthFallback />}>
      <Canvas
        shadows
        frameloop='demand'
        dpr={[1, 2]}
        gl={{ preserveDrawingBuffer: false, antialias: true }}
        camera={{
          fov: 45,
          near: 0.1,
          far: 200,
          position: [-4, 3, 6],
        }}
      >
        <Suspense fallback={<CanvasLoader />}>
          <OrbitControls
            autoRotate
            enableZoom={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
          <Earth />
          <Preload all />
        </Suspense>
      </Canvas>
    </CanvasErrorBoundary>
  );
};

export default EarthCanvas;
