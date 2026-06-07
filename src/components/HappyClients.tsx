/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShieldAlert, BadgeCheck, MessageSquare, Quote, MoveRight, Layers, ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS, GOOGLE_REVIEWS, SUCCESS_STORIES } from '../data';

export default function HappyClients() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeStory, setActiveStory] = useState(0);

  // Auto-advance testimonials every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="success-stories" className="py-24 bg-white dark:bg-[#0A0A0A] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Social Stats Overview Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 px-10 bg-neutral-900 border border-neutral-800 text-white rounded-xl mb-24 font-mono">
          <div className="text-center">
            <span className="text-3xl block font-bold text-amber-400">300+</span>
            <span className="text-xs uppercase tracking-widest text-neutral-400 mt-1 block">Happy Families Est.</span>
          </div>
          <div className="text-center md:border-x border-neutral-800">
            <span className="text-3xl block font-bold text-amber-400">4.9 / 5</span>
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] mt-1 block">★★★★★ Overall Grade</span>
          </div>
          <div className="text-center">
            <span className="text-3xl block font-bold text-amber-400">95%</span>
            <span className="text-xs uppercase tracking-widest text-neutral-400 mt-1 block">Client Lifetime Rent</span>
          </div>
        </div>

        {/* 1. TESTIMONIAL CAROUSEL */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-amber-605 dark:text-amber-400 uppercase block">
              PATRON TRUST
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-serif text-neutral-900 dark:text-white font-semibold">
              The Sovereign Voice of Experience
            </h2>
            <div className="w-12 h-1 bg-amber-500 mt-3 mx-auto rounded" />
          </div>

          <div className="relative max-w-4xl mx-auto px-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="p-8 sm:p-12 rounded-xl bg-neutral-50 dark:bg-[#0c0c0c] border border-neutral-150 dark:border-white/5 relative"
              >
                {/* Floating quote indicator */}
                <Quote className="absolute top-6 right-8 h-12 w-12 text-amber-500/10 pointer-events-none" />

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                  {/* Portrait photo */}
                  <img
                    src={TESTIMONIALS[activeTestimonial].image}
                    alt={TESTIMONIALS[activeTestimonial].name}
                    className="w-20 h-20 rounded-full object-cover border-2 border-amber-500 filter grayscale hover:grayscale-0 transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />

                  {/* Testimonial body */}
                  <div className="flex-grow text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-1 mb-2.5">
                      {[...Array(TESTIMONIALS[activeTestimonial].rating)].map((_, i) => (
                        <Star key={i} className="h-4.5 w-4.5 text-amber-550 dark:text-amber-400 fill-current" />
                      ))}
                    </div>

                    <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed italic font-sans">
                      "{TESTIMONIALS[activeTestimonial].review}"
                    </p>

                    <h4 className="mt-5 font-serif text-base font-semibold text-neutral-900 dark:text-white">
                      {TESTIMONIALS[activeTestimonial].name}
                    </h4>
                    
                    <span className="text-[11px] font-mono text-amber-600 dark:text-amber-400 uppercase tracking-widest font-semibold block mt-0.5">
                      Verified Owner - {TESTIMONIALS[activeTestimonial].propertyPurchased}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Carousel controllers */}
            <div className="flex justify-center items-center space-x-4 mt-6">
              <button
                onClick={handlePrevTestimonial}
                className="p-2.5 rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-amber-500 hover:text-amber-500 transition-colors cursor-pointer"
                aria-label="Previous Testimonial"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div className="flex space-x-1.5">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${activeTestimonial === idx ? 'w-6 bg-amber-500' : 'w-1.5 bg-neutral-300 dark:bg-neutral-800'}`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={handleNextTestimonial}
                className="p-2.5 rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-amber-500 hover:text-amber-500 transition-colors cursor-pointer"
                aria-label="Next Testimonial"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 2. GOOGLE REVIEWS SECTION */}
        <div className="mb-24">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center space-x-1 mb-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">Google Rating Master</span>
              <div className="flex space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 text-yellow-450 fill-yellow-450" />
                ))}
              </div>
              <span className="text-xs font-mono text-neutral-500 dark:text-neutral-350">(4.9/5 based on 150+ reviews)</span>
            </div>
            <h3 className="font-serif text-xl text-neutral-905 dark:text-white font-bold">Verified Google Reviews</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GOOGLE_REVIEWS.map((review) => (
              <div
                key={review.id}
                className="p-6 rounded-lg bg-neutral-50 dark:bg-[#0c0c0c] border border-neutral-150 dark:border-white/5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <img
                      src={review.profileImage}
                      alt={review.name}
                      className="w-10 h-10 rounded-full object-cover border border-neutral-200 dark:border-neutral-800"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-neutral-900 dark:text-white flex items-center gap-1">
                        {review.name}
                        {review.verified && <BadgeCheck className="h-3.5 w-3.5 text-sky-500" />}
                      </h4>
                      <span className="text-[10px] font-mono text-neutral-400 block">{review.date}</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-0.5 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-3.w w-3.5 text-yellow-450 fill-yellow-450" />
                    ))}
                  </div>

                  <p className="text-xs text-neutral-600 dark:text-neutral-405 leading-relaxed font-sans font-light">
                    "{review.review}"
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-900 flex justify-between items-center text-[10px] font-mono text-neutral-450">
                  <span>Source: Google Verified Buyer</span>
                  <span>★★★★★</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. SUCCESS STORIES (Before & After Valuations) */}
        <div>
          <div className="text-center mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-amber-600 dark:text-amber-400 uppercase">
              LEGACY METRICS
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-serif text-neutral-900 dark:text-white font-semibold">
              Sovereign Acquisition Success Stories
            </h2>
            <div className="w-12 h-1 bg-amber-500 mt-3 mx-auto rounded" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Story List Navigation Buttons */}
            <div className="lg:col-span-4 flex flex-col justify-center space-y-3">
              {SUCCESS_STORIES.map((st, index) => (
                <button
                  key={st.id}
                  onClick={() => setActiveStory(index)}
                  className={`p-5 rounded-lg border text-left cursor-pointer transition-all ${
                    activeStory === index
                      ? 'bg-neutral-950 dark:bg-[#0c0c0c] text-white border-amber-500 shadow-md'
                      : 'bg-neutral-50 dark:bg-neutral-900/10 text-neutral-700 dark:text-neutral-400 border-neutral-150 dark:border-neutral-900 hover:bg-neutral-100 dark:hover:bg-[#0c0c0c]/80'
                  }`}
                >
                  <span className="text-[10px] font-mono text-amber-500 block uppercase font-bold mb-1">{st.category}</span>
                  <h4 className="font-serif text-sm font-semibold">{st.title}</h4>
                </button>
              ))}
            </div>

            {/* Active Story Card Display */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStory}
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-xl overflow-hidden bg-neutral-50 dark:bg-[#0c0c0c]/80 border border-neutral-150 dark:border-white/5 p-6 sm:p-8 flex flex-col md:flex-row gap-6 h-full items-center md:items-stretch"
                >
                  {/* Left Side Quote Image of client environment */}
                  <div className="w-full md:w-1/2 relative min-h-[200px] rounded-lg overflow-hidden flex flex-col justify-end">
                    <img
                      src={SUCCESS_STORIES[activeStory].image}
                      alt={SUCCESS_STORIES[activeStory].title}
                      className="w-full h-[100%] object-cover absolute inset-0 filter brightness-90 dark:brightness-80"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-85" />
                    
                    <div className="relative p-5 text-white">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] block font-bold mb-1">
                        Pinnacle Milestone
                      </span>
                      <span className="text-2xl font-mono block font-bold tracking-tight">
                        {SUCCESS_STORIES[activeStory].metric}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-300 block">
                        {SUCCESS_STORIES[activeStory].metricLabel}
                      </span>
                    </div>
                  </div>

                  {/* Right Description Text details */}
                  <div className="w-full md:w-1/2 flex flex-col justify-between py-2">
                    <div className="space-y-4">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold block">
                        CASE METRIC OUTLINES
                      </span>
                      <h4 className="font-serif text-lg font-bold text-neutral-905 dark:text-white">
                        {SUCCESS_STORIES[activeStory].title}
                      </h4>
                      <p className="text-xs text-neutral-605 dark:text-neutral-350 leading-relaxed font-sans">
                        {SUCCESS_STORIES[activeStory].description}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-neutral-200 dark:border-neutral-900 select-none">
                      <blockquote className="text-xs italic text-neutral-500 dark:text-neutral-400 line-clamp-3">
                        "{SUCCESS_STORIES[activeStory].quote}"
                      </blockquote>
                      <span className="text-[10px] font-mono uppercase text-amber-500 tracking-wider block font-bold mt-2">
                        — {SUCCESS_STORIES[activeStory].clientName}
                      </span>
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
