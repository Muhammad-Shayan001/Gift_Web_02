import React from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, Image as ImageIcon, Mail, PartyPopper } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: 'memories' | 'letter' | 'celebrate') => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="inline-block mb-6"
        >
          <Heart className="w-12 h-12 text-rose-500 fill-rose-500/20" />
        </motion.div>
        
        <h1 className="font-display text-6xl md:text-8xl font-bold text-[#4a3f35] mb-6 tracking-tight leading-tight">
          Happy Birthday, <br />
          <span className="text-rose-500 italic font-serif">Mom</span> ❤️
        </h1>
        
        <p className="font-serif text-xl md:text-2xl text-[#6b5b4e] max-w-2xl mx-auto mb-12 leading-relaxed italic">
          "You are the heart of our family and the light of my life."
        </p>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          <ActionButton 
            onClick={() => onNavigate('memories')} 
            label="View Memories" 
            icon={<ImageIcon className="w-4 h-4" />} 
          />
          <ActionButton 
            onClick={() => onNavigate('letter')} 
            label="Open Birthday Letter" 
            icon={<Mail className="w-4 h-4" />} 
          />
          <ActionButton 
            onClick={() => onNavigate('celebrate')} 
            label="Celebrate Together" 
            icon={<PartyPopper className="w-4 h-4" />} 
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-px h-16 bg-gradient-to-b from-rose-300 to-transparent" />
      </motion.div>
    </section>
  );
};

const ActionButton: React.FC<{ onClick: () => void; label: string; icon?: React.ReactNode }> = ({ onClick, label, icon }) => (
  <motion.button
    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.6)' }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className="px-6 py-3 bg-white/40 backdrop-blur-md border border-rose-200 rounded-full text-rose-600 font-medium shadow-lg hover:shadow-rose-200/50 transition-all flex items-center gap-2 group text-sm md:text-base"
  >
    {icon}
    {label}
  </motion.button>
);
