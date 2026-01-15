'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import StarField from './StarField';

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [profileImage, setProfileImage] = useState('/images/Angelo.jpg');
  const [heroContent, setHeroContent] = useState({
    titolo: 'Full Stack Developer & IT Specialist',
    descrizione: 'Perito informatico con solida esperienza in ambito sistemistico e help desk, unita a competenze trasversali in programmazione e sviluppo full stack. Approccio metodico e orientato all\'efficienza, sia lato hardware che software.'
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // Carica l'immagine profilo dal database
    const loadProfileImage = async () => {
      try {
        const res = await fetch('/api/admin/profilo');
        if (res.ok) {
          const data = await res.json();
          if (data && data.path) {
            setProfileImage(data.path);
          }
        }
      } catch (error) {
        console.error('Errore caricamento immagine profilo:', error);
      }
    };
    loadProfileImage();
  }, []);

  useEffect(() => {
    // Carica il contenuto hero dal database
    const loadHeroContent = async () => {
      try {
        const res = await fetch('/api/admin/hero');
        if (res.ok) {
          const data = await res.json();
          if (data && data.titolo && data.descrizione) {
            setHeroContent({
              titolo: data.titolo,
              descrizione: data.descrizione
            });
          }
        }
      } catch (error) {
        console.error('Errore caricamento hero content:', error);
      }
    };
    loadHeroContent();
  }, []);

  return (
    <section id="chisono" className="pt-20 pb-8 relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800">
      {/* Star field background */}
      <StarField count={20} />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient orbs */}
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl animate-pulse"
          style={{ transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)` }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"
          style={{ transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)`, animationDelay: '1s' }}
        />
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/10 rounded-full blur-3xl"
        />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
        
        {/* Floating particles - posizioni fisse per evitare hydration mismatch */}
        {[
          { left: 5, top: 10, duration: 3.2, delay: 0.1 },
          { left: 15, top: 80, duration: 4.1, delay: 1.5 },
          { left: 25, top: 30, duration: 3.8, delay: 0.8 },
          { left: 35, top: 60, duration: 4.5, delay: 1.2 },
          { left: 45, top: 20, duration: 3.5, delay: 0.3 },
          { left: 55, top: 90, duration: 4.2, delay: 1.8 },
          { left: 65, top: 45, duration: 3.9, delay: 0.6 },
          { left: 75, top: 70, duration: 4.0, delay: 1.0 },
          { left: 85, top: 15, duration: 3.3, delay: 0.4 },
          { left: 95, top: 55, duration: 4.3, delay: 1.6 },
          { left: 10, top: 40, duration: 3.6, delay: 0.9 },
          { left: 20, top: 75, duration: 4.4, delay: 1.4 },
          { left: 30, top: 5, duration: 3.4, delay: 0.2 },
          { left: 40, top: 85, duration: 4.6, delay: 1.7 },
          { left: 50, top: 35, duration: 3.7, delay: 0.5 },
          { left: 60, top: 65, duration: 4.1, delay: 1.1 },
          { left: 70, top: 25, duration: 3.9, delay: 0.7 },
          { left: 80, top: 95, duration: 4.2, delay: 1.3 },
          { left: 90, top: 50, duration: 3.5, delay: 0.0 },
          { left: 98, top: 8, duration: 4.0, delay: 1.9 },
        ].map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-amber-400/50 rounded-full"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 text-center lg:text-left max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm px-5 py-2.5 rounded-full mb-8 border border-white/10"
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm md:text-base text-gray-300 font-medium">Disponibile per collaborazioni</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-2"
            >
              <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                Angelo
              </span>
              <br />
              <span className="text-white">Iandolo</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg md:text-xl lg:text-2xl text-amber-400/80 mb-3 font-semibold"
            >
              {heroContent.titolo}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-base md:text-lg text-gray-400 mb-6 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              {heroContent.descrizione}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <a
                href="#contatti"
                className="group relative overflow-hidden bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-base md:text-lg shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Contattami
                  <svg className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
              
              <a
                href="#portfolio"
                className="group px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-base md:text-lg border-2 border-white/20 text-white hover:border-amber-400/50 hover:bg-white/5 transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  Vedi progetti
                  <svg className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </span>
              </a>
            </motion.div>

            {/* Tech stack badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-6 flex flex-wrap gap-2.5 md:gap-3 justify-center lg:justify-start"
            >
              {['Next.js', 'React', 'TypeScript', 'PHP', 'SQL', 'Java'].map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 + i * 0.1 }}
                  className="px-3 md:px-4 py-1.5 md:py-2 bg-white/5 backdrop-blur-sm rounded-lg text-xs md:text-sm text-gray-400 border border-white/10 hover:border-amber-500/30 hover:text-amber-400 transition-all cursor-default font-medium"
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex-shrink-0"
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-500 via-orange-500 to-purple-500 rounded-full blur-2xl opacity-30 animate-pulse" />
              
              {/* Rotating border */}
              <motion.div
                className="absolute -inset-2 rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-purple-500"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              />
              
              {/* Inner border */}
              <div className="absolute -inset-1 rounded-full bg-slate-900" />
              
              {/* Image container */}
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden ring-4 ring-slate-800">
                <Image
                  src={profileImage}
                  alt="Angelo Iandolo"
                  fill
                  className="object-cover"
                  priority
                  key={profileImage}
                />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-4 top-10 bg-slate-800/90 backdrop-blur-sm p-3 rounded-xl shadow-xl border border-white/10"
              >
                <span className="text-2xl">🚀</span>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -left-4 bottom-20 bg-slate-800/90 backdrop-blur-sm p-3 rounded-xl shadow-xl border border-white/10"
              >
                <span className="text-2xl">💻</span>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                className="absolute right-0 bottom-0 bg-slate-800/90 backdrop-blur-sm p-3 rounded-xl shadow-xl border border-white/10"
              >
                <span className="text-2xl">🔧</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator - posizionato sotto il contenuto */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center mt-12 pb-16"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center text-amber-500"
          >
            <span className="text-sm mb-2">Scorri</span>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </div>

      {/* Section divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-16 text-slate-800" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" fill="currentColor"></path>
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" fill="currentColor"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="currentColor"></path>
        </svg>
      </div>
    </section>
  );
}
