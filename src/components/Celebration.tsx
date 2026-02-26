import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Cake as CakeIcon, Music } from 'lucide-react';

export const Celebration: React.FC = () => {
  const [isCelebrated, setIsCelebrated] = useState(false);

  const handleCelebrate = () => {
    setIsCelebrated(true);
    
    // Fireworks effect
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <section className="py-32 px-4 text-center relative z-10">
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {!isCelebrated ? (
            <motion.div
              key="pre-celebration"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              <h2 className="font-display text-4xl md:text-5xl italic">Ready to Celebrate?</h2>
              
              <div className="relative inline-block">
                <motion.div
                  animate={{ 
                    rotate: [0, -5, 5, -5, 0],
                    y: [0, -10, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="cursor-pointer"
                  onClick={handleCelebrate}
                >
                  <div className="w-48 h-48 bg-rose-100 rounded-full flex items-center justify-center shadow-xl border-4 border-white relative group">
                    <CakeIcon className="w-24 h-24 text-rose-400 group-hover:scale-110 transition-transform" />
                    <div className="absolute -top-4 -right-4 bg-amber-400 text-white p-2 rounded-full animate-bounce">
                      <Music className="w-6 h-6" />
                    </div>
                  </div>
                </motion.div>
              </div>

              <p className="font-serif text-xl italic text-[#6b5b4e]">Click the cake to start the party!</p>
            </motion.div>
          ) : (
            <motion.div
              key="post-celebration"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-12"
            >
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-8xl md:text-9xl mb-8"
              >
                🎂
              </motion.div>

              <h2 className="font-display text-6xl md:text-8xl font-bold text-rose-700 text-glow">
                Happy Birthday!
              </h2>

              <div className="space-y-6">
                <p className="font-serif text-2xl md:text-3xl italic text-[#643810]">
                  "Wishing you a year filled with as much love as you give."
                </p>
                <p className="font-display text-4xl md:text-5xl text-rose-600 italic">
                  Love you forever, Mom ❤️
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 }
                  });
                }}
                className="px-10 py-4 bg-rose-400 text-white rounded-full font-bold shadow-xl hover:bg-rose-500 transition-colors"
              >
                More Confetti! 🎉
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
