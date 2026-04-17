import React, { useState, useEffect } from 'react';

const Navbar = ({ onFilterChange }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Properties', href: '#properties', id: 'properties' },
    { name: 'Real States', href: '#properties', id: 'real-estates', highlight: true },
    { name: 'About', href: '#about', id: 'about' },
  ];

  const handleLinkClick = (e, link) => {
    if (link.id === 'real-estates' || link.id === 'properties') {
      e.preventDefault();
      onFilterChange('all');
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
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center font-black text-black text-lg shadow-sm">
            B
          </div>
          <span className="text-xl font-black tracking-tighter text-neutral-900">
            Biruh <span className="text-accent">Properties</span>
          </span>
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-bold text-neutral-600">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link)}
              className={`text-[12px] uppercase tracking-[0.25em] hover:text-accent transition-colors ${link.highlight ? 'text-gradient font-black' : ''}`}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="px-6 py-3 bg-black text-white rounded-lg font-bold text-[11px] uppercase tracking-widest hover:bg-neutral-800 transition-all shadow-md">
            Contact Me
          </a>
        </div>
        
        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden relative z-[60] p-1 text-neutral-900"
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
                <a 
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`text-[15px] uppercase font-bold tracking-[0.3em] text-right transition-all hover:text-accent ${link.highlight ? 'text-accent border-b border-accent/20 pb-1' : 'text-neutral-500'}`}
                >
                  {link.name}
                </a>
              ))}
              
              <div className="w-full pt-10 border-t border-neutral-100 flex flex-col items-end">
                <a 
                  href="#contact" 
                  onClick={() => setIsMenuOpen(false)}
                  className="px-8 py-4 bg-black text-white rounded-xl font-bold text-[12px] uppercase tracking-widest shadow-lg hover:bg-neutral-800 transition-all"
                >
                  Contact Me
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
