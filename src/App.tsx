import React, { useRef } from 'react';
import { ParticleBackground, FloatingElements } from './components/Background';
import { Hero } from './components/Hero';
import { Memories } from './components/Memories';
import { BirthdayLetter } from './components/Letter';
import { Celebration } from './components/Celebration';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const memoriesRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);
  const celebrateRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleNavigate = (section: 'memories' | 'letter' | 'celebrate') => {
    const refs = {
      memories: memoriesRef,
      letter: letterRef,
      celebrate: celebrateRef
    };
    refs[section].current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="relative min-h-screen">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-rose-300 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Background Elements */}
      <ParticleBackground />
      <FloatingElements />

      {/* Content Sections */}
      <Hero onNavigate={handleNavigate} />
      
      <div ref={memoriesRef}>
        <Memories />
      </div>

      <div ref={letterRef}>
        <BirthdayLetter />
      </div>

      <div ref={celebrateRef}>
        <Celebration />
      </div>

      {/* Footer */}
      <footer className="py-12 text-center relative z-10 border-t border-rose-100/50">
        <p className="font-serif italic text-rose-400/60">
          Made with love for the best Mom in the world
        </p>
      </footer>
    </main>
  );
}
