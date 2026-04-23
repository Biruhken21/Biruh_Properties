import React, { useState } from 'react';
import { realEstates } from '../data/properties';

const PropertyDetailModal = ({ property, onClose }) => {
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');

  if (!property) return null;

  const galleryImages = property.images || [property.image];
  const realEstateInfo = realEstates.find(re => re.id === property.realEstate);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'about', label: 'About Company' },
    { id: 'sister', label: 'Sister Company' },
    { id: 'projects', label: 'Completed Projects' }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-6xl max-h-[95vh] bg-white rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl animate-in fade-in zoom-in duration-300">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-3 bg-white/80 hover:bg-black hover:text-white text-black rounded-full transition-all shadow-lg backdrop-blur-md"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="flex flex-col">
            
            {/* Top Section: Hero Gallery */}
            <div className="w-full bg-neutral-100/50 p-4 md:p-8 flex flex-col gap-6">
              <div className="aspect-video md:aspect-[21/9] rounded-[2rem] overflow-hidden bg-white shadow-sm border border-neutral-200">
                <img 
                  src={galleryImages[activeImage]} 
                  alt={property.title} 
                  className="w-full h-full object-contain p-2"
                />
              </div>
              
              <div className="flex gap-4 overflow-x-auto pb-4 justify-center">
                {galleryImages.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`flex-shrink-0 w-24 h-16 rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-accent p-0.5 bg-white scale-110' : 'border-neutral-200 opacity-60 hover:opacity-100 bg-white'}`}
                  >
                    <img src={img} className="w-full h-full object-cover" alt="" />
                  </button>
                ))}
              </div>
            </div>

            {/* Tabs Navigation */}
            <div className="px-8 md:px-16 lg:px-20 -mt-4 mb-8">
              <div className="flex flex-wrap gap-2 p-2 bg-neutral-100 rounded-2xl w-fit">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-black text-white shadow-lg' : 'text-neutral-400 hover:text-black hover:bg-white'}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content Section */}
            <div className="p-8 md:px-16 lg:px-20 pb-20">
              {activeTab === 'overview' && (
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 animate-in slide-in-from-bottom-4 duration-500">
                  {/* Left Column: Info */}
                  <div className="lg:w-2/3">
                    <div className="flex flex-wrap items-center gap-4 mb-8">
                      <span className="px-4 py-1.5 bg-accent text-black text-[10px] font-black rounded-full uppercase tracking-tighter shadow-sm">
                        {property.type}
                      </span>
                      <span className="px-4 py-1.5 bg-neutral-100 text-neutral-500 text-[10px] font-bold rounded-full uppercase tracking-widest border border-neutral-200">
                        {property.location}
                      </span>
                      {property.specs && (
                        <span className="px-4 py-1.5 bg-black text-white text-[10px] font-bold rounded-full uppercase tracking-widest">
                          {property.specs}
                        </span>
                      )}
                    </div>

                    <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter text-neutral-900 leading-tight">
                      {property.title}
                    </h2>

                    <p className="text-lg md:text-xl text-neutral-600 leading-relaxed mb-12 font-medium">
                      {property.details}
                    </p>

                    {/* Amenities/Features Breakdown */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-16">
                      {property.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-3 p-4 bg-neutral-50 rounded-2xl border border-neutral-100">
                          <div className="w-2 h-2 rounded-full bg-accent" />
                          <span className="text-sm font-bold text-neutral-800">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Unit Types Table */}
                    {property.unitTypes && (
                      <div className="mb-16">
                        <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                          <span className="w-1.5 h-6 bg-accent rounded-full"></span>
                          Unit Types & Configurations
                        </h3>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="border-b border-neutral-200">
                                <th className="py-4 text-xs font-black text-neutral-400 uppercase tracking-widest">Unit Name</th>
                                <th className="py-4 text-xs font-black text-neutral-400 uppercase tracking-widest">Area (m²)</th>
                                <th className="py-4 text-xs font-black text-neutral-400 uppercase tracking-widest">Specifications</th>
                              </tr>
                            </thead>
                            <tbody>
                              {property.unitTypes.map((unit, idx) => (
                                <tr key={idx} className="border-b border-neutral-50 hover:bg-neutral-50/50 transition-colors">
                                  <td className="py-5 font-black text-neutral-900">{unit.name}</td>
                                  <td className="py-5 font-bold text-accent">{unit.area}</td>
                                  <td className="py-5 text-sm font-medium text-neutral-600">{unit.specs}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Payment & Action */}
                  <div className="lg:w-1/3">
                    <div className="sticky top-10 flex flex-col gap-8">
                      {/* Payment Plan Card */}
                      {property.paymentPlan && (
                        <div className="p-8 rounded-[2rem] bg-black text-white shadow-xl">
                          <h4 className="text-xl font-black mb-6 text-accent uppercase tracking-tighter">
                            {property.paymentPlan.title}
                          </h4>
                          <div className="space-y-6">
                            {property.paymentPlan.options.map((opt, idx) => (
                              <div key={idx} className="pb-4 border-b border-white/10 last:border-0 last:pb-0">
                                <span className="block text-accent font-black text-lg mb-1">{opt.percentage}</span>
                                <p className="text-xs text-neutral-400 font-medium leading-relaxed">{opt.description}</p>
                              </div>
                            ))}
                          </div>
                          {property.paymentPlan.example && (
                            <div className="mt-8 pt-6 border-t border-white/10">
                              <p className="text-[10px] text-neutral-500 uppercase tracking-widest mb-2">Example Pricing</p>
                              <p className="text-sm font-bold text-neutral-300 italic">"{property.paymentPlan.example}"</p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Action Card */}
                      <div className="p-8 rounded-[2rem] bg-neutral-100 border border-neutral-200">
                        <button className="w-full py-5 bg-white hover:bg-accent text-black font-black text-lg rounded-2xl transition-all shadow-sm border border-neutral-200 flex items-center justify-center gap-3 mb-4">
                          Request Quote
                        </button>
                        <button className="w-full py-5 bg-black text-white font-black text-lg rounded-2xl hover:bg-neutral-800 transition-all shadow-lg flex items-center justify-center gap-3">
                          Schedule Visit
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'about' && realEstateInfo && (
                <div className="max-w-4xl animate-in fade-in slide-in-from-left-4 duration-500">
                  <h3 className="text-3xl font-black mb-8 text-neutral-900 uppercase">About {realEstateInfo.name}</h3>
                  <p className="text-xl text-neutral-600 leading-loose">
                    {realEstateInfo.about}
                  </p>
                  <div className="mt-12 p-10 bg-neutral-50 rounded-[2.5rem] border border-neutral-100">
                     <h4 className="text-xs font-black uppercase tracking-[0.3em] text-neutral-400 mb-4">Core Mission</h4>
                     <p className="text-lg font-bold text-neutral-800 italic">"Delivering excellence in every square meter, building the future of Addis Ababa one brick at a time."</p>
                  </div>
                </div>
              )}

              {activeTab === 'sister' && realEstateInfo && (
                <div className="max-w-4xl animate-in fade-in slide-in-from-left-4 duration-500">
                  <h3 className="text-3xl font-black mb-8 text-neutral-900 uppercase">Corporate Family</h3>
                  <div className="p-8 bg-neutral-900 rounded-[2.5rem] text-white flex items-center justify-between">
                    <div>
                      <span className="text-accent text-xs font-black uppercase tracking-widest mb-2 block">Primary Partner</span>
                      <h4 className="text-2xl font-black">{realEstateInfo.sisterCompany}</h4>
                    </div>
                    <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                       <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                       </svg>
                    </div>
                  </div>
                  <p className="mt-8 text-neutral-600 text-lg leading-relaxed">
                    Through our strategic partnership with {realEstateInfo.sisterCompany}, we ensure supply chain reliability 
                    and construction quality that stands the test of time.
                  </p>
                </div>
              )}

              {activeTab === 'projects' && realEstateInfo && (
                <div className="animate-in fade-in slide-in-from-left-4 duration-500">
                  <h3 className="text-3xl font-black mb-12 text-neutral-900 uppercase text-center">Successfully Delivered Projects</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {realEstateInfo.historicalProjects?.map((proj, idx) => (
                      <div key={idx} className="p-8 bg-neutral-50 rounded-3xl border border-neutral-100 hover:border-accent transition-all group">
                         <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                            <span className="text-accent font-black">{idx + 1}</span>
                         </div>
                         <h4 className="text-xl font-black text-neutral-900 mb-2">{proj}</h4>
                         <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Completed & Delivered</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailModal;
