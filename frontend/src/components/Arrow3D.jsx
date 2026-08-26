import React from 'react';
import { motion } from 'framer-motion';

/**
 * Arrow3D - A premium, modern 3D floating gradient arrow graphic
 * with depth layering, ambient lighting reflections, and float animations.
 */
const Arrow3D = ({
  size = 'md', // 'sm' | 'md' | 'lg' | 'xl'
  direction = 'up-right', // 'up-right' | 'up' | 'right' | 'down-right'
  className = '',
  animated = true,
  glow = true,
}) => {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-36 h-36',
  }[size] || 'w-16 h-16';

  const rotationMap = {
    'up-right': '-rotate-45',
    'up': '-rotate-90',
    'right': 'rotate-0',
    'down-right': 'rotate-45',
  };

  const rotation = rotationMap[direction] || '-rotate-45';

  const motionProps = animated
    ? {
        animate: {
          y: [0, -10, 0],
          rotateZ: [0, 2, 0],
          scale: [1, 1.03, 1],
        },
        transition: {
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      }
    : {};

  return (
    <motion.div
      {...motionProps}
      className={`relative inline-block perspective-1000 ${className}`}
    >
      {/* Glow aura */}
      {glow && (
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full blur-xl opacity-60 animate-pulse" />
      )}

      {/* 3D Container with Perspective Transform */}
      <div
        className={`relative ${sizeClasses} ${rotation} transition-transform duration-500 transform-gpu`}
        style={{
          transformStyle: 'preserve-3d',
          transform: 'rotateX(20deg) rotateY(-15deg) translateZ(10px)',
        }}
      >
        {/* Layer 1: Dark Shadow Base (Extrusion depth) */}
        <div
          className="absolute inset-0 rounded-2xl bg-[#050B18] border border-blue-900/40 shadow-2xl"
          style={{ transform: 'translateZ(-16px) translateY(8px)' }}
        />

        {/* Layer 2: Mid-Extrusion Bevel (3D Thickness) */}
        <div
          className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-blue-900 via-indigo-950 to-purple-900"
          style={{ transform: 'translateZ(-8px) translateY(4px)' }}
        />

        {/* Layer 3: Top Glass Face with Neon Gradients */}
        <div
          className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-600 p-[2px] shadow-glow-blue"
          style={{ transform: 'translateZ(0px)' }}
        >
          <div className="w-full h-full rounded-2xl bg-slate-900/90 backdrop-blur-md flex items-center justify-center p-2 relative overflow-hidden">
            {/* Top Gloss Reflection Highlight */}
            <div className="absolute -top-6 -left-6 w-16 h-16 bg-white/20 rounded-full blur-md" />

            {/* 3D Arrow Head & Shaft SVG */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full drop-shadow-[0_4px_12px_rgba(58,134,255,0.8)]"
            >
              <defs>
                <linearGradient id="arrow3dGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="50%" stopColor="#A78BFA" />
                  <stop offset="100%" stopColor="#F472B6" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              
              {/* Thick 3D Arrow Shaft */}
              <path
                d="M5 12H19M19 12L13 6M19 12L13 18"
                stroke="url(#arrow3dGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#glow)"
              />
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Arrow3D;
