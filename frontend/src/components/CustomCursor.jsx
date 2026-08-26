import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

/**
 * CustomCursor - Creative, modern magnetic 3D mouse cursor arrow with trailing glow,
 * dynamic element snapping, click ripple physics, and hover state text tags.
 */
const CustomCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  const [hoverText, setHoverText] = useState('');
  const [clicked, setClicked] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Smooth springs for trailing physics
  const springX = useSpring(-100, { stiffness: 400, damping: 28 });
  const springY = useSpring(-100, { stiffness: 400, damping: 28 });

  const trailingX = useSpring(-100, { stiffness: 150, damping: 20 });
  const trailingY = useSpring(-100, { stiffness: 150, damping: 20 });

  useEffect(() => {
    // Check if device supports touch to prevent custom cursor on mobile touchscreens
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const onMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      springX.set(e.clientX);
      springY.set(e.clientY);
      trailingX.set(e.clientX);
      trailingY.set(e.clientY);
    };

    const onMouseDown = () => setClicked(true);
    const onMouseUp = () => setClicked(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    // Attach hover listeners for interactive elements
    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, input, select, textarea, [data-cursor]');
      if (target) {
        setHovered(true);
        const customText = target.getAttribute('data-cursor');
        if (customText) {
          setHoverText(customText);
        } else if (target.tagName === 'A' || target.tagName === 'BUTTON') {
          setHoverText('');
        }
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target.closest('a, button, input, select, textarea, [data-cursor]');
      if (target) {
        setHovered(false);
        setHoverText('');
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, [springX, springY, trailingX, trailingY]);

  if (isMobile) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* 1. Outer Glowing Trailing Aura */}
      <motion.div
        className="fixed top-0 left-0 rounded-full bg-gradient-to-tr from-blue-500/30 via-purple-500/20 to-pink-500/30 blur-md border border-blue-400/30"
        style={{
          x: trailingX,
          y: trailingY,
          translateX: '-50%',
          translateY: '-50%',
          width: hovered ? 70 : 40,
          height: hovered ? 70 : 40,
        }}
        animate={{
          scale: clicked ? 0.7 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />

      {/* 2. Main 3D Magnetic Arrow Pointer Head */}
      <motion.div
        className="fixed top-0 left-0 flex items-center justify-center"
        style={{
          x: springX,
          y: springY,
          translateX: '-20%',
          translateY: '-20%',
        }}
        animate={{
          scale: clicked ? 0.8 : hovered ? 1.3 : 1,
          rotate: hovered ? 15 : 0,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        {/* Creative Neon 3D Arrow SVG Pointer */}
        <div className="relative transform-gpu drop-shadow-[0_0_12px_rgba(58,134,255,0.9)]">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transform -rotate-12"
          >
            <defs>
              <linearGradient id="cursorArrowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3A86FF" />
                <stop offset="50%" stopColor="#8338EC" />
                <stop offset="100%" stopColor="#FF007F" />
              </linearGradient>
              <filter id="cursorShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#070D1B" floodOpacity="0.8" />
              </filter>
            </defs>

            {/* 3D Arrow Polygon body */}
            <path
              d="M3 3L10.5 21L13.8 13.8L21 10.5L3 3Z"
              fill="url(#cursorArrowGrad)"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeLinejoin="round"
              filter="url(#cursorShadow)"
            />
          </svg>
        </div>

        {/* Hover Label Tag */}
        {hoverText && (
          <span className="absolute left-6 top-6 px-2.5 py-0.5 rounded-full bg-slate-900/90 border border-purple-500/60 text-[10px] font-extrabold text-white uppercase tracking-widest shadow-xl backdrop-blur-md font-display whitespace-nowrap">
            {hoverText}
          </span>
        )}
      </motion.div>
    </div>
  );
};

export default CustomCursor;
