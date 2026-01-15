'use client';

import { useState, useEffect } from 'react';

interface MainContentProps {
  children: React.ReactNode;
}

export default function MainContent({ children }: MainContentProps) {
  const [navbarHeight, setNavbarHeight] = useState(80); // Default h-20 = 80px

  useEffect(() => {
    const loadNavbarHeight = async () => {
      try {
        const res = await fetch('/api/admin/logo');
        if (res.ok) {
          const data = await res.json();
          const logoSize = data.sizeNavbar || 48;
          // Altezza navbar = logo + 32px di padding
          setNavbarHeight(logoSize + 32);
        }
      } catch (error) {
        console.error('Errore caricamento dimensione navbar:', error);
      }
    };
    loadNavbarHeight();
  }, []);

  return (
    <>
      {/* Separatore ambrato tra navbar e body - posizione dinamica */}
      <div 
        className="fixed left-0 right-0 z-40 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-60"
        style={{ top: navbarHeight }}
      />
      {/* Main content con padding-top dinamico per non essere coperto dalla navbar */}
      <main 
        className="min-h-screen"
        style={{ paddingTop: navbarHeight }}
      >
        {children}
      </main>
    </>
  );
}
