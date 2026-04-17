import React from 'react';

const AboutAgent = () => {
  return (
    <section id="about" className="py-20 bg-[#fcfcf9] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <h4 className="text-accent font-black uppercase tracking-widest mb-6">Expertise & Passion</h4>
            <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-tight text-neutral-900">
              The Professional <br />
              <span className="text-neutral-400">Behind Biruh Properties</span>
            </h2>
            
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              I am a specialized <span className="text-neutral-900 font-bold">Real State Salesperson</span> and <span className="text-neutral-900 font-bold">Software Engineer</span>. 
              My professional journey at <span className="text-neutral-900 font-bold">Aloha Real State Marketing PLC</span> 
              provided me with deep insights into the premium property market of Ethiopia.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-neutral-900 mb-2">Senior Sales Executive</h4>
                  <p className="text-neutral-500">Proven track record in closing high-value deals for Enyi, Jambo, and Metro properties. Expert in negotiation and market analysis.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-neutral-900 mb-2">Full-Stack Software Engineer</h4>
                  <p className="text-neutral-500">I develop professional custom websites and mobile applications that go beyond real state, helping businesses digitize their operations with modern, high-performance technology solutions.</p>
                </div>
              </div>
            </div>
            
            <div className="p-8 bg-[#f6f5ed] rounded-[40px] border border-neutral-100 shadow-sm">
              <p className="text-neutral-900 font-medium italic mb-4">
                "My dual expertise in sales and technology allows me to offer a unique perspective, ensuring that data-driven decisions meet personal lifestyle dreams."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent" />
                <div>
                  <h5 className="font-bold text-neutral-900">Biruh</h5>
                  <p className="text-xs text-neutral-500 uppercase tracking-widest">Founder, Biruh Properties</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-accent/5 rounded-full blur-[100px]" />
            <div className="relative aspect-square glass rounded-[80px] border-neutral-100 shadow-lg flex items-center justify-center p-20">
               <div className="text-center">
                  <h3 className="text-8xl font-black text-accent mb-4 underline decoration-neutral-100 italic">Expertise</h3>
                  <p className="text-2xl font-bold text-neutral-900 tracking-[0.2em] uppercase">Sales & Development</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutAgent;
