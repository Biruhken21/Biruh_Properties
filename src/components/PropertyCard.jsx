import React from 'react';

const PropertyCard = ({ property, onViewDetails }) => {
  return (
    <div className="group relative glass-dark rounded-3xl overflow-hidden hover:border-accent/40 transition-all duration-500 hover:-translate-y-2">
      {/* Property Image */}
      <div className="aspect-[4/3] overflow-hidden relative">
        <img 
          src={property.image || 'https://placehold.co/600x400/101010/gold?text=Biruh+Properties'} 
          alt={property.title} 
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
      <div className="p-8">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-2xl font-bold tracking-tight text-neutral-900 group-hover:text-accent transition-colors">
            {property.title}
          </h3>
        </div>
        
        <p className="text-neutral-500 text-sm mb-6 line-clamp-2 h-10">
          {property.details}
        </p>

        <div className="space-y-3 mb-8">
          {property.features.slice(0, 3).map((feature, i) => (
            <div key={i} className="flex items-center gap-2 text-neutral-600 text-sm">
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
           View Details
        </button>
      </div>
    </div>
  );
};

export default PropertyCard;
