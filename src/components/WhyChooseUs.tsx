/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ClipboardCheck, Sparkles, TrendingUp, Landmark, ShieldAlert, BadgeCent } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      title: 'Verified Listings Only',
      description: 'Zero third-party ghost listings or false builder cataloging. Every square yard displayed is certified clean and RERA registered.',
      icon: ClipboardCheck,
      color: 'text-amber-500'
    },
    {
      title: 'Elite Market Expertise',
      description: 'Benefit from 15+ years of strategic spatial pricing insights across premium micro-markets in Worli, BKC, North Goa, and Lonavala.',
      icon: Sparkles,
      color: 'text-yellow-450'
    },
    {
      title: 'Investment Guidance',
      description: 'Deep ROI analytics, rental yield forecasts, and capital appreciation analysis drafted personally for sovereign family offices.',
      icon: TrendingUp,
      color: 'text-emerald-500'
    },
    {
      title: 'Absolute Legal Support',
      description: 'Comprehensive title research, dual registration verification, and draft contracts mapped securely within state judicial lines.',
      icon: Landmark,
      color: 'text-sky-500'
    },
    {
      title: 'Direct Asset Valuation',
      description: 'Real-time property worth mapping backed by deep structural evaluations, ensuring zero unrequested markups or hidden fees.',
      icon: BadgeCent,
      color: 'text-[#D4AF37]'
    },
    {
      title: 'Rapid Deal Closures',
      description: 'Highly coordinated legal closings with zero administrative friction. Complete clean title handovers within 14 banking days.',
      icon: ShieldAlert,
      color: 'text-purple-400'
    }
  ];

  return (
    <section className="py-24 bg-neutral-50 dark:bg-[#0A0A0A] border-y border-neutral-100 dark:border-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Container Grid */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-amber-606 dark:text-amber-400 uppercase">
            DISTINCTIVE CAPABILITY
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif text-neutral-900 dark:text-white tracking-tight">
            Designed for Flawless Capital Acquisitions
          </h2>
          <div className="w-16 h-1 bg-amber-500 mt-4 mx-auto rounded" />
        </div>

        {/* Feature Cards Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -5, scale: 1.01 }}
                className="relative p-8 rounded-lg bg-white dark:bg-[#0c0c0c] border border-neutral-150 dark:border-white/5 transition-all duration-300 shadow-sm group hover:border-amber-500/20"
              >
                {/* Visual Accent Glow Corner */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-amber-500/5 dark:bg-amber-500/10 rounded-bl-3xl pointer-events-none group-hover:bg-amber-500/15 duration-350 transition-colors" />

                <div className="flex items-center space-x-3.5 mb-5">
                  <div className={`p-2.5 rounded bg-neutral-50 dark:bg-[#111111] group-hover:bg-amber-500/10 transition-colors duration-300 ${feat.color}`}>
                    <Icon className="h-5.5 w-5.5" />
                  </div>
                  <h3 className="font-serif text-base font-semibold text-neutral-900 dark:text-white">
                    {feat.title}
                  </h3>
                </div>

                <p className="text-xs text-neutral-550 dark:text-neutral-400 leading-relaxed font-sans font-light">
                  {feat.description}
                </p>
                
                {/* Accent line indicators */}
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-amber-500 group-hover:w-1/4 transition-all duration-400" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
