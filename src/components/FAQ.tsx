/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-white dark:bg-[#0A0A0A] transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* FAQ Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-amber-606 dark:text-amber-400 uppercase">
            REGULATORY DESK / QA
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif text-neutral-900 dark:text-white tracking-tight">
            Frequently Asked Queries
          </h2>
          <p className="mt-3 text-neutral-550 dark:text-neutral-400 text-sm font-sans max-w-lg mx-auto">
            Providing direct answers regarding sovereign land registration, coastal regulation zones, and closing protocols.
          </p>
          <div className="w-16 h-1 bg-amber-500 mt-4 mx-auto rounded" />
        </div>

        {/* Accordion Layout */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="border border-neutral-150 dark:border-white/5 rounded-lg overflow-hidden bg-neutral-50 dark:bg-[#0c0c0c] transition-all duration-300 hover:border-amber-500/20"
              >
                {/* Accordion Trigger Header button */}
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full py-5 px-6 sm:px-8 text-left flex items-center justify-between text-neutral-900 dark:text-white bg-transparent hover:bg-neutral-100/30 dark:hover:bg-neutral-900/10 cursor-pointer transition-colors"
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <HelpCircle className="h-4.5 w-4.5 text-amber-550 dark:text-amber-400 flex-shrink-0" />
                    <span className="font-serif text-sm sm:text-base font-semibold">
                      {faq.question}
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 text-amber-550 dark:text-amber-400 transition-transform" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-neutral-400 transition-transform" />
                  )}
                </button>

                {/* Accordion Content wrapper */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 sm:px-8 pb-6 text-xs sm:text-sm text-neutral-550 dark:text-neutral-400 leading-relaxed font-sans border-t border-neutral-100 dark:border-neutral-900 pt-4 bg-white/40 dark:bg-black/10">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
