import React, { useState } from 'react';
import { properties } from '../data/properties';
import { useLanguage } from '../LanguageContext';

const ContactForm = () => {
  const { t } = useLanguage();
  const propertyList = properties.map(p => p.title);
  const services = ['Real Estate Inquiry', 'Property Valuation', 'Website Development', 'Mobile App Development', 'Marketing Consultation'];
  
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("https://formsubmit.co/ajax/biruhproperties@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...data,
          _subject: `New Inquiry from ${data.name}`
        })
      });

      if (response.ok) {
        setStatus('success');
        e.target.reset();
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#f6f5ed]">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto glass rounded-[60px] overflow-hidden border border-neutral-100 shadow-2xl">
          <div className="flex flex-col lg:flex-row">
            {/* Left Column: Info */}
            <div className="lg:w-1/2 p-12 md:p-20 bg-accent text-neutral-900">
              <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-tight">
                {t('contact.title')} <br />
                <span className="text-black/60">Biruh Properties</span>
              </h2>
              
              <p className="text-lg font-bold mb-12 opacity-80 uppercase tracking-widest">
                Sales & Tech Excellence
              </p>
              
              <div className="space-y-8 mb-16">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase text-black/50 tracking-widest mb-1">Email Details</h4>
                    <p className="text-xl font-bold">biruhproperties@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase text-black/50 tracking-widest mb-1">Call Directly</h4>
                    <p className="text-xl font-bold">+251 946038646</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase text-black/50 tracking-widest mb-1">Our Location</h4>
                    <p className="text-xl font-bold">Bole, Alemnesh Plaza, 12th Floor 1204</p>
                  </div>
                </div>
              </div>

              <div className="pt-10 border-t border-black/10">
                <h4 className="text-sm font-black uppercase text-black tracking-widest mb-6 underline">Preferred Regions</h4>
                <div className="flex flex-wrap gap-2 font-bold text-xs">
                  {['Bole', 'Bole Bulbula', 'Gemo 2', 'Kasanchis', 'Summit 72', 'Tor Hayloch', 'Olympia'].map(loc => (
                    <span key={loc} className="px-4 py-2 bg-black/10 rounded-full border border-black/10">{loc}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="lg:w-1/2 p-12 md:p-20 bg-neutral-50">
              <div className="mb-12">
                <h3 className="text-3xl font-black text-neutral-900 mb-4 tracking-tight">{t('contact.subtitle')}</h3>
                <p className="text-neutral-500 font-medium">Inquire about properties or software services.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {status === 'success' && (
                  <div className="p-6 bg-accent/20 border border-accent/40 rounded-3xl animate-fade-in flex items-center gap-4 mb-8">
                    <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                      <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-neutral-900 uppercase tracking-tight">{t('contact.success')}</h4>
                      <p className="text-xs text-neutral-600 font-medium">Thank you for reaching out. We will get back to you shortly.</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-neutral-500 tracking-widest">{t('contact.name')}</label>
                    <input type="text" name="name" className="w-full bg-white border border-neutral-200 rounded-2xl px-6 py-4 focus:border-accent outline-none transition-all text-neutral-900 font-medium" placeholder="Your Name" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-neutral-500 tracking-widest">{t('contact.phone')}</label>
                    <input type="tel" name="phone" className="w-full bg-white border border-neutral-200 rounded-2xl px-6 py-4 focus:border-accent outline-none transition-all text-neutral-900 font-medium" placeholder="+251 ..." required />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-neutral-500 tracking-widest">{t('contact.email')}</label>
                    <input type="email" name="email" className="w-full bg-white border border-neutral-200 rounded-2xl px-6 py-4 focus:border-accent outline-none transition-all text-neutral-900 font-medium" placeholder="example@email.com" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-neutral-500 tracking-widest">{t('contact.service')}</label>
                    <select name="service" className="w-full bg-white border border-neutral-200 rounded-2xl px-6 py-4 focus:border-accent outline-none transition-all text-neutral-900 font-medium appearance-none cursor-pointer">
                      {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-neutral-500 tracking-widest">{t('contact.property')}</label>
                    <select name="property" className="w-full bg-white border border-neutral-200 rounded-2xl px-6 py-4 focus:border-accent outline-none transition-all text-neutral-900 font-medium appearance-none cursor-pointer">
                      <option value="none">Choose a Site...</option>
                      {propertyList.map(title => <option key={title} value={title}>{title}</option>)}
                    </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-neutral-500 tracking-widest">{t('contact.message')}</label>
                  <textarea name="message" rows="4" className="w-full bg-white border border-neutral-200 rounded-2xl px-6 py-4 focus:border-accent outline-none transition-all text-neutral-900 font-medium resize-none" placeholder="I am interested in..." required></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'sending'}
                  className={`w-full py-5 bg-black text-white font-black uppercase tracking-widest rounded-2xl transition-all shadow-xl flex items-center justify-center gap-4 ${status === 'sending' ? 'opacity-70 cursor-not-allowed' : 'hover:bg-neutral-800'}`}
                >
                  {status === 'sending' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {t('contact.sending')}
                    </>
                  ) : t('contact.send')}
                </button>
                
                {status === 'error' && (
                  <p className="text-red-500 text-xs font-bold text-center mt-4">{t('contact.error')}</p>
                )}
              </form>
              
              <div className="mt-12 pt-12 border-t border-neutral-200 text-center">
                <p className="text-neutral-500 mb-6 font-bold uppercase text-xs tracking-[0.3em]">Direct Consultation</p>
                <div className="flex flex-wrap justify-center gap-4">
                    <a href="https://meet.google.com/new" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-4 px-8 py-4 bg-accent/10 border border-accent/20 text-accent font-black rounded-2xl hover:bg-accent hover:text-black transition-all">
                        Google Meet
                    </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
