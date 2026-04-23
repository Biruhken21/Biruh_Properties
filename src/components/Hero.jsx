import React from 'react';
import { useLanguage } from '../LanguageContext';

const Hero = () => {
  const { t, language } = useLanguage();

  return (
    <section id="home" className="relative h-auto min-h-[80vh] flex items-center justify-center overflow-hidden pt-40 pb-12 bg-[#fcfcf9]">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#fcfcf9]/70 z-10" />
        <img 
          src="/properties/get us/get us-kasanchis/get-as-main.png" 
          alt="Luxury Property" 
          className="w-full h-full object-cover animate-slow-zoom opacity-25"
        />
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-6 relative z-20 text-center">
        <div className="inline-block px-8 py-3 mb-10 border border-accent/20 rounded-full glass text-accent text-[12px] font-black uppercase tracking-[0.3em] animate-fade-in shadow-xl animate-float">
          {t('hero.motto')}
        </div>
        
        <h1 className="text-6xl md:text-9xl font-black mb-10 tracking-tighter leading-[0.9] animate-slide-up text-neutral-900 uppercase">
          {t('hero.title1')} <br />
          <span className="text-gradient">{t('hero.title2')}</span><br />
          <span className="text-neutral-900">{language === 'am' ? 'በ' : 'In '}</span>
          <span className="gold-gradient text-outline">{language === 'am' ? 'አዲስ አበባ' : 'Addis Ababa'}</span>
        </h1>
        
        <p className="max-w-3xl mx-auto text-xl md:text-2xl text-neutral-600 mb-16 animate-slide-up delay-100 font-medium leading-relaxed">
          {t('hero.description')}
        </p>
        
        <div className="flex flex-col items-center gap-12 animate-slide-up delay-200">
          {/* Main Action Buttons */}
          <div className="relative group">
             {/* Decorative ring around buttons */}
             <div className="absolute -inset-4 bg-accent/5 rounded-[3rem] blur-xl group-hover:bg-accent/10 transition-all duration-500" />
             
             <div className="relative flex flex-col md:flex-row items-center justify-center gap-6 p-2">
                <a href="#properties" className="w-full md:w-auto px-12 py-6 bg-black text-white font-black uppercase text-sm tracking-[0.2em] rounded-2xl hover:bg-neutral-800 transition-all shadow-2xl hover:-translate-y-1 active:scale-95">
                  {t('hero.viewProperties')}
                </a>
                <a href="#about" className="w-full md:w-auto px-12 py-6 bg-white border border-neutral-200 text-black font-black uppercase text-sm tracking-[0.2em] rounded-2xl hover:bg-neutral-50 transition-all shadow-lg hover:-translate-y-1 active:scale-95">
                  {t('hero.meetAgent')}
                </a>
             </div>
          </div>

          {/* Social Links Bar */}
          <div className="flex items-center gap-4 p-2 bg-white/50 backdrop-blur-md rounded-[2rem] border border-white shadow-xl">
            <a 
              href="https://www.facebook.com/share/1DsdJ9WSFg/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex items-center gap-3 pl-2 pr-6 py-2 bg-white rounded-full shadow-sm border border-neutral-100 transition-all hover:border-[#1877F2]/30 hover:shadow-md"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-neutral-50 rounded-full text-[#1877F2] group-hover:bg-[#1877F2] group-hover:text-white transition-all duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-8.74h-2.94v-3.411h2.94v-2.513c0-2.91 1.777-4.495 4.373-4.495 1.243 0 2.311.093 2.622.135v3.04l-1.799.001c-1.412 0-1.687.671-1.687 1.657v2.175h3.365l-.438 3.411h-2.927v8.74h6.066c.732 0 1.325-.593 1.325-1.325v-21.351c0-.732-.593-1.325-1.325-1.325z"/></svg>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 group-hover:text-[#1877F2] transition-colors">Facebook</span>
            </a>
            
            <a 
              href="https://vm.tiktok.com/ZS9NYKRUkVqbr-PKSVr/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex items-center gap-3 pl-2 pr-6 py-2 bg-white rounded-full shadow-sm border border-neutral-100 transition-all hover:border-black/30 hover:shadow-md"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-neutral-50 rounded-full text-black group-hover:bg-black group-hover:text-white transition-all duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.33-.74.52-1.13 1.39-1.11 2.29.02.61.27 1.2.68 1.65.62.7 1.59.98 2.5.83.99-.14 1.83-.93 2.14-1.89.02-.31.02-.62.02-.93-.02-4.16-.01-8.32-.01-12.47z"/></svg>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 group-hover:text-black transition-colors">TikTok</span>
            </a>
            
            <a 
              href="https://t.me/Biruhye24" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex items-center gap-3 pl-2 pr-6 py-2 bg-white rounded-full shadow-sm border border-neutral-100 transition-all hover:border-[#24A1DE]/30 hover:shadow-md"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-neutral-50 rounded-full text-[#24A1DE] group-hover:bg-[#24A1DE] group-hover:text-white transition-all duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 2c5.523 0 10 4.477 10 10s-4.477 10-10 10-10-4.477-10-10 4.477-10 10-10zm0 4.43c.121 0 .239.034.343.102l8.156 5.437c.214.143.341.38.341.631s-.127.488-.341.631l-8.156 5.437c-.104.068-.222.102-.343.102-.358 0-.643-.285-.643-.643v-11.054c0-.358.285-.643.643-.643z"/></svg>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 group-hover:text-[#24A1DE] transition-colors">Telegram</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
