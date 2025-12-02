import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const FooterSection: React.FC = () => {
  const socialLinks = [
    { icon: <Github size={20} />, href: "https://github.com/shrinath-ai", label: "GitHub" },
    { icon: <Linkedin size={20} />, href: "https://in.linkedin.com/in/shrinath-bhosale", label: "LinkedIn" },
    { icon: <Mail size={20} />, href: "mailto:shrinathbhosale.ai@gmail.com", label: "Email" },
  ];

  return (
    <footer className="relative z-10 pt-20 pb-8 border-t border-white/5 bg-black/40 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        <div className="mb-12">
          <h3 className="text-2xl font-display font-semibold text-white mb-2">Get In Touch</h3>
          <p className="text-slate-500 mb-8">Open to collaborations while the site builds.</p>
          
          <div className="flex justify-center gap-6">
            {socialLinks.map((link, idx) => (
              <motion.a
                key={idx}
                href={link.href}
                whileHover={{ scale: 1.1, color: '#00f0ff', textShadow: "0 0 8px rgb(0, 240, 255)" }}
                className="p-3 rounded-full bg-white/5 border border-white/10 text-slate-300 transition-all hover:border-cyber-blue hover:bg-cyber-blue/10"
                aria-label={link.label}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </div>

        <div className="w-full flex justify-center items-center text-xs text-slate-600 border-t border-white/5 pt-8">
          <p>&copy; 2025 Shrinath Bhosale. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;