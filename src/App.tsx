/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchSection from './components/SearchSection';
import FeaturedProperties from './components/FeaturedProperties';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import PropertyGallery from './components/PropertyGallery';
import HappyClients from './components/HappyClients';
import Services from './components/Services';
import Achievements from './components/Achievements';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import OwnerPortal from './components/OwnerPortal';

import { PROPERTIES } from './data';
import { SearchFilters, ContactLead } from './types';
import { Sparkles, CalendarRange, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showCRM, setShowCRM] = useState(false);
  const [showConsultationModal, setShowConsultationModal] = useState(false);
  const [prefilledProperty, setPrefilledProperty] = useState<string | undefined>(undefined);

  // Advanced filters state
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    propertyType: 'All',
    budgetRange: 'All',
    city: 'All',
    area: 'All',
    bedrooms: 'All',
    bathrooms: 'All',
  });

  // Client leads memory - initialized with a sample lead explaining portal function
  const [leads, setLeads] = useState<ContactLead[]>([
    {
      name: 'Suhail Singhal',
      email: 'singhal@suhailventure.com',
      phone: '+91 99333 44455',
      propertyType: 'Penthouse',
      budget: '₹32.00 Crore',
      message: 'Seeking a private verification walkthrough session for the Starlight Sky Penthouse directly. Pre-screened with HDFC bank wealth clearance.',
      propertyName: 'Starlight Sky Penthouse',
      timestamp: '2026-06-07 04:00'
    }
  ]);

  const [showConsultationSuccess, setShowConsultationSuccess] = useState(false);

  // Form inside Consultation Modal
  const [modalName, setModalName] = useState('');
  const [modalPhone, setModalPhone] = useState('');
  const [modalEmail, setModalEmail] = useState('');
  const [modalMsg, setModalMsg] = useState('');

  // Apply visual theme to document body
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Add new lead
  const handleAddLead = (leadDetails: Omit<ContactLead, 'timestamp'>) => {
    const formatTime = () => {
      const now = new Date();
      return now.toISOString().replace('T', ' ').substring(0, 16);
    };

    const newLead: ContactLead = {
      ...leadDetails,
      timestamp: formatTime()
    };

    setLeads((prev) => [newLead, ...prev]);
  };

  const handleClearLeads = () => {
    setLeads([]);
  };

  // Core callback trigger from header consultation cta
  const openConsultationWithPreFill = (propertyName?: string) => {
    setPrefilledProperty(propertyName);
    setShowConsultationModal(true);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalName || !modalPhone) return;

    handleAddLead({
      name: modalName,
      email: modalEmail,
      phone: modalPhone,
      propertyType: prefilledProperty ? 'Villa' : 'Premium Inquiry',
      budget: '₹15 Cr - ₹30 Cr',
      message: modalMsg || `Requested premium callback consultation. Prefilled holding option: ${prefilledProperty || 'None'}`,
      propertyName: prefilledProperty
    });

    closeConsultation();
    setShowConsultationSuccess(true);
    setTimeout(() => setShowConsultationSuccess(false), 4500);
  };

  const closeConsultation = () => {
    setModalName('');
    setModalPhone('');
    setModalEmail('');
    setModalMsg('');
    setPrefilledProperty(undefined);
    setShowConsultationModal(false);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-850 dark:text-neutral-200 selection:bg-amber-500 selection:text-neutral-950 font-sans transition-colors duration-300">
      
      {/* 1. Header Toolbar */}
      <Header
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onOpenConsultation={openConsultationWithPreFill}
        onViewOwnerPortal={() => setShowCRM(true)}
        leadsCount={leads.length}
      />

      {/* 2. Full-Screen Cinematic Hero */}
      <Hero onOpenConsultation={() => openConsultationWithPreFill()} />

      {/* 3. Floating Modular Search Bar section */}
      <SearchSection onSearch={setSearchFilters} />

      {/* 4. Filtered property catalog grid */}
      <FeaturedProperties
        properties={PROPERTIES}
        searchFilters={searchFilters}
        onInquirySubmitted={handleAddLead}
      />

      {/* 5. Founder narrative and business about columns */}
      <About />

      {/* 6. Why Choose Direct-Owner Portfolio pillars */}
      <WhyChooseUs />

      {/* 7. Infinite Auto testimonials, Success metrics, and Google Reviews */}
      <HappyClients />

      {/* 8. Structural Architectural gallery masonry with lightbox */}
      <PropertyGallery />

      {/* 9. Specialized Services suite list */}
      <Services />

      {/* 10. Counting Milestone Badges */}
      <Achievements />

      {/* 11. FAQ Accordions */}
      <FAQ />

      {/* 12. Office Coordinates and WhatsApp Consultations */}
      <Contact onLeadSubmitted={handleAddLead} />

      {/* 13. High end brand footer block */}
      <Footer />

      {/* 14. Slide-Drawer CRM Admin System for Owners */}
      <OwnerPortal
        isOpen={showCRM}
        onClose={() => setShowCRM(false)}
        leads={leads}
        onClearLeads={handleClearLeads}
      />

      {/* 15. Premium Consultation Modal Overlay */}
      <AnimatePresence>
        {showConsultationModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeConsultation}
              className="absolute inset-0 bg-black/75 backdrop-blur-xs"
            />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-white dark:bg-neutral-950 p-8 rounded-xl shadow-2xl border border-neutral-150 dark:border-neutral-900 z-10"
            >
              {/* Close pin */}
              <button
                onClick={closeConsultation}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-200 cursor-pointer"
                aria-label="Close scheduler"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center mb-6">
                <div className="p-3 bg-amber-500/10 text-amber-500 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <CalendarRange className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-neutral-900 dark:text-white">
                  Schedule Direct Private Registry Guidance
                </h3>
                {prefilledProperty ? (
                  <p className="text-xs text-neutral-450 dark:text-neutral-400 mt-1">
                    Holdings Pre-selection: <span className="text-amber-550 dark:text-amber-400 font-bold">{prefilledProperty}</span>
                  </p>
                ) : (
                  <p className="text-xs text-neutral-450 dark:text-neutral-400 mt-1">
                    Submit coordinates for a private consulting brief.
                  </p>
                )}
              </div>

              <form onSubmit={handleModalSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Full Name *"
                  required
                  value={modalName}
                  onChange={(e) => setModalName(e.target.value)}
                  className="p-3 text-xs bg-neutral-50 dark:bg-neutral-900 border border-neutral-155 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 outline-none focus:border-amber-500 w-full rounded"
                />

                <input
                  type="tel"
                  placeholder="Primary Coordinate Phone Number *"
                  required
                  value={modalPhone}
                  onChange={(e) => setModalPhone(e.target.value)}
                  className="p-3 text-xs bg-neutral-50 dark:bg-neutral-900 border border-neutral-155 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 outline-none focus:border-amber-500 w-full rounded"
                />

                <input
                  type="email"
                  placeholder="Secure Email"
                  value={modalEmail}
                  onChange={(e) => setModalEmail(e.target.value)}
                  className="p-3 text-xs bg-neutral-50 dark:bg-neutral-900 border border-neutral-155 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 outline-none focus:border-amber-500 w-full rounded"
                />

                <textarea
                  placeholder="Mention brief schedule timing options or investment sectors..."
                  value={modalMsg}
                  onChange={(e) => setModalMsg(e.target.value)}
                  rows={3}
                  className="p-3 text-xs bg-neutral-50 dark:bg-neutral-900 border border-neutral-155 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 outline-none focus:border-amber-500 w-full rounded resize-none"
                />

                <button
                  type="submit"
                  className="w-full py-3.5 bg-amber-500 hover:bg-amber-600 font-bold text-black text-xs font-mono uppercase tracking-widest rounded transition-all cursor-pointer"
                >
                  Submit Callback Registry
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Success submit alert toast for General consultation modal submissions */}
      {showConsultationSuccess && (
        <div className="fixed bottom-6 right-6 z-55">
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            className="p-5 bg-neutral-900 border border-amber-500/20 text-white rounded-xl shadow-xl max-w-sm flex items-start space-x-3"
          >
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="font-serif text-sm block font-bold text-white">Registry Confirmed Success</span>
              <span className="text-[11.5px] text-neutral-450 font-sans block mt-0.5">Your private capital brief has been cataloged. Our direct relations director will establish phone contact shortly.</span>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}
