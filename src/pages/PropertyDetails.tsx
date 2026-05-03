import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPropertyDetails } from '../lib/db';
import { Property } from '../types';
import { MapPin, Phone, MessageCircle, ArrowLeft, Bed, Bath, Home as HomeIcon, CheckCircle2, ChevronLeft, ChevronRight, Calculator } from 'lucide-react';

export default function PropertyDetails() {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Mortgage Calculator State
  const [downPayment, setDownPayment] = useState(0);
  const [interestRate, setInterestRate] = useState(10); // Standard roughly in Nigeria or general
  const [loanTerm, setLoanTerm] = useState(10); // Years

  useEffect(() => {
    if (id) {
      getPropertyDetails(id).then(data => {
        setProperty(data || null);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) {
    return <div className="min-h-screen bg-bg-main flex items-center justify-center text-gold text-sm tracking-widest uppercase font-mono">Loading details...</div>;
  }

  if (!property) {
    return <div className="min-h-screen bg-bg-main flex items-center justify-center flex-col gap-6 text-text-main font-sans">
      <h2 className="text-2xl font-light tracking-widest uppercase">Property not found</h2>
      <Link to="/" className="text-[10px] tracking-widest uppercase text-gold hover:text-[#C5A059] flex items-center gap-2 border-b border-gold/30 pb-1 hover:border-gold transition-colors"><ArrowLeft className="w-3 h-3" /> Back Home</Link>
    </div>;
  }

  const nextImg = () => setActiveImageIndex((prev) => (prev + 1) % property.images.length);
  const prevImg = () => setActiveImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);

  // Calculate Mortgage (Monthly)
  const principal = property.price - downPayment;
  const monthlyInterestRate = interestRate / 100 / 12;
  const numberOfPayments = loanTerm * 12;
  let estimatedMonthly = 0;

  if (principal > 0 && monthlyInterestRate > 0) {
    estimatedMonthly = (principal * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) / (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
  } else if (principal > 0) {
    estimatedMonthly = principal / numberOfPayments;
  }

  return (
    <div className="min-h-screen bg-bg-main text-text-main font-sans flex flex-col pb-20">
      <header className="w-full h-16 border-b border-gold/30 flex items-center bg-bg-header sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center">
          <Link to="/" className="flex items-center gap-2 text-white/60 hover:text-gold transition-colors text-xs tracking-widest uppercase font-medium">
            <ArrowLeft className="w-4 h-4" /> Back to Search
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Image Gallery */}
          <div className="bg-bg-card p-2 border border-white/5 shadow-2xl">
            <div className="relative aspect-video overflow-hidden bg-bg-darker mb-2 border border-white/5">
              {property.images && property.images.length > 0 ? (
                <>
                  <img src={property.images[activeImageIndex]} alt={property.title} className="w-full h-full object-cover" />
                  {property.images.length > 1 && (
                    <>
                      <button onClick={prevImg} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/80 rounded-sm flex items-center justify-center shadow-lg transition-colors border border-white/10">
                        <ChevronLeft className="w-6 h-6 text-gold" />
                      </button>
                      <button onClick={nextImg} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/80 rounded-sm flex items-center justify-center shadow-lg transition-colors border border-white/10">
                        <ChevronRight className="w-6 h-6 text-gold" />
                      </button>
                      <div className="absolute bottom-4 left-1/2 -translate-y-1/2 -translate-x-1/2 bg-black/80 text-gold px-3 py-1 text-[10px] tracking-widest uppercase border border-white/10">
                         {activeImageIndex + 1} / {property.images.length}
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white/10">
                  <HomeIcon className="w-16 h-16" />
                </div>
              )}
            </div>
            
            {/* Thumbnails */}
            {property.images && property.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2 px-1 snap-x">
                {property.images.map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setActiveImageIndex(idx)}
                    className={`shrink-0 w-24 h-16 overflow-hidden snap-center transition-all border ${idx === activeImageIndex ? 'border-gold opacity-100' : 'border-transparent opacity-40 hover:opacity-100'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title and General Info */}
          <div className="bg-bg-card p-6 sm:p-8 border border-white/5 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 mb-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-light text-text-main mb-2">{property.title}</h1>
                <div className="flex items-center text-white/60 text-sm tracking-wide">
                  <MapPin className="w-4 h-4 mr-1 shrink-0 text-gold" />
                  <span>{property.location}</span>
                </div>
              </div>
              <div className="sm:text-right">
                <div className="text-3xl font-light text-gold">
                  ₦{property.price.toLocaleString()}
                </div>
                <div className="text-white/40 text-xs uppercase tracking-widest mt-1">per {property.priceUnit}</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-8 py-6 border-y border-white/10 mt-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-sm bg-bg-darker border border-white/5 flex items-center justify-center text-gold">
                  <Bed className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Bedrooms</span>
                  <span className="font-medium text-text-main">{property.bedrooms}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-sm bg-bg-darker border border-white/5 flex items-center justify-center text-gold">
                  <Bath className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Bathrooms</span>
                  <span className="font-medium text-text-main">{property.bathrooms}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-sm bg-bg-darker border border-white/5 flex items-center justify-center text-gold">
                  <HomeIcon className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Type</span>
                  <span className="font-medium text-text-main capitalize">{property.propertyType}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-bg-card p-6 sm:p-8 border border-white/5 shadow-2xl">
            <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-gold mb-6 border-l-2 border-gold pl-3">Description</h2>
            <div className="prose max-w-none text-white/70 whitespace-pre-wrap font-light leading-relaxed text-sm">
              {property.description}
            </div>
          </div>

          {/* Amenities */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="bg-bg-card p-6 sm:p-8 border border-white/5 shadow-2xl">
              <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-gold mb-6 border-l-2 border-gold pl-3">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-white/80 text-sm font-light">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                    <span className="capitalize tracking-wide">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          
          {/* Contact Card */}
          <div className="bg-bg-card p-6 border-t-4 border-gold shadow-xl sticky top-24">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-white mb-6 flex justify-between items-center">
              <span>Contact Landlord / Agent</span>
              <span className="text-gold px-2 py-0.5 border border-gold/30 bg-gold/10 text-[8px]">VERIFIED</span>
            </h3>

            <p className="flex justify-center items-center py-4 bg-bg-darker border border-white/5 font-mono mb-6">
               <a href={`https://wa.me/${(property.phone || "+2349050405695").replace(/\s+/g, '')}`} target="_blank" rel="noreferrer" className="text-[#25D366] hover:text-[#20bd5a] transition-colors flex items-center justify-center gap-3 w-full group">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                  </svg>
                  <span className="text-xl font-mono tracking-tighter text-text-main group-hover:text-[#25D366] transition-colors">{property.phone || "+234 905 040 5695"}</span>
               </a>
            </p>

            <div className="space-y-4">
              <a 
                href={`tel:${property.phone || "+2349050405695"}`}
                className="w-full flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-black font-bold py-4 px-4 uppercase tracking-widest text-[11px] transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a 
                href={`https://wa.me/${(property.phone || "+2349050405695").replace(/\s+/g, '')}?text=Hi, I am interested in ${property.title} in Asaba.`}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 text-[#25D366] font-bold py-4 px-4 uppercase tracking-widest text-[11px] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>

            <div className="mt-6 text-[10px] leading-relaxed text-center text-white/40">
              When you call, don't forget to mention that you found this ad on <span className="text-white/60">Bstyled Homes</span>.
            </div>
          </div>
          
          {/* Mortgage Calculator */}
          <div className="bg-bg-card p-6 border-t-4 border-white/10 shadow-xl">
            <div className="flex items-center gap-2 mb-6">
               <Calculator className="w-4 h-4 text-gold" />
               <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-white">Mortgage Calculator</h3>
            </div>
            
            <div className="space-y-5">
               <div className="flex flex-col">
                  <label className="text-[9px] uppercase tracking-widest text-white/40 mb-2">Total Price (₦)</label>
                  <input type="text" disabled value={property.price.toLocaleString()} className="w-full bg-bg-darker border-b border-white/10 px-3 py-2 text-white/50 cursor-not-allowed outline-none font-mono text-sm" />
               </div>
               <div className="flex flex-col">
                  <label className="text-[9px] uppercase tracking-widest text-gold mb-2">Down Payment (₦)</label>
                  <input 
                    type="number" 
                    value={downPayment || ''} 
                    onChange={(e) => setDownPayment(Number(e.target.value))} 
                    className="w-full bg-bg-darker border-b border-white/20 focus:border-gold px-3 py-2 outline-none transition-colors text-text-main font-mono text-sm placeholder:text-white/20" 
                    placeholder="e.g. 500000"
                  />
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[9px] uppercase tracking-widest text-gold mb-2">Interest (%)</label>
                    <input 
                      type="number" 
                      value={interestRate} 
                      onChange={(e) => setInterestRate(Number(e.target.value))} 
                      className="w-full bg-bg-darker border-b border-white/20 focus:border-gold px-3 py-2 outline-none transition-colors text-text-main font-mono text-sm" 
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[9px] uppercase tracking-widest text-gold mb-2">Term (Years)</label>
                    <input 
                      type="number" 
                      value={loanTerm} 
                      onChange={(e) => setLoanTerm(Number(e.target.value))} 
                      className="w-full bg-bg-darker border-b border-white/20 focus:border-gold px-3 py-2 outline-none transition-colors text-text-main font-mono text-sm" 
                    />
                  </div>
               </div>
               <div className="pt-6 border-t border-white/10 mt-2">
                 <div className="text-[9px] uppercase tracking-widest text-white/40 mb-2">Est. Monthly Payment</div>
                 <div className="text-3xl font-light text-gold tracking-tight">
                    ₦{Math.round(estimatedMonthly || 0).toLocaleString()}
                 </div>
               </div>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}
