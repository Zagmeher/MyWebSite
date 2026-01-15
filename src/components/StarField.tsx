'use client';

import { motion } from 'framer-motion';

interface StarFieldProps {
  count?: number;
  className?: string;
}

// Particelle luminose con posizioni fisse
const particles = [
  { left: 5, top: 12, duration: 4, size: 2 },
  { left: 12, top: 35, duration: 5, size: 1.5 },
  { left: 18, top: 8, duration: 3.5, size: 2 },
  { left: 25, top: 55, duration: 4.5, size: 1.5 },
  { left: 32, top: 22, duration: 5.5, size: 2 },
  { left: 38, top: 68, duration: 4, size: 1.5 },
  { left: 45, top: 15, duration: 3.8, size: 2 },
  { left: 52, top: 42, duration: 5.2, size: 1.5 },
  { left: 58, top: 78, duration: 4.2, size: 2 },
  { left: 65, top: 28, duration: 5, size: 1.5 },
  { left: 72, top: 58, duration: 3.5, size: 2 },
  { left: 78, top: 5, duration: 4.8, size: 1.5 },
  { left: 85, top: 45, duration: 5.5, size: 2 },
  { left: 92, top: 72, duration: 4, size: 1.5 },
  { left: 8, top: 88, duration: 5.2, size: 2 },
  { left: 22, top: 75, duration: 3.8, size: 1.5 },
  { left: 35, top: 92, duration: 4.5, size: 2 },
  { left: 48, top: 62, duration: 5, size: 1.5 },
  { left: 62, top: 85, duration: 4.2, size: 2 },
  { left: 75, top: 95, duration: 3.5, size: 1.5 },
  { left: 88, top: 18, duration: 5.5, size: 2 },
  { left: 95, top: 52, duration: 4, size: 1.5 },
  { left: 3, top: 48, duration: 4.8, size: 2 },
  { left: 28, top: 3, duration: 5.2, size: 1.5 },
  { left: 55, top: 32, duration: 3.8, size: 2 },
  { left: 15, top: 60, duration: 4.5, size: 1.5 },
  { left: 42, top: 82, duration: 5, size: 2 },
  { left: 68, top: 38, duration: 4.2, size: 1.5 },
  { left: 82, top: 65, duration: 3.8, size: 2 },
  { left: 98, top: 25, duration: 5.5, size: 1.5 },
];

export default function StarField({ count = 25, className = '' }: StarFieldProps) {
  const dots = particles.slice(0, count);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`}>
      {dots.map((dot, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${dot.left}%`,
            top: `${dot.top}%`,
            width: dot.size,
            height: dot.size,
          }}
          animate={{
            opacity: [0.2, 0.7, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: dot.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  );
}
