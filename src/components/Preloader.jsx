import React, { useEffect, useState } from 'react';
import { useLanguage } from '../LanguageContext';

const Preloader = () => {
  const { t } = useLanguage();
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
    <div className="fixed inset-0 z-[100] bg-[#fcfcf9] flex flex-col items-center justify-center animate-fade-out pointer-events-none" style={{ animationDelay: '2s' }}>
      <div className="relative flex flex-col items-center">
        <div className="w-24 h-24 mb-10 relative">
          <img src="/logo/logo-image.png" alt="Biruh Properties" className="w-full h-full object-contain animate-pulse" />
          <div className="absolute -inset-4 border-2 border-accent/20 rounded-full animate-spin-slow" />
        </div>
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black tracking-[0.3em] uppercase mb-1">Biruh <span className="text-accent">Properties</span></h2>
          <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">Sales & Tech Mastery</p>
        </div>

        <div className="w-48 h-1 bg-neutral-200 rounded-full mx-auto overflow-hidden">
          <div className="h-full bg-accent animate-grow-width" />
        </div>
        <p className="mt-4 text-[10px] text-neutral-400 font-bold uppercase tracking-widest">{t('hero.motto')}</p>
      </div>
    </div>
  );
};

export default Preloader;
