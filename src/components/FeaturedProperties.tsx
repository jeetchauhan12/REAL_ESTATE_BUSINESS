/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, BedDouble, Bath, Maximize, PhoneCall, CalendarRange, CheckSquare, X, Send } from 'lucide-react';
import { Property, SearchFilters } from '../types';

interface FeaturedPropertiesProps {
  properties: Property[];
  searchFilters: SearchFilters;
  onInquirySubmitted: (lead: {
    name: string;
    email: string;
    phone: string;
    propertyType: string;
    budget: string;
    message: string;
    propertyName?: string;
  }) => void;
}

export default function FeaturedProperties({
  properties,
  searchFilters,
  onInquirySubmitted,
}: FeaturedPropertiesProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [scheduleProperty, setScheduleProperty] = useState<Property | null>(null);

  // Form states for modal lead submissions
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadMsg, setLeadMsg] = useState('');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const categories = ['All', 'Residential', 'Commercial', 'Apartments', 'Villas', 'Plots', 'Investment'];

  // Helper formatting for Rupees
  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Crore`;
    }
    return `₹${(price / 100000).toFixed(1)} Lakh`;
  };

  // Filter properties logic in real-time
  const filteredProperties = properties.filter((prop) => {
    // 1. Navbar Category Filter
    if (activeCategory !== 'All') {
      const cat = activeCategory.toLowerCase();
      if (cat === 'residential' && prop.type !== 'Villa' && prop.type !== 'Apartment') return false;
      if (cat === 'commercial' && prop.type !== 'Commercial') return false;
      if (cat === 'apartments' && prop.type !== 'Apartment') return false;
      if (cat === 'villas' && prop.type !== 'Villa') return false;
      if (cat === 'plots' && prop.type !== 'Plot') return false;
      if (cat === 'investment' && prop.type !== 'Investment') return false;
    }

    // 2. Search Section Advanced Filter
    const sf = searchFilters;
    if (sf.propertyType !== 'All' && prop.type !== sf.propertyType) return false;
    
    // Budget Ranges
    if (sf.budgetRange !== 'All') {
      if (sf.budgetRange === 'under-5cr' && prop.price >= 50000000) return false;
      if (sf.budgetRange === '5cr-15cr' && (prop.price < 50000000 || prop.price > 150000000)) return false;
      if (sf.budgetRange === '15cr-30cr' && (prop.price < 150000000 || prop.price > 300000000)) return false;
      if (sf.budgetRange === 'over-30cr' && prop.price <= 300000000) return false;
    }

    // Search query city
    if (sf.city !== 'All' && !prop.location.toLowerCase().includes(sf.city.toLowerCase())) return false;

    // Search query area
    if (sf.area !== 'All' && !prop.areaSize.toLowerCase().includes(sf.area.toLowerCase())) return false;

    // Bedrooms
    if (sf.bedrooms !== 'All') {
      if (sf.bedrooms === '5+' && (prop.bedrooms || 0) < 5) return false;
      if (sf.bedrooms !== '5+' && prop.bedrooms !== parseInt(sf.bedrooms)) return false;
    }

    // Bathrooms
    if (sf.bathrooms !== 'All') {
      if (sf.bathrooms === '4+' && (prop.bathrooms || 0) < 4) return false;
      if (sf.bathrooms !== '4+' && prop.bathrooms !== parseInt(sf.bathrooms)) return false;
    }

    return true;
  });

  const handleDetailsSubmit = (e: React.FormEvent, isVisit: boolean, labelName?: string) => {
    e.preventDefault();
    if (!leadName || !leadPhone) return;

    onInquirySubmitted({
      name: leadName,
      email: leadEmail,
      phone: leadPhone,
      propertyType: selectedProperty?.type ?? scheduleProperty?.type ?? 'Inquiry',
      budget: formatPrice(selectedProperty?.price ?? scheduleProperty?.price ?? 0),
      message: leadMsg || `Interested in scheduling a private site visit for ${labelName}`,
      propertyName: labelName
    });

    // Reset fields
    setLeadName('');
    setLeadEmail('');
    setLeadPhone('');
    setLeadMsg('');
    
    setSelectedProperty(null);
    setScheduleProperty(null);

    // Toast triggers
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 4000);
  };

  return (
    <section id="properties" className="py-24 bg-white dark:bg-[#0A0A0A] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Typography Title Section */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-amber-600 dark:text-amber-400 uppercase">
            SECURE ACQUISITIONS
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif text-neutral-900 dark:text-white tracking-tight">
            Our Elite Holdings Portfolio
          </h2>
          <p className="mt-3 text-neutral-500 dark:text-neutral-400 text-sm font-sans max-w-xl mx-auto">
            Each listing is owned, built, or legally secured by our primary holding office. No middleman, direct legal transparency.
          </p>
          <div className="w-16 h-1 bg-amber-500 mt-4 mx-auto rounded" />
        </div>

        {/* Section Filters Nav Toolbar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4.5 py-2 text-xs font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-neutral-900 dark:bg-amber-500 text-white dark:text-black rounded-sm font-semibold'
                  : 'bg-neutral-50 hover:bg-neutral-100 dark:bg-neutral-950 dark:hover:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border border-neutral-150 dark:border-neutral-900'
              }`}
            >
              {cat === 'All' ? 'All Holdings' : cat}
            </button>
          ))}
        </div>

        {/* Property cards dynamic container count summary */}
        <div className="flex justify-between items-center text-xs font-mono mb-6 text-neutral-400">
          <span>Displaying {filteredProperties.length} elite assets</span>
          {activeCategory !== 'All' && <span>Categorized as {activeCategory}</span>}
        </div>

        {/* Properties Dynamic Grid wrapper */}
        {filteredProperties.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-neutral-200 dark:border-neutral-900 rounded-lg max-w-xl mx-auto">
            <span className="text-base text-neutral-800 dark:text-neutral-300 block mb-2 font-serif font-semibold">No Assets Match Filters</span>
            <span className="text-xs text-neutral-500">Try modifying your search criteria or reset to default formats.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((prop) => (
              <motion.article
                key={prop.id}
                layoutId={`card-${prop.id}`}
                className="group relative rounded-lg overflow-hidden bg-white dark:bg-[#0c0c0c] border border-neutral-150 dark:border-white/5 hover:border-amber-500/20 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col"
              >
                {/* Visual Header Image Container */}
                <div className="relative h-64 overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                  {prop.isFeatured && (
                    <span className="absolute top-4 left-4 z-10 px-3 py-1 bg-amber-500 text-black text-[10px] font-mono uppercase tracking-widest font-bold rounded-sm shadow-md">
                      Owner Core Holding
                    </span>
                  )}
                  <span className="absolute top-4 right-4 z-10 px-2.5 py-0.5 bg-neutral-900/80 backdrop-blur text-white text-[9px] font-mono rounded-full border border-white/10 uppercase tracking-widest">
                    {prop.tag}
                  </span>
                  
                  <img
                    src={prop.image}
                    alt={prop.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                  
                  {/* Embedded Price Tag on Thumbnail */}
                  <div className="absolute bottom-4 left-4 text-white">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] block font-semibold">
                      Owner Direct Capital
                    </span>
                    <span className="text-xl font-mono tracking-tight font-bold">
                      {formatPrice(prop.price)}
                    </span>
                  </div>
                </div>

                {/* Body Details Card */}
                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-amber-600 dark:text-amber-400 font-bold mb-1">
                    {prop.type} Format
                  </span>
                  <h3 className="font-serif text-lg text-neutral-905 dark:text-white font-semibold group-hover:text-amber-550 dark:group-hover:text-amber-450 transition-colors">
                    {prop.name}
                  </h3>
                  
                  <span className="mt-2 text-xs text-neutral-450 dark:text-neutral-400 font-sans flex items-center space-x-1">
                    <MapPin className="h-3.5 w-3.5 text-amber-500" />
                    <span>{prop.location}</span>
                  </span>

                  <p className="mt-4 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans line-clamp-2">
                    {prop.description}
                  </p>

                  <div className="h-px bg-neutral-100 dark:bg-neutral-900 my-5" />

                  {/* Attributes Badges: Beds, Baths, Size */}
                  <div className="grid grid-cols-3 gap-2.5 text-[11px] font-mono text-neutral-450 dark:text-neutral-450 mb-6">
                    <div className="flex items-center space-x-1 bg-neutral-50 dark:bg-neutral-950 p-2 rounded">
                      <BedDouble className="h-3.5 w-3.5 text-amber-500" />
                      <span>{prop.bedrooms ? `${prop.bedrooms} Bed` : 'N/A'}</span>
                    </div>
                    <div className="flex items-center space-x-1 bg-neutral-50 dark:bg-neutral-950 p-2 rounded">
                      <Bath className="h-3.5 w-3.5 text-amber-500" />
                      <span>{prop.bathrooms ? `${prop.bathrooms} Bath` : 'N/A'}</span>
                    </div>
                    <div className="flex items-center space-x-1 bg-neutral-50 dark:bg-neutral-950 p-2 rounded col-span-1">
                      <Maximize className="h-3.5 w-3.5 text-amber-500" />
                      <span className="truncate">{prop.areaSize}</span>
                    </div>
                  </div>

                  {/* Primary Call Action Buttons */}
                  <div className="mt-auto grid grid-cols-2 gap-3 pt-2">
                    <button
                      onClick={() => setSelectedProperty(prop)}
                      className="py-2.5 text-center text-xs font-mono border border-neutral-200 dark:border-neutral-900 text-neutral-700 dark:text-neutral-350 bg-neutral-50 dark:bg-neutral-950 hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-sm cursor-pointer transition-colors"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => setScheduleProperty(prop)}
                      className="py-2.5 text-center text-xs font-mono font-bold bg-amber-500 hover:bg-amber-600 text-black rounded-sm shadow cursor-pointer transition-colors"
                    >
                      Schedule Visit
                    </button>
                  </div>
                </div>

              </motion.article>
            ))}
          </div>
        )}

      </div>

      {/* Property Details Modal */}
      <AnimatePresence>
        {selectedProperty && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProperty(null)}
              className="absolute inset-0 bg-black/80"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-4xl bg-white dark:bg-neutral-950 rounded-xl overflow-hidden shadow-2xl border border-neutral-200 dark:border-neutral-900 max-h-[90vh] overflow-y-auto z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProperty(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/85 z-10 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Left side Image & Features List */}
                <div className="relative bg-neutral-100 dark:bg-neutral-900 flex flex-col justify-between">
                  <img
                    src={selectedProperty.image}
                    alt={selectedProperty.name}
                    className="w-full h-64 md:h-[100%] object-cover absolute inset-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-neutral-950/50 z-0" />
                  
                  {/* Floating Tags */}
                  <div className="relative p-6 z-10 flex flex-col justify-between h-full min-h-[300px] text-white">
                    <span className="self-start px-2 py-1 bg-amber-500 text-black text-[10px] font-mono tracking-widest uppercase font-bold rounded">
                      {selectedProperty.tag}
                    </span>
                    
                    <div className="mt-auto">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 block font-bold mb-1">
                        Secured Direct Price
                      </span>
                      <span className="text-3xl font-mono font-bold block mb-4">
                        {formatPrice(selectedProperty.price)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Side Text & Inquiry Submission Form */}
                <div className="p-8 pb-10 space-y-6">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-amber-550 dark:text-amber-400 block font-bold">
                      {selectedProperty.type} Holder Specs
                    </span>
                    <h3 className="font-serif text-2xl text-neutral-900 dark:text-white font-semibold mt-1">
                      {selectedProperty.name}
                    </h3>
                    <p className="text-xs text-neutral-450 mt-1 dark:text-neutral-400 flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-amber-500" />
                      {selectedProperty.location}
                    </p>
                  </div>

                  <p className="text-xs text-neutral-600 dark:text-neutral-350 leading-relaxed font-sans">
                    {selectedProperty.description}
                  </p>

                  {/* Amenities highlights */}
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-bold block mb-3">
                      Exclusive Premium Amenities
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedProperty.features.map((feat) => (
                        <div key={feat} className="text-xs font-sans text-neutral-700 dark:text-neutral-350 flex items-center gap-1.5">
                          <CheckSquare className="h-3.5 w-3.5 text-amber-500 flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="h-px bg-neutral-100 dark:bg-neutral-900" />

                  {/* Submission Form */}
                  <form onSubmit={(e) => handleDetailsSubmit(e, false, selectedProperty.name)} className="space-y-4">
                    <span className="text-xs font-mono font-semibold text-neutral-450 dark:text-neutral-400 block uppercase tracking-wider">
                      Direct Negotiation Booking
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Your Name *"
                        required
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        className="p-3 text-xs bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 rounded focus:border-amber-500 outline-none w-full"
                      />
                      <input
                        type="tel"
                        placeholder="Contact Phone *"
                        required
                        value={leadPhone}
                        onChange={(e) => setLeadPhone(e.target.value)}
                        className="p-3 text-xs bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 rounded focus:border-amber-500 outline-none w-full"
                      />
                    </div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      className="p-3 text-xs bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 rounded focus:border-amber-500 outline-none w-full"
                    />
                    <textarea
                      placeholder="Add brief message or preferred timing..."
                      value={leadMsg}
                      onChange={(e) => setLeadMsg(e.target.value)}
                      rows={2}
                      className="p-3 text-xs bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 rounded focus:border-amber-500 outline-none w-full resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-black text-xs font-mono uppercase tracking-widest font-bold rounded-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Inquire Premium Booking
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Schedule Visit Modal */}
      <AnimatePresence>
        {scheduleProperty && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setScheduleProperty(null)}
              className="absolute inset-0 bg-black/80"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-md bg-white dark:bg-neutral-950 p-8 rounded-xl shadow-2xl border border-neutral-205 dark:border-neutral-900 z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setScheduleProperty(null)}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-200 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center mb-6">
                <div className="p-3 rounded-full bg-amber-500/10 text-amber-500 w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <CalendarRange className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl text-neutral-900 dark:text-white font-semibold">
                  Schedule Private Site Visit
                </h3>
                <p className="text-xs text-neutral-500 mt-1 dark:text-neutral-400">
                  Pre-filled asset: <span className="text-amber-600 dark:text-amber-400 font-bold">{scheduleProperty.name}</span>
                </p>
              </div>

              <form onSubmit={(e) => handleDetailsSubmit(e, true, scheduleProperty.name)} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Full Name *"
                  required
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  className="p-3 text-xs bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 rounded w-full outline-none focus:border-amber-500"
                />
                
                <input
                  type="tel"
                  placeholder="Contact Mobile Number *"
                  required
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  className="p-3 text-xs bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 rounded w-full outline-none focus:border-amber-500"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                  className="p-3 text-xs bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 rounded w-full outline-none focus:border-amber-500"
                />

                <textarea
                  placeholder="Tell us your available timings (e.g., Saturday afternoon, Tuesday morning)..."
                  value={leadMsg}
                  onChange={(e) => setLeadMsg(e.target.value)}
                  rows={3}
                  className="p-3 text-xs bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 rounded w-full outline-none focus:border-amber-500 resize-none"
                />

                <button
                  type="submit"
                  className="w-full py-3.5 bg-amber-500 hover:bg-amber-600 font-bold text-black text-xs font-mono tracking-widest uppercase rounded cursor-pointer transition-transform duration-300"
                >
                  Book Chauffeured Site Run
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Real-time Toast Notifications */}
      {showSuccessToast && (
        <div className="fixed bottom-6 right-6 z-55">
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            className="p-4 rounded-xl shadow-lg border border-emerald-500/20 bg-neutral-900 text-white flex items-center space-x-3 max-w-sm"
          >
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
              <CheckSquare className="h-5 w-5" />
            </div>
            <div>
              <span className="font-serif text-sm block font-bold text-white">Inquiry Filed Instantly</span>
              <span className="text-[11px] text-neutral-400 font-sans block">Our direct relations officer will reach out on your mobile shortly.</span>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
