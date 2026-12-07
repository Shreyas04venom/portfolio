import React from "react";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

const tiltOptions = {
  reverse: false,
  max: 35,
  perspective: 1000,
  scale: 1.08,
  speed: 800,
  transition: true,
  axis: null,
  reset: true,
  easing: "cubic-bezier(.03,.98,.52,.99)",
};

/**
 * 3D Interactive Tech Ball component.
 * Uses high-performance 3D Tilt and realistic spherical gradient shading.
 * Solves the critical browser bug where 13 separate WebGL contexts exhausted
 * the browser's context limit (typically 16) and triggered "Web page caused context loss and was blocked".
 */
const BallCanvas = ({ icon, name }) => {
  return (
    <div className='w-28 h-28 flex flex-col items-center justify-center relative select-none group'>
      <motion.div
        animate={{
          y: [-4, 4, -4],
          rotate: [-1, 1, -1],
        }}
        transition={{
          duration: 3 + (name ? name.length % 3 : 1),
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className='w-full h-full flex items-center justify-center'
      >
        <Tilt options={tiltOptions} className='w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing'>
          <div
            className='w-24 h-24 rounded-full flex items-center justify-center relative transition-transform duration-300'
            style={{
              background:
                "radial-gradient(circle at 35% 30%, #ffffff 0%, #fff8eb 42%, #dcd3c4 78%, #a89f8d 100%)",
              boxShadow:
                "0 12px 24px -4px rgba(0, 0, 0, 0.45), inset -5px -6px 12px rgba(0, 0, 0, 0.2), inset 5px 5px 12px rgba(255, 255, 255, 0.95), 0 0 0 1px rgba(255, 255, 255, 0.25)",
            }}
          >
            {/* Decal / Icon */}
            <img
              src={icon}
              alt={name || "technology"}
              className='w-14 h-14 object-contain pointer-events-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)] transition-transform duration-300 group-hover:scale-110'
            />
          </div>
        </Tilt>
      </motion.div>

      {/* Floating 3D ambient floor shadow */}
      <motion.div
        animate={{
          scale: [0.85, 1, 0.85],
          opacity: [0.35, 0.6, 0.35],
        }}
        transition={{
          duration: 3 + (name ? name.length % 3 : 1),
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className='w-16 h-3 rounded-full bg-black/50 blur-sm -mt-1 pointer-events-none'
      />

      {/* Optional tooltip hover label */}
      {name && (
        <span className='absolute -bottom-5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[11px] font-semibold text-secondary whitespace-nowrap bg-tertiary/90 px-2 py-0.5 rounded shadow pointer-events-none z-10'>
          {name}
        </span>
      )}
    </div>
  );
};

export default BallCanvas;
