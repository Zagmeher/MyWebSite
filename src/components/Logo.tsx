'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface LogoProps {
  className?: string;
  location?: 'navbar' | 'footer';
  animated?: boolean;
}

export default function Logo({ className = '', location = 'navbar', animated = true }: LogoProps) {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [size, setSize] = useState(48);

  useEffect(() => {
    loadLogo();
  }, [location]);

  const loadLogo = async () => {
    try {
      const res = await fetch('/api/admin/logo');
      if (res.ok) {
        const data = await res.json();
        if (data && data.url) {
          setLogoUrl(data.url);
        }
        // Imposta la dimensione in base alla location
        if (location === 'navbar') {
          setSize(data.sizeNavbar || 48);
        } else {
          setSize(data.sizeFooter || 48);
        }
      }
    } catch (error) {
      console.error('Errore caricamento logo:', error);
    }
    setLoading(false);
  };

  const Wrapper = animated ? motion.div : 'div';
  const wrapperProps = animated ? {
    whileHover: { scale: 1.1, rotate: 5 },
    whileTap: { scale: 0.95 },
  } : {};

  // Se c'è un logo caricato dal database, mostralo
  if (!loading && logoUrl) {
    return (
      <Wrapper
        {...wrapperProps}
        className={`rounded-xl overflow-hidden shadow-lg shadow-amber-500/30 group-hover:shadow-amber-500/50 transition-shadow ${className}`}
        style={{ width: size, height: size }}
      >
        <Image
          src={logoUrl}
          alt="Logo"
          width={size}
          height={size}
          className="w-full h-full object-cover"
          unoptimized
        />
      </Wrapper>
    );
  }

  // Fallback: logo SVG con AI e lampadina
  return (
    <Wrapper
      {...wrapperProps}
      className={`bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:shadow-amber-500/50 transition-shadow relative overflow-hidden ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Logo SVG */}
      <svg 
        viewBox="0 0 48 48" 
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Glow filter for the bulb */}
        <defs>
          <filter id="bulbGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Letter A - rounded, smaller */}
        <text 
          x="8" 
          y="34" 
          fontFamily="'Nunito', 'Varela Round', 'Comic Sans MS', sans-serif"
          fontSize="22"
          fontWeight="800"
          fill="#fefce8"
          style={{ letterSpacing: '1px' }}
        >
          A
        </text>
        
        {/* Letter I - rounded, smaller */}
        <text 
          x="28" 
          y="34" 
          fontFamily="'Nunito', 'Varela Round', 'Comic Sans MS', sans-serif"
          fontSize="22"
          fontWeight="800"
          fill="#fefce8"
        >
          I
        </text>
        
        {/* Light bulb on top of I - positioned higher */}
        <g filter="url(#bulbGlow)">
          {/* Ambient glow */}
          <circle 
            cx="33" 
            cy="5" 
            r="6" 
            fill="#fef08a" 
            opacity="0.4"
          />
          {/* Bulb glass */}
          <ellipse 
            cx="33" 
            cy="5" 
            rx="4" 
            ry="4.5" 
            fill="#fef9c3"
          />
          {/* Inner bright core */}
          <ellipse 
            cx="33" 
            cy="4" 
            rx="2" 
            ry="2" 
            fill="#ffffff"
            opacity="0.9"
          />
          {/* Bulb base */}
          <rect 
            x="30.5" 
            y="8.5" 
            width="5" 
            height="2" 
            rx="0.5"
            fill="#d4d4d8"
          />
        </g>
        
        {/* Small light rays - adjusted position */}
        <g stroke="#fef9c3" strokeWidth="1" strokeLinecap="round" opacity="0.6">
          <line x1="33" y1="-2" x2="33" y2="0" />
          <line x1="39" y1="2" x2="41" y2="1" />
          <line x1="39" y1="8" x2="41" y2="9" />
          <line x1="27" y1="2" x2="25" y2="1" />
          <line x1="27" y1="8" x2="25" y2="9" />
        </g>
      </svg>
    </Wrapper>
  );
}
