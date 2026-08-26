import React from 'react';
import { motion } from 'framer-motion';

/**
 * CreativeArrow - A sleek, luxury animated arrow indicator (e.g. ↗ or →)
 * with circular magnetic glow, hover translation, and gold/blue metallic accent.
 */
const CreativeArrow = ({
  type = 'diagonal', // 'diagonal' (↗) | 'right' (→) | 'circle' (circular button with arrow)
  size = 'md', // 'sm' | 'md' | 'lg'
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4 text-xs',
    md: 'w-5 h-5 text-sm',
    lg: 'w-7 h-7 text-base',
  }[size] || 'w-5 h-5 text-sm';

  if (type === 'circle') {
    return (
      <div
        className={`w-10 h-10 rounded-full border border-amber-500/40 bg-slate-900/80 backdrop-blur-md flex items-center justify-center text-amber-400 group-hover:border-amber-400 group-hover:bg-amber-500/20 group-hover:text-amber-300 transition-all duration-300 shadow-md ${className}`}
      >
        <span className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300 text-sm font-bold">
          ↗
        </span>
      </div>
    );
  }

  if (type === 'right') {
    return (
      <span className={`inline-flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 ${className}`}>
        <svg
          className={sizeClasses}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </span>
    );
  }

  // Default: diagonal ↗
  return (
    <span className={`inline-flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${className}`}>
      <svg
        className={sizeClasses}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 17L17 7M17 7H7M17 7V17" />
      </svg>
    </span>
  );
};

export default CreativeArrow;
