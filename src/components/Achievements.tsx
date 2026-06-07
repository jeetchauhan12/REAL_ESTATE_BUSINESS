/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Award, ShieldAlert, BarChart3, Users } from 'lucide-react';

export default function Achievements() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  // Custom counts state
  const [propertiesSold, setPropertiesSold] = useState(0);
  const [croreTransactions, setCroreTransactions] = useState(0);
  const [happyClients, setHappyClients] = useState(0);
  const [yearsExp, setYearsExp] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    // Fast counters simulation
    const duration = 2000; // ms
    const steps = 60;
    const intervalTime = duration / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      
      setPropertiesSold(Math.floor((500 / steps) * currentStep));
      setCroreTransactions(Math.floor((100 / steps) * currentStep));
      setHappyClients(Math.floor((300 / steps) * currentStep));
      setYearsExp(Math.floor((12 / steps) * currentStep));

      if (currentStep >= steps) {
        setPropertiesSold(500);
        setCroreTransactions(100);
        setHappyClients(300);
        setYearsExp(10);
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isInView]);

  const achievements = [
    {
      value: propertiesSold === 500 ? '500+' : `${propertiesSold}+`,
      label: 'Sovereign Properties Sold',
      icon: Award,
      context: 'Premium residential, beachfront villas, and curated estate parcels.'
    },
    {
      value: croreTransactions === 100 ? '₹100+ Crore' : `₹${croreTransactions}+ Crore`,
      label: 'Asset Volume Transactions',
      icon: BarChart3,
      context: 'Highest standard capital volumes transacted across prime districts.'
    },
    {
      value: happyClients === 300 ? '300+' : `${happyClients}+`,
      label: 'Happy Families & Offices',
      icon: Users,
      context: 'Generational legacies established under absolute discretion.'
    },
    {
      value: yearsExp === 10 ? '10+' : `${yearsExp}+`,
      label: 'Years Operational Legacy',
      icon: ShieldAlert,
      context: 'Pioneering structural transparency and direct owner portfolios.'
    }
  ];

  return (
    <section ref={containerRef} className="py-24 bg-neutral-950 text-white relative overflow-hidden">
      {/* Background visual graphics */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-500 rounded-full blur-[160px]" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-yellow-600 rounded-full blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Achievements Intro */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-amber-500 uppercase">
            ESTABLISHED MILESTONES
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif tracking-tight text-white mb-4">
            Solidified Capital Benchmarks
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 font-sans font-light">
            An overview of verified high-level milestones completed by our central direct-property holding group.
          </p>
          <div className="w-12 h-1 bg-amber-500 mt-4 mx-auto rounded" />
        </div>

        {/* Counter Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-xl bg-neutral-900/60 border border-neutral-800 flex flex-col justify-between hover:border-amber-500/20 group transition-all duration-300"
              >
                <div>
                  <div className="p-3 bg-neutral-950 border border-neutral-800 text-amber-500 rounded-lg w-11 h-11 flex items-center justify-center mb-6 group-hover:scale-105 duration-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  
                  <span className="text-3xl sm:text-4xl font-mono tracking-tight font-bold block bg-gradient-to-r from-amber-400 to-yellow-600 bg-clip-text text-transparent">
                    {item.value}
                  </span>
                  
                  <span className="text-xs font-serif uppercase tracking-wider font-semibold text-white block mt-3 mb-2.5">
                    {item.label}
                  </span>
                </div>

                <p className="text-[11px] text-neutral-400 leading-normal font-sans font-light">
                  {item.context}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
