import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const memories = [
  {
    title: "Your Radiant Smile",
    description: "The way your eyes light up when you laugh is the most beautiful sight.",
    image: "/Gemini_Generated_Image_e877kee877kee877.png",
    color: "bg-rose-50"
  },
  {
    title: "Endless Warmth",
    description: "Your hugs are the safest place in the world, filled with unconditional love.",
    image: "/Gemini_Generated_Image_rhbkqtrhbkqtrhbk (1).png",
    color: "bg-amber-50"
  },
  {
    title: "Strength & Grace",
    description: "You've taught me how to be brave and kind, all at once.",
    image: "/Gemini_Generated_Image_xo7quuxo7quuxo7q (1).png",
    color: "bg-emerald-50"
  }
];

export const Memories: React.FC = () => {
  return (
    <section className="py-32 px-4 relative z-10">
      <div className="max-w-5xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="font-display text-4xl md:text-5xl text-center mb-24 italic"
        >
          Beautiful Memories
        </motion.h2>

        <div className="space-y-40">
          {memories.map((memory, index) => (
            <MemoryCard key={index} memory={memory} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const MemoryCard: React.FC<{ memory: typeof memories[0]; index: number }> = ({ memory, index }) => {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity }}
      className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24`}
    >
      <div className="flex-1 relative">
        <motion.div
          style={{ y }}
          className="relative z-10 rounded-2xl overflow-hidden shadow-2xl aspect-[4/5]"
        >
          <img 
            src={memory.image} 
            alt={memory.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </motion.div>
        <div className={`absolute -inset-4 ${memory.color} rounded-2xl -z-10 transform rotate-3`} />
      </div>

      <div className="flex-1 text-center md:text-left">
        <h3 className="font-display text-3xl mb-4 text-[#4a3f35]">{memory.title}</h3>
        <p className="font-serif text-lg text-[#6b5b4e] leading-relaxed italic">
          {memory.description}
        </p>
      </div>
    </motion.div>
  );
};
