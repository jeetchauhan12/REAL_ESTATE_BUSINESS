/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Building, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { name: 'Home Vault', href: '#home' },
    { name: 'Holdings List', href: '#properties' },
    { name: 'Gallery Lens', href: '#gallery' },
    { name: 'Sovereign Stories', href: '#success-stories' },
    { name: 'Direct Contact', href: '#contact' }
  ];

  const servicesLinks = [
    { name: 'Property Buying', href: '#services' },
    { name: 'Property Selling', href: '#services' },
    { name: 'Commercial setups', href: '#services' },
    { name: 'Family Planning', href: '#services' },
    { name: 'Paperwork audit', href: '#services' }
  ];

  const socialLinks = [
    { name: 'LinkedIn Private', href: 'https://linkedin.com' },
    { name: 'X Legacy Corporate', href: 'https://x.com' },
    { name: 'Instagram Portfolio', href: 'https://instagram.com' },
    { name: 'YouTube VR Walks', href: 'https://youtube.com' }
  ];

  return (
    <footer className="bg-neutral-950 text-neutral-400 py-16 border-t border-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top block */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-neutral-900">
          
          {/* Logo brand (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="p-2.5 rounded bg-amber-500 text-neutral-950 font-bold">
                <Building className="h-4.5 w-4.5" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base tracking-widest font-bold text-white uppercase">
                  VARDHAN
                </span>
                <span className="text-[9px] tracking-[0.25em] font-mono text-amber-500 font-semibold uppercase">
                  Estates & Holdings
                </span>
              </div>
            </div>
            
            <p className="text-xs text-neutral-500 leading-relaxed font-sans max-w-sm">
              Securing solid residential, commercial, and seaside investments with flawless legal compliance directly from primary title holding records.
            </p>
          </div>

          {/* Quick links (2 cols) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest text-[#D4AF37] uppercase">
              Corporate Vault
            </h4>
            <ul className="space-y-2 text-xs">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="hover:text-amber-400 transition-colors duration-200"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest text-[#D4AF37] uppercase">
              Core Operations
            </h4>
            <ul className="space-y-2 text-xs">
              {servicesLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="hover:text-amber-400 transition-colors duration-200"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest text-[#D4AF37] uppercase">
              Sovereign Networks
            </h4>
            <ul className="space-y-2 text-xs">
              {socialLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-amber-400 transition-colors duration-200 flex items-center space-x-1"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="h-3 w-3 text-neutral-600" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom certification row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-600 space-y-4 sm:space-y-0 font-mono">
          <span>
            © 2026 Vardhan Estates & Holdings Private Limited. All Rights Reserved.
          </span>
          <div className="flex space-x-6">
            <a href="#about" className="hover:underline">Legal Disclaimers</a>
            <a href="#properties" className="hover:underline">Licensing / RERA Codes</a>
            <a href="#contact" className="hover:underline">Privacy Charter</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
