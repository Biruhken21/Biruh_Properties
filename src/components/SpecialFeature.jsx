import React from 'react';

const SpecialFeature = () => {
  return (
    <section className="py-16 bg-[#f6f5ed] text-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
            <div className="relative rounded-[40px] overflow-hidden shadow-2xl leading-[0]">
              <img 
                src="/properties/jambo/jambo-kasanchis/general overview.png" 
                alt="Jambo ARO Plaza" 
                loading="lazy"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-10">
                <div className="text-white">
                  <span className="bg-accent text-black px-4 py-1 rounded-full text-sm font-black uppercase">Mixed-Use Landmark</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h4 className="text-accent font-black uppercase tracking-widest mb-6">Signature Development</h4>
            <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-tight">
              Jambo ARO Plaza <br />
              <span className="text-neutral-400">Kazanchis Core</span>
            </h2>
            
            <p className="text-xl text-neutral-600 mb-10 leading-relaxed">
              Rising 16 floors in the heart of the business district, Jambo ARO Plaza 
              seamlessly integrates luxury residential living with executive offices 
              and premium retail spaces. Located steps away from the UN ECA.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div className="p-6 bg-[#fcfcf9] rounded-3xl border border-neutral-100">
                <span className="block text-4xl font-black mb-2">16</span>
                <span className="text-sm font-bold uppercase tracking-widest text-neutral-400">Mixed-Use Floors</span>
              </div>
              <div className="p-6 bg-[#fcfcf9] rounded-3xl border border-neutral-100">
                <span className="block text-4xl font-black mb-2">2148</span>
                <span className="text-sm font-bold uppercase tracking-widest text-neutral-400">SQM Plot Area</span>
              </div>
            </div>
            
            <a href="#contact" className="inline-flex items-center gap-4 px-10 py-5 bg-black text-white font-bold rounded-2xl hover:bg-neutral-800 transition-all shadow-2xl">
              Inquire About Jambo ARO
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SpecialFeature;
