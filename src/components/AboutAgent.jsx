import React from 'react';
import { useLanguage } from '../LanguageContext';

const AboutAgent = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 bg-[#fcfcf9] overflow-hidden relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-accent/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-accent/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-stretch gap-16 lg:gap-24">
          
          {/* Text Content */}
          <div className="lg:w-3/5 flex flex-col justify-center">
            <div className="inline-flex items-center gap-3 mb-8">
              <span className="w-10 h-[1px] bg-accent"></span>
              <h4 className="text-accent font-black uppercase tracking-[0.3em] text-xs">{t('about.tag')}</h4>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-[1.1] text-neutral-900">
              {t('about.title1')} <span className="text-accent">{t('about.title2')}</span> <br />
              {t('about.title3')}
            </h2>
            
            <div className="prose prose-lg text-neutral-600 max-w-2xl">
              <p className="text-xl leading-relaxed mb-8 font-medium">
                {t('about.p1')}
              </p>
              
              <p className="mb-10 leading-relaxed">
                {t('about.p2')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="p-8 bg-white rounded-3xl border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h4 className="text-lg font-black text-neutral-900 mb-2 uppercase tracking-tight">{t('about.consultant')}</h4>
                <p className="text-sm text-neutral-500 font-medium leading-relaxed">{t('about.consultantDesc')}</p>
              </div>

              <div className="p-8 bg-white rounded-3xl border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h4 className="text-lg font-black text-neutral-900 mb-2 uppercase tracking-tight">{t('about.software')}</h4>
                <p className="text-sm text-neutral-500 font-medium leading-relaxed">{t('about.softwareDesc')}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 p-6 bg-[#f6f5ed] rounded-3xl border border-neutral-200/50">
              <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg border-2 border-white">
                <img src="/logo/logo-image.png" alt="Biruh" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-sm font-black text-neutral-900 uppercase tracking-widest">Biruh Properties</p>
                <p className="text-xs text-accent font-bold uppercase tracking-widest">Real Estate Sales & Software Solutions</p>
              </div>
            </div>
          </div>

          {/* Visual Content */}
          <div className="lg:w-2/5 relative flex items-center justify-center">
            <div className="relative w-full aspect-[4/5] bg-neutral-900 rounded-[3rem] md:rounded-[5rem] overflow-hidden shadow-2xl group">
               <img 
                 src="/properties/enyi/enyi-villa-gemo2/stella-village-gemo 2-main.png" 
                 alt="Professional Context" 
                 loading="lazy"
                 className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
               <div className="absolute bottom-12 left-12 right-12 text-white">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="px-3 py-1 bg-accent text-black text-[10px] font-black uppercase rounded-full">Expertise</div>
                    <div className="text-xs font-bold text-neutral-400">Addis Ababa, ET</div>
                  </div>
                  <h3 className="text-4xl font-black tracking-tighter leading-none mb-4">Bridging Markets <br/>Through Tech</h3>
                  <p className="text-neutral-400 text-sm font-medium italic">"{t('about.mission')}"</p>
               </div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -top-10 -right-10 hidden md:block p-8 bg-white rounded-[2.5rem] shadow-2xl border border-neutral-100 animate-float">
               <span className="block text-4xl font-black text-neutral-900 mb-1">100%</span>
               <span className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Dedicated Service</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutAgent;

