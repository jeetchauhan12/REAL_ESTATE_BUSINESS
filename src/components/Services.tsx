/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Home, Landmark, BookOpen, Key, Compass, AreaChart, CalendarDays, Signature } from 'lucide-react';

export default function Services() {
  const serviceList = [
    {
      title: 'Property Buying / Acquisition',
      description: 'Exclusive represented client searches for high-end villas, private penthouses, beach estates, and clear-titled agricultural/hilltop land plot holdings.',
      icon: Home
    },
    {
      title: 'Property Selling / Dispositions',
      description: 'Discreet, high-trust listing representations targeting vetted HNWI circles, sovereign funds, and institutional corporate buyers without listing on public real estate sites.',
      icon: Signature
    },
    {
      title: 'Property Renting & Leasing',
      description: 'Securing pre-screened expat leaders, diplomatic staff, and high-net-worth developers for long-term premium residential and commercial tenant structures.',
      icon: Key
    },
    {
      title: 'Commercial Real Estate Assets',
      description: 'Acquiring premier Grade-A corporate towers, flexible business co-working complexes, and institutional assets with pre-installed IT ring infrastructures.',
      icon: Landmark
    },
    {
      title: 'Strategic Consultation Hub',
      description: 'Personal direct advisory meetings with our founding principals addressing construction specifications, interior design layout drafts, and structural soundness.',
      icon: Compass
    },
    {
      title: 'Estate Investment Planning',
      description: 'Formulating clear asset-backed portfolios, multi-generational wealth inheritance plans, and diverse commercial real estate investment structures.',
      icon: AreaChart
    },
    {
      title: 'Legal & Title Auditing',
      description: 'Rigorous vetting of inheritance history records, RERA registration alignments, coastal forest zone compliance, and environmental permissions.',
      icon: BookOpen
    },
    {
      title: 'Analytical Market Studies',
      description: 'Highly customized research reports containing detailed micro-market evaluations, structural cost assessments, and prospective real estate demand indexes.',
      icon: CalendarDays
    }
  ];

  return (
    <section id="services" className="py-24 bg-white dark:bg-[#0A0A0A] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Services Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-amber-606 dark:text-amber-400 uppercase">
            OPERATIONAL MANDATE
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif text-neutral-900 dark:text-white tracking-tight">
            Our Premium Real Estate Services
          </h2>
          <p className="mt-3 text-neutral-550 dark:text-neutral-400 text-sm font-sans max-w-xl mx-auto">
            From direct land surveying to structural architecture engineering and confidential transfers.
          </p>
          <div className="w-16 h-1 bg-amber-500 mt-4 mx-auto rounded" />
        </div>

        {/* Services Grid Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceList.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="p-6.5 rounded-lg bg-neutral-50 dark:bg-[#0c0c0c] border border-neutral-150 dark:border-white/5 transition-all duration-300 hover:border-amber-500/20 group hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="p-3.5 rounded bg-white dark:bg-[#151515] border border-neutral-150 dark:border-white/5 text-amber-550 dark:text-amber-400 w-12 h-12 flex items-center justify-center mb-5 group-hover:scale-105 duration-300 shadow-sm">
                    <Icon className="h-5.5 w-5.5" />
                  </div>
                  
                  <h3 className="font-serif text-base font-semibold text-neutral-900 dark:text-white mb-2">
                    {service.title}
                  </h3>
                  
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans font-light">
                    {service.description}
                  </p>
                </div>
                
                {/* Arrow indicator */}
                <div className="mt-6 flex items-center text-[10px] font-mono tracking-widest text-amber-600 dark:text-amber-400 uppercase font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Learn Protocol ✦</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
