import React, { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { addProperty } from '../lib/db';
import { Property } from '../types';
import { ShieldAlert, PlusCircle, CheckCircle2, Home as HomeIcon, LogOut } from 'lucide-react';

export default function Admin() {
  const { user, isAdmin, loading, logOut } = useAuth();
  const [adding, setAdding] = useState(false);
  const [success, setSuccess] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [priceUnit, setPriceUnit] = useState<'year' | 'month'>('year');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('flat');
  const [bedrooms, setBedrooms] = useState('1');
  const [bathrooms, setBathrooms] = useState('1');
  const [phone, setPhone] = useState('+234 905 040 5695');
  const [images, setImages] = useState(''); // comma separated for now
  const [amenities, setAmenities] = useState('');

  if (loading) return <div className="min-h-screen bg-bg-main flex items-center justify-center text-gold font-mono text-sm tracking-widest uppercase">Loading...</div>;

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-bg-main text-center px-4 font-sans text-text-main">
        <ShieldAlert className="w-16 h-16 text-red-500 mb-6 opacity-80" />
        <h1 className="text-2xl font-light tracking-widest uppercase text-white mb-4">Access Denied</h1>
        <p className="text-white/40 max-w-md mb-8 text-sm leading-relaxed">You must be logged in as an administrator to view this page. If you are the owner, please ensure your email is added to the admins collection in Firebase.</p>
        <Link to="/" className="text-[10px] uppercase tracking-widest text-gold border-b border-gold/30 pb-1 hover:border-gold transition-colors">Return to Homepage</Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdding(true);
    setSuccess(false);

    try {
      const imgArray = images.split(',').map(s => s.trim()).filter(Boolean);
      const amenitiesArray = amenities.split(',').map(s => s.trim()).filter(Boolean);

      await addProperty({
        title,
        description,
        price: Number(price),
        priceUnit,
        location,
        propertyType,
        bedrooms: Number(bedrooms),
        bathrooms: Number(bathrooms),
        phone,
        images: imgArray.length > 0 ? imgArray : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80'],
        amenities: amenitiesArray,
        status: 'available',
        ownerId: user.uid,
      });

      setSuccess(true);
      // Reset form
      setTitle('');
      setDescription('');
      setPrice('');
      setLocation('');
      setImages('');
      setAmenities('');
    } catch (err) {
      console.error(err);
      alert("Failed to add property. See console.");
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-main text-text-main font-sans flex flex-col pb-20">
      <header className="w-full h-16 border-b border-gold/30 flex items-center justify-between px-4 sm:px-10 bg-bg-header sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 border-2 border-gold rotate-45 flex items-center justify-center shrink-0">
              <span className="text-gold font-bold -rotate-45 text-xs">B</span>
            </div>
            <span className="font-bold text-gold tracking-tighter sm:text-lg">Admin</span>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/" className="text-xs tracking-widest uppercase text-white/60 hover:text-gold cursor-pointer">View Site</Link>
          <button onClick={logOut} className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-gold hover:bg-gold/10 px-3 py-1.5 transition-colors border border-transparent hover:border-gold/30">
            Sign Out
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 mt-12 w-full">
        <div className="bg-bg-card p-6 sm:p-10 border border-white/5 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8 pb-6 border-b border-white/10">
            <div className="w-12 h-12 bg-bg-darker border border-gold/30 flex items-center justify-center shrink-0">
              <PlusCircle className="w-6 h-6 text-gold" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-light text-text-main tracking-tight">Add New Property</h1>
              <p className="text-[10px] uppercase tracking-widest text-white/40 mt-1">List a new house for rent to Bstyled Homes.</p>
            </div>
          </div>

          {success && (
            <div className="mb-8 p-4 bg-gold/10 text-gold flex items-center gap-3 border border-gold/30">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span className="text-sm font-medium tracking-wide">Property added successfully!</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="md:col-span-2">
                <label className="block text-[9px] uppercase tracking-widest text-gold mb-2">Title</label>
                <input required type="text" value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Beautiful 2-Bedroom Flat" className="w-full bg-bg-darker border-b border-white/20 focus:border-gold px-4 py-3 outline-none transition-colors text-text-main placeholder:text-white/20 text-sm" />
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-widest text-gold mb-2">Price (₦)</label>
                <input required type="number" value={price} onChange={e=>setPrice(e.target.value)} placeholder="500000" className="w-full bg-bg-darker border-b border-white/20 focus:border-gold px-4 py-3 outline-none transition-colors text-text-main placeholder:text-white/20 font-mono text-sm" />
              </div>
              
              <div>
                <label className="block text-[9px] uppercase tracking-widest text-gold mb-2">Per</label>
                <select value={priceUnit} onChange={e=>setPriceUnit(e.target.value as any)} className="w-full bg-bg-darker border-b border-white/20 focus:border-gold px-4 py-3 outline-none transition-colors text-text-main text-sm">
                  <option value="year" className="text-black">Year</option>
                  <option value="month" className="text-black">Month</option>
                </select>
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-widest text-gold mb-2">Location</label>
                <input required type="text" value={location} onChange={e=>setLocation(e.target.value)} placeholder="e.g. Okpanam Road, Asaba" className="w-full bg-bg-darker border-b border-white/20 focus:border-gold px-4 py-3 outline-none transition-colors text-text-main placeholder:text-white/20 text-sm" />
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-widest text-gold mb-2">House Type</label>
                <select value={propertyType} onChange={e=>setPropertyType(e.target.value)} className="w-full bg-bg-darker border-b border-white/20 focus:border-gold px-4 py-3 outline-none transition-colors text-text-main text-sm">
                  <option value="flat" className="text-black">Flat / Apartment</option>
                  <option value="duplex" className="text-black">Duplex</option>
                  <option value="bungalow" className="text-black">Bungalow</option>
                  <option value="self-contain" className="text-black">Self Contain</option>
                </select>
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-widest text-gold mb-2">Bedrooms</label>
                <input required type="number" value={bedrooms} onChange={e=>setBedrooms(e.target.value)} className="w-full bg-bg-darker border-b border-white/20 focus:border-gold px-4 py-3 outline-none transition-colors text-text-main font-mono text-sm" />
              </div>
              
              <div>
                <label className="block text-[9px] uppercase tracking-widest text-gold mb-2">Bathrooms</label>
                <input required type="number" value={bathrooms} onChange={e=>setBathrooms(e.target.value)} className="w-full bg-bg-darker border-b border-white/20 focus:border-gold px-4 py-3 outline-none transition-colors text-text-main font-mono text-sm" />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[9px] uppercase tracking-widest text-gold mb-2">Image URLs (comma separated)</label>
                <input type="text" value={images} onChange={e=>setImages(e.target.value)} placeholder="https://..., https://..." className="w-full bg-bg-darker border-b border-white/20 focus:border-gold px-4 py-3 outline-none transition-colors text-text-main placeholder:text-white/20 text-sm font-mono" />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[9px] uppercase tracking-widest text-gold mb-2">Amenities (comma separated)</label>
                <input type="text" value={amenities} onChange={e=>setAmenities(e.target.value)} placeholder="Tiled, Borehole Water, Fenced, Pre-paid Meter" className="w-full bg-bg-darker border-b border-white/20 focus:border-gold px-4 py-3 outline-none transition-colors text-text-main placeholder:text-white/20 text-sm" />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[9px] uppercase tracking-widest text-gold mb-2">Phone Number</label>
                <input required type="text" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+234 905 040 5695" className="w-full bg-bg-darker border-b border-white/20 focus:border-gold px-4 py-3 outline-none transition-colors text-text-main placeholder:text-white/20 text-sm font-mono" />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[9px] uppercase tracking-widest text-gold mb-2">Description</label>
                <textarea required rows={5} value={description} onChange={e=>setDescription(e.target.value)} placeholder="Detailed description of the property..." className="w-full bg-bg-darker border-b border-white/20 focus:border-gold px-4 py-3 outline-none transition-colors text-text-main placeholder:text-white/20 text-sm resize-none"></textarea>
              </div>
            </div>

            <button disabled={adding} type="submit" className="w-full bg-gold hover:bg-gold-hover text-black font-bold py-4 px-4 uppercase tracking-widest transition-colors disabled:opacity-50">
              {adding ? 'Publishing...' : 'Publish Listing'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
