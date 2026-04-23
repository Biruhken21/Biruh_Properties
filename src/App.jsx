import React, { useState, Suspense, lazy } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PropertyGrid from './components/PropertyGrid'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import ErrorBoundary from './components/ErrorBoundary'
import { useLanguage } from './LanguageContext'

// Lazy loaded components for better performance
const SpecialFeature = lazy(() => import('./components/SpecialFeature'))
const AboutAgent = lazy(() => import('./components/AboutAgent'))
const ContactForm = lazy(() => import('./components/ContactForm'))

const RealEstateBranding = ({ onFilterChange }) => {
  const cards = [
    { id: 'enyi', name: 'ENYI', desc: 'Premium Apartments & Villas' },
    { id: 'get-as', name: 'GET-AS', desc: 'International Standing' },
    { id: 'metro', name: 'METRO', desc: 'Elite Gated Communities' },
    { id: 'jambo', name: 'JAMBO', desc: 'Mixed-Use Excellence' }
  ];

  return (
    <section className="py-12 bg-[#f6f5ed] relative z-30">
      <div className="container mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, idx) => (
          <button 
            key={card.id}
            onClick={() => onFilterChange && onFilterChange(card.id)}
            className={`group flex flex-col text-left p-6 rounded-2xl border transition-all duration-300 hover:shadow-xl ${idx % 2 === 0 ? 'bg-black text-white border-white/10' : 'bg-[#fcfcf9] text-black border-neutral-200'}`}
          >
            <h3 className={`text-accent text-xl font-black mb-1 group-hover:text-accent transition-colors tracking-tighter uppercase`}>{card.name}</h3>
            <p className={`${idx % 2 === 0 ? 'text-neutral-500' : 'text-neutral-400'} text-[9px] uppercase font-bold tracking-widest`}>{card.desc}</p>
          </button>
        ))}
      </div>
    </section>
  );
};

const PreferredLocations = () => {
  const { t } = useLanguage();
  const locations = [
    { name: 'Bole', icon: '🏢' },
    { name: 'Bole Bulbula', icon: '🌳' },
    { name: 'Gemo 2', icon: '🏘️' },
    { name: 'Kasanchis', icon: '🌆' },
    { name: 'Summit 72', icon: '🏗️' },
    { name: 'Tor Hayloch', icon: '🛣️' },
    { name: 'Olympia', icon: '📍' }
  ];

  return (
    <section className="py-20 bg-neutral-900 overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-4xl font-black mb-12 text-white tracking-tighter">
          {t('locations.title')} <span className="text-accent">{t('locations.subtitle')}</span>
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
          {locations.map((loc) => (
            <div 
              key={loc.name}
              className="px-6 py-5 bg-white/5 backdrop-blur-3xl rounded-xl border border-white/5 hover:border-accent/40 transition-all group cursor-default shadow-lg"
            >
              <span className="text-3xl mb-4 block group-hover:scale-110 transition-transform">{loc.icon}</span>
              <span className="text-sm font-black text-white group-hover:text-accent tracking-tighter transition-all uppercase">{loc.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

function App() {
  const [activeFilter, setActiveFilter] = useState('all');

  const scrollToProperties = (filter) => {
    setActiveFilter(filter);
    const element = document.getElementById('properties');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ErrorBoundary>
      <Preloader />
      <div className="min-h-screen">
        <Navbar onFilterChange={scrollToProperties} />
        <main>
          <Hero />
          <RealEstateBranding onFilterChange={scrollToProperties} />
          <PreferredLocations />
          <PropertyGrid activeFilter={activeFilter} onFilterChange={setActiveFilter} />
          
          <Suspense fallback={<div className="h-96 flex items-center justify-center bg-[#f6f5ed]"><div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin" /></div>}>
            <SpecialFeature />
            <AboutAgent />
            <ContactForm />
          </Suspense>
        </main>
        <Footer />
      </div>

      {/* Floating Telegram Action */}
      <a 
        href="https://t.me/Biruhye24" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[100] group flex items-center gap-3"
        aria-label="Contact on Telegram"
      >
        {/* Hover Label */}
        <span className="bg-white/95 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-[#24A1DE] border border-[#24A1DE]/20 shadow-2xl opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 pointer-events-none whitespace-nowrap">
          Let's Talk
        </span>
        
        <div className="relative">
          <div className="absolute inset-0 bg-[#24A1DE] rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity animate-pulse" />
          <div className="relative w-12 h-12 bg-[#24A1DE] rounded-full flex items-center justify-center shadow-2xl border-2 border-white/20 hover:scale-110 transition-transform duration-300">
            <svg className="w-6 h-6 text-white animate-wiggle" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.303.48-.429-.012-1.253-.245-1.865-.444-.754-.245-1.354-.374-1.301-.79.028-.21.318-.424.87-.64 3.391-1.477 5.654-2.452 6.787-2.925 3.229-1.338 3.898-1.571 4.337-1.579z"/>
            </svg>
          </div>
        </div>
      </a>
    </ErrorBoundary>
  )
}

export default App
