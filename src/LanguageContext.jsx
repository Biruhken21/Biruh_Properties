import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from './data/translations';

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en'); // Default to English

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[language];
    for (const k of keys) {
      if (value) value = value[k];
    }
    return value || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'am' ? 'en' : 'am');
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      language: 'en',
      t: (key) => {
        const keys = key.split('.');
        let value = translations['en'];
        for (const k of keys) {
          if (value) value = value[k];
        }
        return value || key;
      },
      toggleLanguage: () => {},
      setLanguage: () => {}
    };
  }
  return context;
};
