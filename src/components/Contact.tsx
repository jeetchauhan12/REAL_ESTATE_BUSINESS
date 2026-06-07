/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageSquareCode, Sparkles, ExternalLink, ShieldCheck } from 'lucide-react';

interface ContactProps {
  onLeadSubmitted: (lead: {
    name: string;
    email: string;
    phone: string;
    propertyType: string;
    budget: string;
    message: string;
  }) => void;
}

export default function Contact({ onLeadSubmitted }: ContactProps) {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formType, setFormType] = useState('Villa');
  const [formBudget, setFormBudget] = useState('5cr-15cr');
  const [formMsg, setFormMsg] = useState('');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Office Coordinate Mock variables for Map Zoom
  const [mapZoom, setMapZoom] = useState(14);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPhone) return;

    onLeadSubmitted({
      name: formName,
      email: formEmail,
      phone: formPhone,
      propertyType: formType,
      budget: formBudget === 'under-5cr' ? 'Under ₹5 Cr' : formBudget === '5cr-15cr' ? '₹5 Cr - ₹15 Cr' : formBudget === '15cr-30cr' ? '₹15 Cr - ₹30 Cr' : 'Over ₹30 Cr',
      message: formMsg || 'Requested general real estate consultation.'
    });

    // Reset Form Fields after submission
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormMsg('');

    // Trigger Toast
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 4500);
  };

  // WhatsApp click handler helper
  const triggerWhatsApp = () => {
    const text = encodeURIComponent("Greetings Vardhan Estates team, I would like to schedule a private walkthrough consultation of your direct direct ownership holdings.");
    window.open(`https://wa.me/919999999999?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-neutral-50 dark:bg-[#0A0A0A] border-t border-neutral-100 dark:border-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contact Header text */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-amber-606 dark:text-amber-400 uppercase">
            REACH OUT CONFIDENTIALLY
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif text-neutral-900 dark:text-white tracking-tight">
            Schedule a Private Consultation
          </h2>
          <div className="w-16 h-1 bg-amber-500 mt-4 mx-auto rounded" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: Contact Methods / Coordinates (4 cols) */}
          <div className="lg:col-span-4 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 block uppercase tracking-wider">
                Direct Principal Channels
              </span>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans font-light">
                Our main office prioritizes absolute discretion. Contact the founder’s personal executive relations coordinator directly below.
              </p>

              {/* Direct Details Item Cards */}
              <div className="space-y-4">
                <a
                  href="tel:+919999999999"
                  className="p-5 rounded-lg bg-white dark:bg-[#0c0c0c] border border-neutral-150 dark:border-white/5 group flex items-center space-x-4 transition-all duration-300 hover:border-amber-500/30"
                >
                  <div className="p-3 rounded bg-amber-500/10 text-amber-550 dark:text-amber-400 group-hover:scale-105 duration-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-neutral-405 block">Voice Line</span>
                    <span className="text-sm font-semibold text-neutral-900 dark:text-white block">+91 99999 99999</span>
                  </div>
                </a>

                <div
                  onClick={triggerWhatsApp}
                  className="p-5 rounded-lg bg-white dark:bg-[#0c0c0c] border border-neutral-150 dark:border-white/5 group flex items-center space-x-4 transition-all duration-300 hover:border-amber-500/30 cursor-pointer"
                >
                  <div className="p-3 rounded bg-emerald-500/10 text-emerald-500 group-hover:scale-105 duration-300">
                    <MessageSquareCode className="h-5 w-5" />
                  </div>
                  <div className="flex-grow flex items-center justify-between pr-2">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-neutral-405 block">Secure WhatsApp</span>
                      <span className="text-sm font-semibold text-neutral-900 dark:text-white block">WhatsApp Direct Chat</span>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 text-neutral-400 group-hover:text-emerald-500" />
                  </div>
                </div>

                <a
                  href="mailto:contact@vardhanestates.com"
                  className="p-5 rounded-lg bg-white dark:bg-[#0c0c0c] border border-neutral-150 dark:border-white/5 group flex items-center space-x-4 transition-all duration-300 hover:border-amber-500/30"
                >
                  <div className="p-3 rounded bg-sky-500/10 text-sky-500 group-hover:scale-105 duration-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-neutral-405 block">Email Channel</span>
                    <span className="text-sm font-semibold text-neutral-900 dark:text-white block">contact@vardhanestates.com</span>
                  </div>
                </a>

                <div className="p-5 rounded-lg bg-white dark:bg-[#0c0c0c] border border-neutral-150 dark:border-white/5 flex items-start space-x-4">
                  <div className="p-3 rounded bg-purple-500/10 text-purple-400 mt-0.5">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-neutral-405 block">Principal Suite</span>
                    <span className="text-xs text-neutral-700 dark:text-neutral-400 leading-relaxed font-sans block mt-1">
                      Level 12, Maker Chambers IV,<br />
                      Nariman Point, Mumbai 400021<br />
                      Maharashtra, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick security trust stamp */}
            <div className="p-4 bg-amber-500/5 rounded border border-amber-500/10 text-[11px] text-neutral-500 dark:text-neutral-400 flex items-start gap-2 select-none">
              <ShieldCheck className="h-4.5 w-4.5 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>We pledge never to sell or distribute your private coordinate credentials to third-party telemarketing firms.</span>
            </div>
          </div>

          {/* Column 2: Lead Inquiry Form (4 cols) */}
          <div className="lg:col-span-4 bg-white dark:bg-[#0c0c0c] p-8 rounded-xl border border-neutral-150 dark:border-white/5 shadow-sm flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="space-y-4">
              <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 block uppercase tracking-wider mb-2">
                Inquiry Registry
              </span>

              <div className="space-y-3.5">
                <div>
                  <label className="text-[10px] font-mono uppercase text-neutral-450 dark:text-neutral-400 block mb-1 font-semibold">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Suhail Singhal"
                    className="p-3 text-xs bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 rounded w-full outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono uppercase text-neutral-450 dark:text-neutral-400 block mb-1 font-semibold">Mobile Phone *</label>
                    <input
                      type="tel"
                      required
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      placeholder="+91 98XXX XXX55"
                      className="p-3 text-xs bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 rounded w-full outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase text-neutral-450 dark:text-neutral-400 block mb-1 font-semibold">Email Destination</label>
                    <input
                      type="email"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="name@personal.com"
                      className="p-3 text-xs bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 rounded w-full outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono uppercase text-neutral-450 dark:text-neutral-400 block mb-1 font-semibold">Asset Format</label>
                    <select
                      value={formType}
                      onChange={(e) => setFormType(e.target.value)}
                      className="p-3 text-xs bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-905 text-neutral-800 dark:text-neutral-200 rounded w-full outline-none focus:border-amber-500 cursor-pointer"
                    >
                      <option value="Villa">Luxury Villa</option>
                      <option value="Apartment">Sky Penthouse</option>
                      <option value="Commercial">Commercial HQ</option>
                      <option value="Plot">Private Land Plot</option>
                      <option value="Investment">Leasing Asset</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase text-neutral-450 dark:text-neutral-400 block mb-1 font-semibold">Capital Allocation</label>
                    <select
                      value={formBudget}
                      onChange={(e) => setFormBudget(e.target.value)}
                      className="p-3 text-xs bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-905 text-neutral-800 dark:text-neutral-200 rounded w-full outline-none focus:border-amber-500 cursor-pointer"
                    >
                      <option value="under-5cr">Under ₹5 Crore</option>
                      <option value="5cr-15cr">₹5 Cr - ₹15 Cr</option>
                      <option value="15cr-30cr">₹15 Cr - ₹30 Cr</option>
                      <option value="over-30cr">Over ₹30 Crore</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono uppercase text-neutral-450 dark:text-neutral-400 block mb-1 font-semibold">Inquiry Specifics</label>
                  <textarea
                    value={formMsg}
                    onChange={(e) => setFormMsg(e.target.value)}
                    rows={4}
                    placeholder="Briefly detail your structural preferences, plot area sizing benchmarks, or scheduling availability..."
                    className="p-3 text-xs bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 text-neutral-800 dark:text-neutral-200 rounded w-full outline-none focus:border-amber-500 resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-4 py-3 bg-amber-500 hover:bg-amber-600 text-black text-xs font-mono uppercase tracking-widest font-bold rounded-sm shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                Submit Direct Registry
              </button>
            </form>
          </div>

          {/* Column 3: Interactive Map Mock (4 cols) */}
          <div className="lg:col-span-4 rounded-xl overflow-hidden border border-neutral-205 dark:border-neutral-900/60 shadow-sm flex flex-col justify-between p-6 bg-neutral-900 text-white min-h-[350px]">
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-450 font-bold">
                  Sovereign Headquarters Map
                </span>
                <span className="text-[10px] font-mono text-neutral-400">
                  Zoom {mapZoom}x
                </span>
              </div>
              
              {/* Actual Graphic Grid Mock Map */}
              <div className="h-64 bg-neutral-950 rounded-lg border border-neutral-800 relative overflow-hidden flex flex-col justify-between p-4 font-mono text-[9px] text-neutral-500 select-none">
                {/* Horizontal & Vertical grid lines for mapping aesthetic */}
                <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 pointer-events-none opacity-20">
                  {[...Array(36)].map((_, i) => (
                    <div key={i} className="border-t border-l border-neutral-700" />
                  ))}
                </div>

                <div className="relative z-10 flex justify-between">
                  <span>LAT: 18.9276 N</span>
                  <span>LNG: 72.8211 E</span>
                </div>

                {/* Ocean vector backdrop */}
                <div className="absolute bottom-4 left-6 text-neutral-800 text-[35px] font-bold select-none z-0 transform -rotate-12 pointer-events-none">
                  Arabian Sea
                </div>

                {/* Central pin marker */}
                <div className="absolute top-[48%] left-[45%] z-10 transform -translate-x-1/2 -translate-y-1/2 text-center">
                  <motion.div
                    animate={{ scale: [1, 1.25, 1] }}
                    transition={{ repeat: Infinity, duration: 2.2 }}
                    className="p-1 px-2.5 rounded bg-amber-500 text-neutral-950 font-bold uppercase text-[8px] flex items-center gap-1 shadow-lg"
                  >
                    <MapPin className="h-2.5 w-2.5 fill-current" />
                    <span>Vardhan HQ</span>
                  </motion.div>
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mx-auto mt-0.5 animate-ping" />
                </div>

                {/* Satellite map zooms */}
                <div className="relative z-10 flex justify-between items-end mt-auto">
                  <span>Nariman Point Circle</span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setMapZoom(prev => Math.max(10, prev - 1))}
                      className="px-2 py-1 bg-neutral-900 border border-neutral-800 text-white rounded cursor-pointer"
                    >
                      -
                    </button>
                    <button
                      onClick={() => setMapZoom(prev => Math.min(18, prev + 1))}
                      className="px-2 py-1 bg-neutral-900 border border-neutral-800 text-white rounded cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-neutral-400 leading-normal font-sans font-light pt-2">
                Situated prominently facing the Mumbai ocean line in nariman point, our office accommodates private, confidential HNWI boardroom interactions.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-800 text-[10px] font-mono text-neutral-500 flex justify-between">
              <span>Maker Chambers IV</span>
              <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="text-amber-400 flex items-center gap-1 hover:underline">
                Open Maps <ExternalLink className="h-2.5 w-2.5" />
              </a>
            </div>
          </div>

        </div>

      </div>

      {/* Success submit alert toast */}
      {showSuccessToast && (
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
              <span className="font-serif text-sm block font-bold text-white">Registry Confirmed</span>
              <span className="text-[11.5px] text-neutral-450 font-sans block mt-0.5">Your luxury capital profile has been logged on our secure Nariman registry. Founder’s personal coordinator will initiate voice contact on your phone soon.</span>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
