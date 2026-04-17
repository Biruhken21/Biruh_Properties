import React, { useState, Suspense, lazy } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PropertyGrid from './components/PropertyGrid'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import ErrorBoundary from './components/ErrorBoundary'

// Lazy loaded components for better performance
const SpecialFeature = lazy(() => import('./components/SpecialFeature'))
const AboutAgent = lazy(() => import('./components/AboutAgent'))
const ContactForm = lazy(() => import('./components/ContactForm'))

const RealStateBranding = ({ onFilterChange }) => {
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
          Our Preferred <span className="text-accent">Locations</span>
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
          <RealStateBranding onFilterChange={scrollToProperties} />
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
    </ErrorBoundary>
  )
}

export default App
