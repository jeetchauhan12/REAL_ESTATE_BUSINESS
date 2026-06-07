/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, Menu, X, Building, PhoneCall } from 'lucide-react';

interface HeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onOpenConsultation: (propertyName?: string) => void;
  onViewOwnerPortal: () => void;
  leadsCount: number;
}

export default function Header({
  isDarkMode,
  toggleDarkMode,
  onOpenConsultation,
  onViewOwnerPortal,
  leadsCount
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Properties', href: '#properties' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Services', href: '#services' },
    { name: 'Success Stories', href: '#success-stories' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-white/80 dark:bg-[#0A0A0A]/85 backdrop-blur-md border-b border-gray-100 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-2.5 group">
            <div className="p-2.5 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 dark:from-amber-400 dark:to-yellow-600 text-white shadow-md shadow-amber-500/10 transition-transform duration-300 group-hover:scale-105">
              <Building className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg tracking-widest font-bold text-neutral-900 dark:text-white uppercase transition-colors duration-300">
                VARDHAN
              </span>
              <span className="text-[10px] tracking-[0.25em] font-mono text-amber-600 dark:text-amber-400 font-semibold uppercase">
                Estates & Holdings
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Owner Portal Quick-access Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={onViewOwnerPortal}
              className="text-xs font-mono px-3 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-amber-500 hover:border-amber-500/50 transition-all flex items-center gap-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${leadsCount > 0 ? 'bg-emerald-400' : 'bg-neutral-400'}`}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 ${leadsCount > 0 ? 'bg-emerald-500' : 'bg-neutral-500'}`}></span>
              </span>
              Owner Portal {leadsCount > 0 && `(${leadsCount})`}
            </motion.button>

            {/* Dark Mode Switcher */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleDarkMode}
              className="p-2.5 rounded-full text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
              aria-label="Toggle visual theme"
              id="theme-toggle-button"
            >
              {isDarkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-neutral-800" />}
            </motion.button>

            {/* Core CTA */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpenConsultation()}
              className="px-5 py-2.5 text-xs font-semibold tracking-wider font-mono uppercase bg-neutral-900 hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-450 text-white dark:text-black rounded-sm shadow-md transition-all flex items-center gap-2 cursor-pointer"
              id="header-cta-button"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              Inquire Now
            </motion.button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center space-x-2 md:space-x-4 md:hidden">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-neutral-600 dark:text-neutral-300"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-neutral-800" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-150 dark:border-neutral-900 bg-white dark:bg-black/95 overflow-hidden shadow-xl"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-md text-base font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-amber-600 dark:hover:text-amber-400"
                >
                  {item.name}
                </a>
              ))}
              <div className="h-px bg-neutral-200 dark:bg-neutral-800 my-4" />
              <div className="grid grid-cols-2 gap-3.5">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onViewOwnerPortal();
                  }}
                  className="w-full text-center py-2.5 text-xs font-mono bg-neutral-100 dark:bg-neutral-950 text-neutral-650 dark:text-neutral-300 rounded border border-neutral-200 dark:border-neutral-900"
                >
                  Owner Portal ({leadsCount})
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="w-full text-center py-2.5 text-xs font-mono bg-amber-500 hover:bg-amber-600 text-black font-bold uppercase rounded"
                >
                  Inquire Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
