import React, { useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';

/**
 * CursorTrail - A zero-error, 100% lightweight ambient glowing light aura
 * that smoothly floats behind the custom mouse cursor arrow.
 */
const CursorTrail = () => {
  const springX = useSpring(-100, { stiffness: 120, damping: 18 });
  const springY = useSpring(-100, { stiffness: 120, damping: 18 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      springX.set(e.clientX);
      springY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [springX, springY]);

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-40 w-12 h-12 rounded-full bg-gradient-to-tr from-blue-500/25 via-purple-500/20 to-amber-500/25 blur-md"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    />
  );
};

export default CursorTrail;
