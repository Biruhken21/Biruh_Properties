import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="relative h-auto min-h-[80vh] flex items-center justify-center overflow-hidden pt-40 pb-12 bg-[#fcfcf9]">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#fcfcf9]/70 z-10" />
        <img 
          src="/src/assets/properties/get us/get us-kasanchis/get-as-main.png" 
          alt="Luxury Property" 
          className="w-full h-full object-cover animate-slow-zoom opacity-25"
        />
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-6 relative z-20 text-center">
        <div className="inline-block px-5 py-2 mb-10 border border-accent/20 rounded-full glass text-accent text-[11px] font-black uppercase tracking-[0.5em] animate-fade-in shadow-xl animate-float">
          Elite Real State Marketing
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black mb-10 tracking-tighter leading-[0.95] animate-slide-up text-neutral-900 uppercase">
          Elevate Your <span className="text-gradient">Lifestyle</span><br />
          In <span className="gold-gradient text-outline">Addis Ababa</span>
        </h1>
        
        <p className="max-w-3xl mx-auto text-xl md:text-2xl text-neutral-600 mb-14 animate-slide-up delay-100 font-medium leading-relaxed">
          The premier destination to connect with Ethiopia’s leading real state owners. 
          From luxury villas to modern apartments, discover every category of premium living in one professional space. 
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 animate-slide-up delay-200">
          <a href="#properties" className="w-full md:w-auto px-10 py-5 bg-black text-white font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-neutral-800 transition-all shadow-2xl hover:-translate-y-1">
            View Properties
          </a>
          <a href="#about" className="w-full md:w-auto px-10 py-5 bg-[#f6f5ed] border border-neutral-200 text-black font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-neutral-100 transition-all shadow-sm hover:-translate-y-1">
            Meet Your Agent
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
