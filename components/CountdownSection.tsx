import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const CountdownSection: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const ref = useRef(null);
  // Changed margin to amount: 0.3. The animation triggers only when 30% of the element is visible.
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;

    // Simulate loading progress
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 87) {
            clearInterval(timer);
            return 87; // Stuck at 87% for effect
        }
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [isInView]);

  return (
    <section ref={ref} className="relative z-10 py-20 px-6 flex justify-center items-center">
      <div className="w-full max-w-xl glass-panel p-8 rounded-2xl shadow-2xl border-t border-cyber-blue/20">
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-xl font-display text-white">Version 1.0 Launch Sequence</h3>
          <span className="font-mono text-cyber-accent text-2xl font-bold">{progress}%</span>
        </div>
        
        <div className="relative h-4 bg-slate-800 rounded-full overflow-hidden">
          {/* Animated Bar */}
          <motion.div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyber-blue to-cyber-purple"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear", duration: 0.1 }}
          />
          {/* Shine effect on bar */}
          <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.2),transparent)] animate-[pulse_2s_infinite]" />
        </div>

        <div className="mt-4 flex justify-between text-xs font-mono text-slate-500">
          <span>STATUS: TRAINING MODELS</span>
          <span className="animate-pulse text-cyber-blue">COMPILING ASSETS...</span>
        </div>
      </div>
    </section>
  );
};

export default CountdownSection;