import React from 'react';
import ParticleBackground from './components/ParticleBackground';
import HeroSection from './components/HeroSection';
import CountdownSection from './components/CountdownSection';
import AboutTeaser from './components/AboutTeaser';
import FooterSection from './components/FooterSection';

function App() {
  return (
    <div className="relative min-h-screen bg-cyber-black text-slate-200 selection:bg-cyber-blue/30 selection:text-cyber-accent">
      <ParticleBackground />
      
      <main className="relative">
        <HeroSection />
        <CountdownSection />
        <AboutTeaser />
      </main>
      
      <FooterSection />
      
      {/* Decorative overlaid scanlines (optional retro-futuristic touch) */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDIiLz4KPC9zdmc+')] opacity-20 mix-blend-overlay"></div>
    </div>
  );
}

export default App;