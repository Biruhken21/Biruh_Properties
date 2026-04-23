import React, { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';

const Navbar = ({ onFilterChange }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), href: '#home', id: 'home' },
    { name: t('nav.properties'), href: '#properties', id: 'properties' },
    { 
      name: t('nav.realEstates'), 
      href: '#properties', 
      id: 'real-estates', 
      highlight: true,
      subLinks: [
        { id: 'all', name: t('nav.allDevelopers') },
        { id: 'enyi', name: 'Enyi Real Estate' },
        { id: 'get-as', name: 'Get-As Real Estate' },
        { id: 'metro', name: 'Metro Real Estate' },
        { id: 'jambo', name: 'Jambo Real Estate' },
      ]
    },
    { name: t('nav.about'), href: '#about', id: 'about' },
  ];

  const handleLinkClick = (e, link, filter = 'all') => {
    if (link.id === 'real-estates' || link.id === 'properties') {
      e.preventDefault();
      onFilterChange(filter);
      setIsMenuOpen(false);
    } else {
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled || isMenuOpen ? 'py-4 bg-[#fcfcf9]/95 backdrop-blur-xl border-b border-black/5 shadow-sm' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2 relative z-[60]">
          <div className="w-12 h-12 flex items-center justify-center">
            <img src="/logo/logo-image.png" alt="Biruh Properties" className="h-full w-full object-contain" />
          </div>
          <span className="text-xl font-black tracking-tighter text-neutral-900">
            Biruh <span className="text-accent">Properties</span>
          </span>
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-bold text-neutral-600">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group/nav">
              <a 
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={`text-[12px] uppercase tracking-[0.25em] hover:text-accent transition-colors ${link.highlight ? 'text-gradient font-black' : ''} flex items-center gap-1`}
              >
                {link.name}
                {link.subLinks && (
                  <svg className="w-3 h-3 group-hover/nav:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </a>
              
              {link.subLinks && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-300">
                  <div className="bg-white rounded-2xl shadow-2xl border border-neutral-100 p-2 min-w-[220px]">
                    {link.subLinks.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={(e) => handleLinkClick(e, link, sub.id)}
                        className="w-full text-left px-5 py-3 text-[10px] uppercase tracking-widest font-bold text-neutral-400 hover:text-accent hover:bg-neutral-50 rounded-xl transition-all"
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          
          {/* Language Switcher */}
          <div className="flex bg-neutral-100 p-1 rounded-full border border-neutral-200 shadow-inner">
            <button 
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 rounded-full text-[10px] font-black transition-all ${language === 'en' ? 'bg-black text-white shadow-md scale-105' : 'text-neutral-400 hover:text-black'}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLanguage('am')}
              className={`px-3 py-1 rounded-full text-[10px] font-black transition-all ${language === 'am' ? 'bg-black text-white shadow-md scale-105' : 'text-neutral-400 hover:text-black'}`}
            >
              አማ
            </button>
          </div>

          <a href="#contact" className="px-6 py-3 bg-black text-white rounded-lg font-bold text-[11px] uppercase tracking-widest hover:bg-neutral-800 transition-all shadow-md">
            {t('nav.contact')}
          </a>
        </div>
        
        {/* Mobile Toggle Button */}
        <div className="flex items-center gap-4 md:hidden relative z-[60]">
          <div className="flex bg-neutral-100 p-0.5 rounded-full border border-neutral-200">
            <button 
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 rounded-full text-[9px] font-black transition-all ${language === 'en' ? 'bg-black text-white shadow-sm' : 'text-neutral-400'}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLanguage('am')}
              className={`px-2 py-1 rounded-full text-[9px] font-black transition-all ${language === 'am' ? 'bg-black text-white shadow-sm' : 'text-neutral-400'}`}
            >
              አማ
            </button>
          </div>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-1 text-neutral-900"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu Backdrop */}
        <div 
          className={`fixed inset-0 bg-black/5 backdrop-blur-sm z-[40] transition-opacity duration-500 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Mobile Menu Drawer (Right Aligned) */}
        <div className={`fixed top-0 right-0 h-screen w-2/3 max-w-[280px] bg-white z-[50] shadow-2xl transition-transform duration-500 ease-in-out transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col h-full pt-32 pb-10 px-8">
            <div className="flex flex-col items-end space-y-8">
              {navLinks.map((link) => (
                <div key={link.name} className="w-full flex flex-col items-end text-right">
                  <a 
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link)}
                    className={`text-[15px] uppercase font-bold tracking-[0.3em] transition-all hover:text-accent ${link.highlight ? 'text-accent border-b border-accent/20 pb-1' : 'text-neutral-500'}`}
                  >
                    {link.name}
                  </a>
                  {link.subLinks && (
                    <div className="flex flex-col items-end gap-3 mt-4 pr-2 border-r border-accent/10">
                      {link.subLinks.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={(e) => handleLinkClick(e, link, sub.id)}
                          className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 hover:text-accent transition-colors text-right"
                        >
                          {sub.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              <div className="w-full pt-10 border-t border-neutral-100 flex flex-col items-end">
                <a 
                  href="#contact" 
                  onClick={() => setIsMenuOpen(false)}
                  className="px-8 py-4 bg-black text-white rounded-xl font-bold text-[12px] uppercase tracking-widest shadow-lg hover:bg-neutral-800 transition-all"
                >
                  {t('nav.contact')}
                </a>
                <p className="mt-8 text-[10px] text-neutral-400 font-bold uppercase tracking-[0.4em] text-right">Addis Ababa <br/> Ethiopia</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

