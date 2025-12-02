import React from 'react';
import { motion } from 'framer-motion';

const AboutTeaser: React.FC = () => {
  return (
    <section className="relative z-10 py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            Architecting <span className="text-cyber-blue">Intelligence</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            I am a Data Scientist and AI Engineer specializing in turning complex datasets into actionable insights. 
            My work bridges the gap between theoretical machine learning and scalable, real-world AI applications.
          </p>
          
          <div className="flex flex-wrap gap-4">
            {['SQL', 'Python', 'Statistics', 'ML', 'DL', 'Agentic AI'].map((tag, i) => (
              <span key={i} className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-cyber-blue font-mono hover:bg-cyber-blue/10 transition-colors cursor-default">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-12 p-6 border-l-2 border-cyber-purple bg-gradient-to-r from-cyber-purple/5 to-transparent">
             <p className="text-slate-300 italic">"The best way to predict the future is to create it."</p>
          </div>
        </motion.div>

        {/* AI Brain Visual */}
        <div className="relative flex justify-center items-center h-[400px]">
           {/* Center Core */}
           <motion.div 
             animate={{ scale: [1, 1.1, 1] }}
             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
             className="w-24 h-24 bg-gradient-to-br from-cyber-blue to-cyber-purple rounded-full blur-md absolute z-10 opacity-80"
           />
           <div className="w-20 h-20 bg-white rounded-full absolute z-20 mix-blend-overlay" />

           {/* Orbiting Rings */}
           {[0, 60, 120].map((deg, i) => (
             <motion.div
               key={i}
               className="absolute w-64 h-64 border border-cyber-blue/30 rounded-full"
               style={{ rotateX: 60, rotateY: 30, rotateZ: deg }}
               animate={{ rotateZ: [deg, deg + 360] }}
               transition={{ duration: 10 + i * 2, repeat: Infinity, ease: "linear" }}
             >
                <div className="w-2 h-2 bg-white rounded-full absolute top-0 left-1/2 -translate-x-1/2 shadow-[0_0_10px_#fff]" />
             </motion.div>
           ))}
           
           {/* Outer Glow */}
           <div className="absolute w-[400px] h-[400px] bg-cyber-purple/10 rounded-full blur-3xl -z-10" />
        </div>

      </div>
    </section>
  );
};

export default AboutTeaser;