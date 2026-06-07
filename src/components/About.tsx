/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Shield, CheckCircle, FileText, Compass, Eye, Target } from 'lucide-react';

export default function About() {
  const valueCards = [
    {
      title: 'Trusted Service',
      description: 'Serving local and international high-net-worth families with absolute integrity and absolute operational privacy over 10+ years.',
      icon: Shield,
      color: 'bg-amber-500/10 text-amber-500 border-amber-500/20'
    },
    {
      title: 'Verified Properties',
      description: 'Every plot boundary, villa footprint, and penthouse ownership document goes through exhaustive independent legal audit certification.',
      icon: CheckCircle,
      color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
    },
    {
      title: 'Transparent Process',
      description: 'Direct owner valuations and structured paperwork ensure zero unrequested commissions or deceptive transactional overheads.',
      icon: FileText,
      color: 'bg-sky-500/10 text-sky-500 border-sky-500/20'
    },
    {
      title: 'Expert Guidance',
      description: 'Deep market alignment, long-standing investment projections, and solid structural blueprints provided for optimal legacy creation.',
      icon: Compass,
      color: 'bg-purple-500/10 text-purple-500 border-purple-500/20'
    }
  ];

  return (
    <section id="about" className="py-24 bg-neutral-50 dark:bg-[#0A0A0A] border-y border-neutral-100 dark:border-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Container */}
        <div className="text-center md:text-left mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-amber-600 dark:text-amber-400 uppercase">
            MEET THE FOUNDER
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif text-neutral-900 dark:text-white tracking-tight">
            Crafting Legends in Concrete & Granite
          </h2>
          <div className="w-16 h-1 bg-amber-500 mt-4 mx-auto md:mx-0 rounded" />
        </div>

        {/* Master Owner Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* Left Column: Premium Owner Graphic Frame */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 to-transparent hover:from-amber-600 opacity-20 rounded-lg pointer-events-none z-10 duration-300" />
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-amber-500 pointer-events-none" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-amber-500 pointer-events-none" />
            
            <img
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&h=850&q=80"
              alt="Aditya Vardhan, Managing Director & Owner"
              className="w-full h-[480px] object-cover rounded-lg shadow-2xl relative z-0"
              referrerPolicy="no-referrer"
            />
            
            {/* Elegant Name overlay */}
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded bg-neutral-950/90 backdrop-blur border border-white/10 text-white z-20">
              <span className="font-serif text-lg block font-semibold text-amber-400">Aditya Vardhan</span>
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">Managing Director & Key Principal</span>
            </div>
          </div>

          {/* Right Column: Founder Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-sm font-mono text-amber-600 dark:text-amber-400 block font-semibold">OUR NARRATIVE</span>
            <p className="text-neutral-700 dark:text-neutral-300 text-base leading-relaxed">
              Vardhan Estates was born out of a stark realization: the elite real estate space was cluttered with intermediaries who prioritized fast commissions over generational value. As an architect-builder with over two decades of technical expertise, I envisioned a direct-portfolio framework.
            </p>
            <p className="text-neutral-600 dark:text-neutral-350 text-base leading-relaxed">
              We do not act as typical brokers representing Thousands of chaotic public builder listings. We curate, construct, and directly hold private titles of ultra-premium land parcels, luxury beachside villas, and high-yield financial district assets. We build with the world’s finest components—Italian Carrara stone, steel frames, and smart-power solar grids.
            </p>

            {/* Mission & Vision Mini-Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 rounded bg-white dark:bg-[#0c0c0c] border border-neutral-100 dark:border-white/5">
                <div className="flex items-center space-x-3 mb-2.5">
                  <div className="p-2 rounded bg-amber-500/10 text-amber-550 dark:text-amber-450">
                    <Target className="h-4 w-4" />
                  </div>
                  <span className="font-serif text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider">Our Mission</span>
                </div>
                <p className="text-xs text-neutral-505 dark:text-neutral-400 leading-normal">
                  To empower high-sovereign families to inherit and grow bulletproof asset legacies with flawless legal titles and uncompromising construction standards.
                </p>
              </div>

              <div className="p-5 rounded bg-white dark:bg-[#0c0c0c] border border-neutral-100 dark:border-white/5">
                <div className="flex items-center space-x-3 mb-2.5">
                  <div className="p-2 rounded bg-amber-500/10 text-amber-550 dark:text-amber-450">
                    <Eye className="h-4 w-4" />
                  </div>
                  <span className="font-serif text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider">Our Vision</span>
                </div>
                <p className="text-xs text-neutral-505 dark:text-neutral-400 leading-normal">
                  Defining the future of luxury direct-property ownership in India, establishing benchmarks for sustainable green construction and structural safety.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature/Value Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {valueCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="p-6 rounded-lg bg-white dark:bg-[#0c0c0c] border border-neutral-150 dark:border-white/5 shadow-sm hover:shadow-lg transition-all"
              >
                <div className={`p-3 rounded-md w-11 h-11 flex items-center justify-center border mb-5 ${card.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-lg text-neutral-900 dark:text-white mb-2 font-semibold">
                  {card.title}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
