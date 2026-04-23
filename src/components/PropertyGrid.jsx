import React, { useState } from 'react';
import { properties } from '../data/properties';
import PropertyCard from './PropertyCard';
import PropertyDetailModal from './PropertyDetailModal';
import { useLanguage } from '../LanguageContext';

const PropertyGrid = ({ activeFilter, onFilterChange }) => {
  const [locationFilter, setLocationFilter] = useState('all');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const { t } = useLanguage();

  const handleViewDetails = (property) => {
    setSelectedProperty(property);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setSelectedProperty(null);
    document.body.style.overflow = 'unset';
  };

  const filteredProperties = properties.filter(p => {
    const devMatch = activeFilter === 'all' || p.realEstate === activeFilter;
    const locMatch = locationFilter === 'all' || p.location === locationFilter;
    return devMatch && locMatch;
  });

  const locations = ['all', ...new Set(properties.map(p => p.location))];
  const realEstatesList = [
    { id: 'all', label: t('nav.allDevelopers') },
    { id: 'enyi', label: 'Enyi' },
    { id: 'get-as', label: 'Get-As' },
    { id: 'metro', label: 'Metro' },
    { id: 'jambo', label: 'Jambo' }
  ];

  return (
    <section id="properties" className="py-12 bg-[#fcfcf9] scroll-mt-20">
      <div className="container mx-auto px-10 md:px-20 lg:px-32 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter text-neutral-900">
              {t('properties.title')} <span className="text-accent">Premium</span> {t('properties.subtitle')}
            </h2>
            <p className="text-neutral-500 max-w-xl text-lg font-medium">
              Explore our curated selection of premium apartments and luxury villas from Addis Ababa's most trusted real estate companies.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase text-neutral-400 tracking-[0.3em] pl-1">Filter by Estate</label>
              <div className="flex flex-wrap gap-2 bg-neutral-100 p-2 rounded-[2rem] border border-neutral-200 shadow-inner">
                {realEstatesList.map(item => (
                  <button
                    key={item.id}
                    onClick={() => onFilterChange(item.id)}
                    className={`px-6 py-3 rounded-2xl text-xs font-black transition-all uppercase tracking-widest ${activeFilter === item.id ? 'bg-black text-white shadow-xl scale-105' : 'text-neutral-500 hover:text-black hover:bg-white'}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {filteredProperties.map(property => (
            <PropertyCard 
              key={property.id} 
              property={property} 
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>

        {selectedProperty && (
          <PropertyDetailModal 
            property={selectedProperty} 
            onClose={handleCloseModal} 
          />
        )}

        {filteredProperties.length === 0 && (
          <div className="py-32 text-center rounded-[3rem] border-2 border-dashed border-neutral-200 bg-[#fcfcf9]">
            <div className="w-20 h-20 bg-neutral-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13l2 2m0 0l2-2m-2 2v-4m0 4h4" />
              </svg>
            </div>
            <p className="text-neutral-400 text-lg font-bold">No properties found in this category.</p>
            <button 
              onClick={() => onFilterChange('all')}
              className="mt-6 text-accent font-black uppercase tracking-widest text-sm hover:underline"
            >
              Show all properties
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default PropertyGrid;
