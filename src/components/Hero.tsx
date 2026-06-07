/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, Milestone } from 'lucide-react';

interface HeroProps {
  onOpenConsultation: () => void;
}

export default function Hero({ onOpenConsultation }: HeroProps) {
  const stats = [
    { value: '500+', label: 'Premium Sold', icon: ShieldCheck, color: 'text-amber-500' },
    { value: '300+', label: 'Happy Families', icon: Star, color: 'text-yellow-400' },
    { value: '10+', label: 'Years Experience', icon: Milestone, color: 'text-emerald-500' },
    { value: '95%', label: 'Loyalty Retention', icon: Star, color: 'text-sky-500' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Cinematic Visual */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-neutral-950/60 dark:bg-black/75 z-10 transition-colors duration-300" />
        <img
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury architectural twilight background"
          className="w-full h-full object-cover scale-102 transform transition-transform duration-[12000ms] ease-out animate-pulse-slow"
          referrerPolicy="no-referrer"
        />
        {/* Animated ambient light blobs for premium atmosphere */}
        <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] bg-amber-500/10 rounded-full blur-[120px] animate-pulse pointer-events-none" />
        <div className="absolute bottom-[20%] right-[10%] w-[450px] h-[450px] bg-yellow-600/10 rounded-full blur-[140px] animate-pulse pointer-events-none" />
      </div>

      {/* Main Content Pane */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col items-center text-center">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-mono uppercase tracking-[0.25em] text-amber-400 font-semibold"
        >
          ✦ Direct Family Portfolio & Sovereign Land Plots ✦
        </motion.div>

        {/* Dynamic Display Heading using Cinzel (Luxury Serif) */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-7xl font-serif text-white tracking-tight leading-tight max-w-4xl"
        >
          Find Your <span className="gold-gradient italic font-normal">Dream Property</span> With Confidence
        </motion.h1>

        {/* Premium descriptive Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 text-base sm:text-lg md:text-xl text-neutral-350 dark:text-neutral-300 max-w-2xl font-sans font-light leading-relaxed"
        >
          Premium Residential, Commercial & Investment Properties Tailored To Your Needs. Represented with complete absolute transparency from our direct ownership list.
        </motion.p>

        {/* Hero Interactive Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center w-full max-w-md sm:max-w-none px-4"
        >
          <a
            href="#properties"
            className="px-8 py-4 bg-amber-500 hover:bg-amber-600 dark:bg-amber-500 dark:hover:bg-amber-450 text-neutral-950 text-sm font-semibold tracking-widest font-mono uppercase rounded-sm shadow-xl hover:shadow-amber-500/15 duration-300 transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            View Properties
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <button
            onClick={onOpenConsultation}
            className="px-8 py-4 bg-white/10 hover:bg-white/15 dark:bg-neutral-900/40 dark:hover:bg-neutral-900/60 text-white rounded-sm text-sm font-semibold tracking-widest font-mono uppercase border border-white/20 dark:border-neutral-800 transition-all duration-300 backdrop-blur-sm cursor-pointer"
          >
            Contact Us
          </button>
        </motion.div>

        {/* Floating Metrics Showcase Row */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 w-full grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-5xl"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="relative p-6 rounded-lg bg-neutral-900/45 dark:bg-neutral-950/70 border border-white/5 backdrop-blur-inner group hover:border-amber-500/25 transition-all duration-300 text-left"
              >
                {/* Glow bar */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl sm:text-3xl font-mono font-bold tracking-tight text-white group-hover:text-amber-400 transition-colors">
                    {stat.value}
                  </span>
                  <Icon className={`h-4 w-4 ${stat.color} opacity-80`} />
                </div>
                
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Elegant Bottom Wave/Gradient Transition Indicator */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white dark:from-neutral-950 to-transparent pointer-events-none transition-colors duration-300" />
    </section>
  );
}
