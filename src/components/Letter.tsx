import React from 'react';
import { motion } from 'motion/react';
import { MailOpen } from 'lucide-react';

export const BirthdayLetter: React.FC = () => {
  return (
    <section className="py-32 px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="max-w-3xl mx-auto glass p-8 md:p-16 rounded-[2rem] relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-rose-300 via-rose-500 to-rose-300" />
        
        <div className="flex justify-center mb-8">
          <MailOpen className="w-10 h-10 text-rose-400" />
        </div>

        <div className=" space-y-6 font-serif text-lg md:text-xl text-[#522801] leading-relaxed italic text-center">
          <p>Dearest Mom,</p>
          
          <p>
            Words could never truly capture the depth of my gratitude for everything you are. 
            You are the silent strength behind our smiles, the gentle hand that guides us, 
            and the heart that loves without limits.
          </p>

          <p>
            Your grace in the face of challenges and your unwavering kindness have been 
            the greatest lessons of my life. Thank you for being my first teacher, 
            my forever friend, and my greatest inspiration.
          </p>

          <p>
            May your day be as radiant as your spirit, and may the year ahead bring you 
            as much joy as you bring to everyone around you.
          </p>

          <p className="pt-8 font-display text-2xl">
            With all my love, <br />
            <span className="text-rose-500">Always Yours ❤️</span>
          </p>
        </div>

        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-rose-100/50 rounded-full blur-3xl" />
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber-100/50 rounded-full blur-3xl" />
      </motion.div>
    </section>
  );
};
