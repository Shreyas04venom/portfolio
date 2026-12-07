import { useState, useRef, Suspense, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random";

import { CanvasErrorBoundary, isWebGLAvailable } from "./CanvasErrorBoundary";

const Stars = (props) => {
  const ref = useRef();
  const [sphere] = useState(() => {
    try {
      return random.inSphere(new Float32Array(5001), { radius: 1.2 });
    } catch {
      return new Float32Array(0);
    }
  });

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color='#f272c8'
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsFallback = () => {
  return (
    <div className='w-full h-full absolute inset-0 z-[-1] pointer-events-none opacity-40 overflow-hidden'>
      {/* Light decorative star dust */}
      <div
        className='w-full h-full'
        style={{
          backgroundImage:
            "radial-gradient(1px 1px at 25px 35px, #f272c8 100%, transparent), radial-gradient(1.5px 1.5px at 120px 80px, #ffffff 100%, transparent), radial-gradient(1px 1px at 200px 180px, #915EFF 100%, transparent)",
          backgroundSize: "260px 260px",
        }}
      />
    </div>
  );
};

const StarsCanvas = () => {
  const [canRenderWebGL, setCanRenderWebGL] = useState(true);

  useEffect(() => {
    setCanRenderWebGL(isWebGLAvailable());
  }, []);

  return (
    <div className='w-full h-full absolute inset-0 z-[-1] pointer-events-none'>
      {!canRenderWebGL ? (
        <StarsFallback />
      ) : (
        <CanvasErrorBoundary name='Stars' fallback={<StarsFallback />}>
          <Canvas
            camera={{ position: [0, 0, 1] }}
            gl={{ preserveDrawingBuffer: false, antialias: false }}
          >
            <Suspense fallback={null}>
              <Stars />
            </Suspense>

            <Preload all />
          </Canvas>
        </CanvasErrorBoundary>
      )}
    </div>
  );
};

export default StarsCanvas;
