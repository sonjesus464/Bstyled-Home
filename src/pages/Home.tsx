import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { useTheme } from '../lib/ThemeContext';
import { subscribeToProperties } from '../lib/db';
import { Property } from '../types';
import { Search, MapPin, Home as HomeIcon, Filter, Heart, LogIn, Settings, User, Moon, Sun, MessageCircle, Share2, Copy } from 'lucide-react';

export default function Home() {
  const { user, signIn, logOut, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [properties, setProperties] = useState<Property[]>([]);
  const [searchLocation, setSearchLocation] = useState('');
  const [searchPrice, setSearchPrice] = useState('');
  const [searchType, setSearchType] = useState('');

  const [showSettings, setShowSettings] = useState(false);
  const [copying, setCopying] = useState(false);

  const referralCode = "BSTYLED-REF-44XQ";
  const referralLink = `${window.location.origin}/?ref=${referralCode}`;

  const copyRef = () => {
    navigator.clipboard.writeText(referralLink);
    setCopying(true);
    setTimeout(() => setCopying(false), 2000);
  };

  useEffect(() => {
    const unsubscribe = subscribeToProperties((data) => {
      setProperties(data);
    });
    return () => unsubscribe();
  }, []);

  const filteredProperties = properties.filter((p) => {
    if (searchLocation && !p.location.toLowerCase().includes(searchLocation.toLowerCase())) return false;
    if (searchPrice && p.price > parseInt(searchPrice)) return false;
    if (searchType && p.propertyType.toLowerCase() !== searchType.toLowerCase()) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-bg-main text-text-main font-sans flex flex-col overflow-hidden relative">
      {/* Header */}
      <header className="w-full h-20 border-b border-gold/30 flex items-center justify-between px-10 bg-bg-header sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 border-2 border-gold rotate-45 flex items-center justify-center shrink-0">
              <span className="text-gold font-bold -rotate-45">B</span>
            </div>
            <h1 className="text-2xl font-semibold tracking-tighter text-gold">BSTYLED <span className="text-white font-light uppercase text-sm tracking-widest ml-1 hidden sm:inline">Homes</span></h1>
          </Link>
        </div>
        <div className="flex items-center space-x-6">
          <div className="relative">
            <button onClick={() => setShowSettings(!showSettings)} className="text-white/60 hover:text-gold transition-colors block">
              <Settings className="w-5 h-5" />
            </button>
            
            {showSettings && (
              <div className="absolute right-0 mt-4 w-72 bg-bg-card border border-border-subtle shadow-2xl z-50 flex flex-col p-4">
                <div className="flex items-center justify-between mb-4 border-b border-border-subtle pb-4">
                   <div className="flex items-center gap-2 text-text-main">
                      {theme === 'dark' ? <Moon className="w-4 h-4"/> : <Sun className="w-4 h-4"/>}
                      <span className="text-xs uppercase tracking-widest font-medium">Appearance</span>
                   </div>
                   <button onClick={toggleTheme} className="px-3 py-1 bg-bg-darker hover:bg-border-subtle transition-colors text-[10px] tracking-widest uppercase border border-border-subtle text-text-main rounded-none cursor-pointer">
                     {theme === 'dark' ? 'Light' : 'Dark'}
                   </button>
                </div>
                
                <div className="flex flex-col mb-4 border-b border-border-subtle pb-4">
                   <div className="flex items-center gap-2 text-text-main mb-3">
                      <Share2 className="w-4 h-4" />
                      <span className="text-xs uppercase tracking-widest font-medium">Refer & Earn</span>
                   </div>
                   <p className="text-[10px] text-text-subtle mb-3">Invite friends and earn when they rent a property.</p>
                   <div className="flex items-center bg-bg-darker border border-border-subtle p-2">
                     <span className="text-[10px] text-text-muted truncate flex-1">{referralLink}</span>
                     <button onClick={copyRef} className="ml-2 text-gold hover:text-gold-hover cursor-pointer pl-2 border-l border-border-subtle">
                       {copying ? <span className="text-[9px] uppercase">Copied!</span> : <Copy className="w-4 h-4" />}
                     </button>
                   </div>
                </div>
                
                <a href="mailto:support@bstyled.com" className="flex items-center gap-2 text-text-main hover:text-gold transition-colors block">
                   <MessageCircle className="w-4 h-4" />
                   <span className="text-xs uppercase tracking-widest font-medium">Help & Support</span>
                </a>
              </div>
            )}
          </div>
          
          {isAdmin && (
            <Link to="/admin" className="text-white/60 hover:text-gold transition-colors block">
               <User className="w-5 h-5" />
            </Link>
          )}

          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 cursor-pointer" onClick={logOut}>
                <img src={user.photoURL || ''} alt="avatar" className="w-8 h-8 rounded-full border border-gold/50" />
              </div>
            </div>
          ) : (
            <button onClick={signIn} className="bg-gold text-black px-4 py-2 rounded-sm text-[10px] font-bold uppercase tracking-wider cursor-pointer hover:bg-gold-hover transition-colors">
              Sign In
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 flex flex-col px-4 sm:px-10 py-8 max-w-7xl mx-auto w-full">
        {/* Hero Section / Search */}
        <div className="mb-12 flex flex-col space-y-6">
          <h2 className="text-3xl sm:text-4xl font-light italic text-gold leading-none text-center sm:text-left">Find Your Perfect Place</h2>
          
          {/* Search Box */}
          <div className="w-full bg-bg-card border border-gold/20 p-2 flex flex-col md:flex-row shadow-2xl gap-2 md:gap-0">
            <div className="flex-1 flex flex-col px-4 border-b md:border-b-0 md:border-r border-white/10 py-2 md:py-0 justify-center">
              <span className="text-[9px] uppercase tracking-widest text-gold mb-1">Location</span>
              <input 
                type="text" 
                placeholder="Location (e.g., Okpanam Road)" 
                className="bg-transparent text-sm focus:outline-none placeholder:text-white/30 text-text-main w-full"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
              />
            </div>
            
            <div className="flex-1 flex flex-col px-4 border-b md:border-b-0 md:border-r border-white/10 py-2 md:py-0 justify-center">
              <span className="text-[9px] uppercase tracking-widest text-gold mb-1">Max Price Range</span>
              <select 
                className="bg-transparent text-sm focus:outline-none appearance-none text-text-main w-full"
                value={searchPrice}
                onChange={(e) => setSearchPrice(e.target.value)}
              >
                <option value="" className="text-black">All Prices</option>
                <option value="500000" className="text-black">₦500k</option>
                <option value="1000000" className="text-black">₦1M</option>
                <option value="2000000" className="text-black">₦2M</option>
                <option value="5000000" className="text-black">₦5M+</option>
              </select>
            </div>
            
            <div className="flex-1 flex flex-col px-4 py-2 md:py-0 justify-center">
              <span className="text-[9px] uppercase tracking-widest text-gold mb-1">House Type</span>
              <select 
                className="bg-transparent text-sm focus:outline-none appearance-none text-text-main w-full"
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
              >
                <option value="" className="text-black">All Types</option>
                <option value="flat" className="text-black">Flat / Apartment</option>
                <option value="duplex" className="text-black">Duplex</option>
                <option value="bungalow" className="text-black">Bungalow</option>
                <option value="self-contain" className="text-black">Self Contain</option>
              </select>
            </div>
            <button className="bg-gold hover:bg-gold-hover text-black px-8 py-3 md:py-4 font-bold uppercase tracking-tighter transition-colors w-full md:w-auto mt-2 md:mt-0">
              Search Now
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Properties Listing */}
          <div className="lg:col-span-3 flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 border-b border-white/5 pb-4 gap-2">
              <h3 className="text-xs uppercase tracking-[0.3em] font-medium flex items-center">
                Available Houses 
                <span className="text-gold ml-2 hidden sm:inline">• {filteredProperties.length} Properties</span>
              </h3>
              <span className="text-[10px] text-white/40 uppercase tracking-widest cursor-pointer hover:text-white transition-colors">Recently Added</span>
            </div>

            {properties.length === 0 ? (
              <div className="text-center py-20 bg-bg-card border border-gold/10 flex flex-col items-center justify-center">
                <span className="text-[10px] uppercase tracking-widest text-white/40 mb-2">No properties yet</span>
                <span className="text-[9px] text-gold">Admins need to add properties.</span>
              </div>
            ) : filteredProperties.length === 0 ? (
              <div className="text-center py-20 bg-bg-card border border-gold/10 flex flex-col items-center justify-center">
                <span className="text-[10px] uppercase tracking-widest text-gold mb-2">No matches found</span>
                <span className="text-white/40 text-[9px] uppercase tracking-widest">Try adjusting your search criteria</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <Link key={property.id} to={`/properties/${property.id}`} className="bg-bg-card group border border-transparent hover:border-gold/40 transition-all flex flex-col cursor-pointer relative overflow-hidden">
                    <div className="h-48 bg-bg-darker relative overflow-hidden shrink-0">
                      {property.images && property.images.length > 0 ? (
                        <img 
                          src={property.images[0]} 
                          alt={property.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-white/10">
                          <HomeIcon className="w-12 h-12" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                      
                      <div className={`absolute top-3 left-3 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${property.status === 'rented' ? 'bg-red-900 text-red-100' : 'bg-gold text-black'}`}>
                        {property.status === 'rented' ? 'Rented' : 'Featured'}
                      </div>
                      
                      <div className="absolute bottom-3 left-3 right-3 flex items-center text-white">
                        <MapPin className="w-3 h-3 text-gold mr-1 shrink-0" />
                        <p className="text-xs font-semibold truncate">{property.location}</p>
                      </div>
                    </div>
                    
                    <div className="p-4 flex flex-col flex-1">
                      <p className="text-gold text-lg font-medium tracking-tight">₦{property.price.toLocaleString()}<span className="text-sm font-normal text-white/40">/{property.priceUnit}</span></p>
                      <p className="text-white/60 text-[11px] mt-2 mb-4 line-clamp-2 leading-relaxed">{property.title} - {property.bedrooms} Beds, {property.bathrooms} Baths. {property.propertyType}</p>
                      
                      <div className="mt-auto pt-2 border-t border-white/5 flex justify-between items-center">
                        <span className="text-[10px] font-bold text-gold underline tracking-widest group-hover:text-text-main transition-colors">DETAILS</span>
                        <div className="flex gap-2">
                           <button onClick={(e) => { e.preventDefault(); /* save logic */ }} className="text-white/40 hover:text-red-500 transition-colors">
                              <Heart className="w-3 h-3" />
                           </button>
                           {property.phone && (
                            <span className="text-white/40 text-[9px] font-mono tracking-tighter self-center ml-2">{property.phone}</span>
                           )}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
          
          {/* Right Sidebar */}
          <div className="flex flex-col space-y-6">
            <div className="bg-bg-card p-6 border-l-2 border-gold">
              <h4 className="text-[10px] uppercase tracking-widest text-gold mb-4 flex items-center">
                Mortgage Help
              </h4>
              <div className="space-y-3">
                <p className="text-xs text-white/50 leading-relaxed">
                  Need help calculating monthly payments for property purchases or long-term leases? Use our details page calculator to estimate costs.
                </p>
                <div className="pt-4 border-t border-white/5">
                  <div className="text-[9px] uppercase tracking-tighter text-white/60 mb-1">Standard Interest Rate</div>
                  <div className="text-xl font-light text-gold">10.0%</div>
                </div>
              </div>
            </div>

            <div className="bg-gold/5 border border-gold/20 p-6 flex flex-col justify-between">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-white mb-2 font-bold">Admin Direct</h4>
                <p className="text-[10px] leading-relaxed text-white/50">Talk directly to Bstyled agents for verified listings and quick inspections.</p>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <a href="https://wa.me/2349050405695" target="_blank" rel="noreferrer" className="text-[#25D366] hover:text-[#20bd5a] transition-colors flex items-center gap-2 group">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                  </svg>
                  <span className="text-sm font-mono text-text-main group-hover:text-[#25D366] transition-colors">+234 905 040 5695</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="h-12 border-t border-white/5 flex items-center justify-between px-4 sm:px-10 text-[9px] text-white/30 uppercase tracking-[0.2em] bg-[#0A0A0A] shrink-0 mt-auto">
        <div className="truncate shrink">© {new Date().getFullYear()} BSTYLED HOMES ASABA</div>
        <div className="hidden sm:flex space-x-6">
          <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
          <span className="text-white/60 hover:text-gold transition-colors cursor-pointer">Connect with Us</span>
        </div>
      </footer>
    </div>
  );
}
