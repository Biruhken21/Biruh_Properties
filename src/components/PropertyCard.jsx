import React from 'react';
import { useLanguage } from '../LanguageContext';

const PropertyCard = ({ property, onViewDetails }) => {
  const { t } = useLanguage();

  return (
    <div className="group relative glass-dark rounded-3xl overflow-hidden hover:border-accent/40 transition-all duration-500 hover:-translate-y-2">
      {/* Property Image */}
      <div className="aspect-video overflow-hidden relative">
        <img 
          src={property.image || 'https://placehold.co/600x400/101010/gold?text=Biruh+Properties'} 
          alt={property.title} 
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="px-3 py-1 bg-accent text-black text-xs font-bold rounded-full uppercase shadow-lg">
            {property.type}
          </span>
          <span className="px-3 py-1 bg-black/50 backdrop-blur-md text-white text-xs font-bold rounded-full uppercase border border-white/10">
            {property.location}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-xl font-black tracking-tight text-accent group-hover:text-white transition-colors uppercase">
            {property.title}
          </h3>
        </div>
        
        <p className="text-white text-[11px] mb-4 line-clamp-2 h-8 font-medium">
          {property.details}
        </p>

        <div className="space-y-3 mb-8">
          {property.features.slice(0, 3).map((feature, i) => (
            <div key={i} className="flex items-center gap-2 text-neutral-400 text-sm">
              <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              {feature}
            </div>
          ))}
        </div>

        <button 
          onClick={() => onViewDetails && onViewDetails(property)}
          className="w-full py-4 bg-[#f6f5ed] hover:bg-accent hover:text-black text-neutral-900 font-bold rounded-2xl transition-all duration-300 border border-neutral-200"
        >
           {t('properties.viewDetails')}
        </button>
      </div>
    </div>
  );
};

export default PropertyCard;
