import React from 'react';

const Footer = () => {
  return (
    <footer className="py-20 bg-neutral-900 text-white border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-start">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-accent rounded flex items-center justify-center font-bold text-black text-sm">
                B
              </div>
              <span className="text-xl font-black tracking-tighter text-white">
                Biruh <span className="text-accent">Properties</span>
              </span>
            </div>
            <p className="text-neutral-400 text-sm max-w-xs leading-relaxed">
              Premium real state marketing services in Addis Ababa. 
              Bridging the gap between luxury property owners and high-end clients with dual expertise in sales and technology.
            </p>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/40 mb-2">Navigation</h4>
            <a href="#home" className="text-sm font-bold text-neutral-400 hover:text-accent transition-colors">Home</a>
            <a href="#properties" className="text-sm font-bold text-neutral-400 hover:text-accent transition-colors">Real States</a>
            <a href="#about" className="text-sm font-bold text-neutral-400 hover:text-accent transition-colors">About Me</a>
            <a href="#contact" className="text-sm font-bold text-neutral-400 hover:text-accent transition-colors">Contact</a>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/40 mb-2">Connect</h4>
            <p className="text-sm text-neutral-400">📞 <span className="text-white font-bold ml-2">+251 946038646</span></p>
            <p className="text-sm text-neutral-400">✉️ <span className="text-white font-bold ml-2 text-[10px] md:text-sm">biruhpropertiesinfo@gmail.com</span></p>
            <p className="text-sm text-neutral-400">📍 <span className="text-white font-bold ml-2">Bole, Alemnesh Plaza, 12th Floor</span></p>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-neutral-500 text-xs font-medium">© 2026 Biruh Properties. All rights reserved.</p>
          <div className="flex flex-col items-center md:items-end">
            <p className="text-accent text-xs font-bold uppercase tracking-widest mb-1">Powered by Aloha Real State</p>
            <p className="text-[10px] text-neutral-600 font-bold uppercase tracking-[0.2em]">Addis Ababa, Ethiopia</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
