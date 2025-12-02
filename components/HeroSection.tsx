import React from 'react';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  return (
    <section className="relative z-10 h-[100dvh] min-h-[600px] flex flex-col justify-center items-center px-6 text-center overflow-hidden">
      
      {/* Decorative Glow Behind */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyber-blue/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-4xl relative z-20"
      >
        <div className="mb-6 flex justify-center">
          <span className="px-3 py-1 rounded-full border border-cyber-blue/30 bg-cyber-blue/10 text-cyber-blue text-xs font-mono tracking-widest uppercase shadow-[0_0_10px_rgba(6,182,212,0.2)]">
            System Initialization
          </span>
        </div>

        <h1 className="font-display text-5xl md:text-6xl lg:text-8xl font-bold tracking-tight mb-6">
          <span className="block text-white">Future in</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue via-white to-cyber-purple text-glow">
            Progress.
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg md:text-xl lg:text-2xl text-slate-400 font-light tracking-wide max-w-2xl mx-auto mb-8"
        >
          Machine Learning <span className="text-cyber-blue mx-2">•</span> Deep Learning <span className="text-cyber-purple mx-2">•</span> Agentic AI
        </motion.p>
      </motion.div>

      {/* Futuristic Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-[10px] md:text-xs text-slate-500 uppercase tracking-widest">Scroll to Access</span>
        <div className="w-[1px] h-12 md:h-16 bg-gradient-to-b from-cyber-blue to-transparent" />
      </motion.div>
    </section>
  );
};

export default HeroSection;