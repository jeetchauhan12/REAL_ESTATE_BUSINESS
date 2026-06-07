/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, RotateCcw, Filter } from 'lucide-react';
import { SearchFilters } from '../types';

interface SearchSectionProps {
  onSearch: (filters: SearchFilters) => void;
}

export default function SearchSection({ onSearch }: SearchSectionProps) {
  const initialFilters: SearchFilters = {
    propertyType: 'All',
    budgetRange: 'All',
    city: 'All',
    area: 'All',
    bedrooms: 'All',
    bathrooms: 'All',
  };

  const [filters, setFilters] = useState<SearchFilters>(initialFilters);

  const propertyTypes = ['All', 'Villa', 'Apartment', 'Commercial', 'Plot', 'Investment'];
  const budgets = [
    { value: 'All', label: 'All Budgets' },
    { value: 'under-5cr', label: 'Under ₹5 Crore' },
    { value: '5cr-15cr', label: '₹5 Cr - ₹15 Crore' },
    { value: '15cr-30cr', label: '₹15 Cr - ₹30 Crore' },
    { value: 'over-30cr', label: 'Over ₹30 Crore' }
  ];
  const cities = ['All', 'Mumbai', 'Goa', 'Lonavala', 'New Delhi', 'Bengaluru'];
  const bedroomsOptions = ['All', '3', '4', '5+'];
  const bathroomsOptions = ['All', '3', '4+'];

  const handleChange = (key: keyof SearchFilters, value: string) => {
    const updated = { ...filters, [key]: value };
    setFilters(updated);
    onSearch(updated);
  };

  const handleReset = () => {
    setFilters(initialFilters);
    onSearch(initialFilters);
  };

  return (
    <section className="relative z-35 -mt-16 max-w-6xl mx-auto px-4">
      <div className="bg-white dark:bg-[#0c0c0c] p-6 sm:p-8 rounded-xl shadow-2xl border border-neutral-150 dark:border-white/5 transition-all">
        
        {/* Header bar of filter widget */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 pb-4 border-b border-neutral-100 dark:border-neutral-900">
          <div className="flex items-center space-x-2">
            <Filter className="h-4.5 w-4.5 text-amber-550 dark:text-amber-400" />
            <h3 className="font-serif text-lg text-neutral-900 dark:text-white font-semibold">
              Advanced Vault Search
            </h3>
          </div>
          <button
            onClick={handleReset}
            className="mt-2 sm:mt-0 text-xs font-mono text-neutral-500 hover:text-amber-500 flex items-center space-x-1 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset Search Pillars</span>
          </button>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          
          {/* Property Type Dropdown */}
          <div className="flex flex-col">
            <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-450 dark:text-neutral-400 mb-1.5 font-bold">
              Property Type
            </label>
            <select
              value={filters.propertyType}
              onChange={(e) => handleChange('propertyType', e.target.value)}
              className="py-3 px-3.5 text-xs bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 text-neutral-800 dark:text-neutral-200 rounded focus:border-amber-500 outline-none transition-all cursor-pointer"
            >
              {propertyTypes.map((type) => (
                <option key={type} value={type}>
                  {type === 'All' ? 'All Formats' : type}
                </option>
              ))}
            </select>
          </div>

          {/* Budget Filter */}
          <div className="flex flex-col">
            <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-450 dark:text-neutral-400 mb-1.5 font-bold">
              Capital Budget
            </label>
            <select
              value={filters.budgetRange}
              onChange={(e) => handleChange('budgetRange', e.target.value)}
              className="py-3 px-3.5 text-xs bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 text-neutral-800 dark:text-neutral-200 rounded focus:border-amber-500 outline-none transition-all cursor-pointer"
            >
              {budgets.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>

          {/* City Destination */}
          <div className="flex flex-col">
            <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-450 dark:text-neutral-400 mb-1.5 font-bold">
              Destination City
            </label>
            <select
              value={filters.city}
              onChange={(e) => handleChange('city', e.target.value)}
              className="py-3 px-3.5 text-xs bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 text-neutral-800 dark:text-neutral-200 rounded focus:border-amber-500 outline-none transition-all cursor-pointer"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city === 'All' ? 'All Regions' : city}
                </option>
              ))}
            </select>
          </div>

          {/* Area Metric Search Input */}
          <div className="flex flex-col">
            <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-450 dark:text-neutral-400 mb-1.5 font-bold">
              Plot Size / Area
            </label>
            <input
              type="text"
              placeholder="e.g. 5,000 Sq.Ft."
              value={filters.area === 'All' ? '' : filters.area}
              onChange={(e) => handleChange('area', e.target.value || 'All')}
              className="py-3 px-3.5 text-xs bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 text-neutral-800 dark:text-neutral-200 rounded focus:border-amber-500 outline-none placeholder-neutral-450 transition-all"
            />
          </div>

          {/* Bed Options */}
          <div className="flex flex-col">
            <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-450 dark:text-neutral-400 mb-1.5 font-bold">
              Bedrooms Count
            </label>
            <select
              value={filters.bedrooms}
              onChange={(e) => handleChange('bedrooms', e.target.value)}
              className="py-3 px-3.5 text-xs bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 text-neutral-800 dark:text-neutral-200 rounded focus:border-amber-500 outline-none transition-all cursor-pointer"
            >
              {bedroomsOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'All' ? 'Any Bedrooms' : `${opt} Beds`}
                </option>
              ))}
            </select>
          </div>

          {/* Bath Options */}
          <div className="flex flex-col">
            <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-450 dark:text-neutral-400 mb-1.5 font-bold">
              Bathrooms Count
            </label>
            <select
              value={filters.bathrooms}
              onChange={(e) => handleChange('bathrooms', e.target.value)}
              className="py-3 px-3.5 text-xs bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 text-neutral-800 dark:text-neutral-200 rounded focus:border-amber-500 outline-none transition-all cursor-pointer"
            >
              {bathroomsOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'All' ? 'Any Baths' : `${opt} Baths`}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Quick Help Status bar */}
        <div className="mt-5 flex items-center justify-between text-[11px] font-mono text-neutral-400">
          <span className="flex items-center gap-1.5">
            <Search className="h-3 w-3 text-amber-500 animate-pulse" />
            Live index syncing with RERA master databases real-time
          </span>
          <span className="hidden select-none sm:inline italic">
            Direct Private Ownership Properties Only
          </span>
        </div>
        
      </div>
    </section>
  );
}
