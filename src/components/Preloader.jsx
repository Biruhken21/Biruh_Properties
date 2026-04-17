import React, { useEffect, useState } from 'react';

const Preloader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial asset loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-[#fcfcf9] flex flex-col items-center justify-center">
      <div className="relative">
        {/* Animated Rings */}
        <div className="absolute inset-0 w-32 h-32 border-4 border-accent/10 rounded-full animate-ping" />
        <div className="absolute inset-0 w-32 h-32 border-4 border-accent/20 rounded-full animate-pulse delay-75" />
        
        {/* Central Logo 'B' */}
        <div className="w-32 h-32 bg-black rounded-[2.5rem] flex items-center justify-center relative z-10 shadow-2xl animate-float">
          <span className="text-6xl font-black text-accent">B</span>
        </div>
      </div>
      
      <div className="mt-12 text-center">
        <h2 className="text-xl font-black tracking-[0.5em] text-neutral-900 uppercase animate-fade-in mb-2">
          Biruh <span className="text-accent underline decoration-stone-200">Properties</span>
        </h2>
        <div className="w-48 h-1 bg-neutral-200 rounded-full mx-auto overflow-hidden">
          <div className="h-full bg-accent animate-grow-width" />
        </div>
        <p className="mt-4 text-[10px] text-neutral-400 font-bold uppercase tracking-widest">Elite Real State Marketing</p>
      </div>
    </div>
  );
};

export default Preloader;
