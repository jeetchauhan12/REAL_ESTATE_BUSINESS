/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, X, Trash2, HelpCircle, User, Download, ClipboardList, Briefcase, DollarSign, CalendarCheck } from 'lucide-react';
import { ContactLead } from '../types';

interface OwnerPortalProps {
  isOpen: boolean;
  onClose: () => void;
  leads: ContactLead[];
  onClearLeads: () => void;
}

export default function OwnerPortal({
  isOpen,
  onClose,
  leads,
  onClearLeads,
}: OwnerPortalProps) {
  // Local state representing simulated statuses
  const [statuses, setStatuses] = useState<Record<string, string>>({});

  const handleStatusChange = (index: number, newStatus: string) => {
    setStatuses({
      ...statuses,
      [index]: newStatus
    });
  };

  // CSV Generator downloader
  const exportCSV = () => {
    if (leads.length === 0) return;
    const headers = ['S.No.', 'Client Name', 'Email', 'Phone', 'Asset Interest', 'Budget Level', 'Message', 'Timestamp', 'Vetting Status'];
    const rows = leads.map((l, i) => [
      i + 1,
      l.name,
      l.email || 'N/A',
      l.phone,
      l.propertyName ? `${l.propertyType} (${l.propertyName})` : l.propertyType,
      l.budget,
      l.message.replace(/,/g, ' '),
      l.timestamp,
      statuses[i] || 'New profile logged'
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Vardhan_Direct_Registry_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          {/* Backdrop mask */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* CRM Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            className="relative w-full max-w-2xl h-full bg-white dark:bg-[#0A0A0A] border-l border-neutral-200 dark:border-neutral-900 shadow-2xl flex flex-col justify-between z-10"
          >
            {/* Drawer Header */}
            <div className="p-6 bg-neutral-900 text-white flex items-center justify-between border-b border-neutral-800">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-amber-500 rounded text-neutral-900">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold tracking-wide">CONFIDENTIAL PARTNER PORTAL</h3>
                  <span className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase block font-semibold">
                    HNWI Direct Leads Registry Console
                  </span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 text-neutral-400 hover:text-white rounded-full bg-neutral-800 cursor-pointer"
                aria-label="Close owner panel"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Leads Listing Body */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              
              {/* Stats overview banner */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-neutral-50 dark:bg-[#0c0c0c] border border-neutral-100 dark:border-white/5 flex items-center space-x-3">
                  <ClipboardList className="h-5 w-5 text-amber-500" />
                  <div>
                    <span className="text-[10px] font-mono text-neutral-400 block uppercase font-bold">Total Enrolments</span>
                    <span className="text-lg font-mono font-bold text-neutral-800 dark:text-neutral-200">{leads.length} leads</span>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-neutral-50 dark:bg-[#0c0c0c] border border-neutral-100 dark:border-white/5 flex items-center space-x-3">
                  <CalendarCheck className="h-5 w-5 text-emerald-500" />
                  <div>
                    <span className="text-[10px] font-mono text-neutral-400 block uppercase font-bold">Active Schedulers</span>
                    <span className="text-lg font-mono font-bold text-neutral-800 dark:text-neutral-200">
                      {leads.filter(l => l.propertyName).length} site runs
                    </span>
                  </div>
                </div>
              </div>

              {leads.length === 0 ? (
                <div className="text-center py-20 border border-dashed border-neutral-200 dark:border-neutral-900 rounded-lg max-w-md mx-auto">
                  <Briefcase className="h-10 w-10 text-neutral-350 dark:text-neutral-700 mx-auto mb-3" />
                  <span className="text-sm text-neutral-800 dark:text-neutral-350 font-serif font-bold block mb-1">
                    No registry leads filed yet
                  </span>
                  <p className="text-xs text-neutral-550 leading-relaxed font-sans max-w-xs mx-auto pr-2 pl-2">
                    Submit test inquiries via the property cards ("Schedule Visit") or the main contact form to inspect the tracking updates.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {leads.map((lead, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-lg bg-neutral-50 dark:bg-[#0c0c0c]/80 border border-neutral-150 dark:border-white/5 relative space-y-3 shadow-inner"
                    >
                      {/* Floating tag header for index card */}
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-neutral-400 block font-bold">
                          Client Profile #{idx + 1}
                        </span>
                        <div className="flex items-center gap-1">
                          <span className={`text-[9px] font-mono rounded px-2 py-0.5 uppercase tracking-wider font-semibold ${
                            lead.propertyName ? 'bg-amber-100 text-amber-700' : 'bg-neutral-200 text-neutral-700 dark:bg-neutral-900 dark:text-neutral-400'
                          }`}>
                            {lead.propertyName ? 'Visit Tour Site' : 'General Inquiry'}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                        {/* Name phone email details */}
                        <div className="space-y-1">
                          <span className="font-serif font-bold block text-neutral-900 dark:text-white">
                            {lead.name}
                          </span>
                          <span className="font-mono text-[11px] block text-neutral-400">
                            Ph: {lead.phone}
                          </span>
                          <span className="text-[11px] block">
                            Em: {lead.email || 'None'}
                          </span>
                        </div>
                        
                        {/* Spec fields */}
                        <div className="space-y-1 md:text-right border-t md:border-t-0 md:border-l border-neutral-200 dark:border-neutral-800 pt-2 md:pt-0 md:pl-4">
                          <span className="text-[10px] font-mono tracking-wider block text-neutral-405 uppercase">
                            Interest / Budget allocation
                          </span>
                          <span className="text-[11px] font-serif font-semibold block text-neutral-900 dark:text-white">
                            {lead.propertyName ? `${lead.propertyName} (${lead.propertyType})` : lead.propertyType}
                          </span>
                          <span className="font-mono text-amber-600 dark:text-amber-400 font-bold block text-[11px]">
                            {lead.budget}
                          </span>
                        </div>
                      </div>

                      {/* Msg */}
                      <p className="p-3 rounded bg-white dark:bg-neutral-950 text-xs italic text-neutral-510 dark:text-neutral-400 leading-normal border border-neutral-100 dark:border-neutral-900/60 font-sans">
                        "{lead.message}"
                      </p>

                      {/* Status select tracker */}
                      <div className="flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-neutral-900/65">
                        <span className="text-[10px] font-mono text-neutral-404">
                          Registry logged: {lead.timestamp}
                        </span>
                        
                        <div className="flex items-center space-x-2">
                          <span className="text-[9px] font-mono text-neutral-400">Vetting:</span>
                          <select
                            value={statuses[idx] || 'New Profile Logged'}
                            onChange={(e) => handleStatusChange(idx, e.target.value)}
                            className="bg-white dark:bg-neutral-950 border border-neutral-205 dark:border-neutral-900 text-[10px] text-neutral-700 dark:text-neutral-300 font-mono py-1 px-2.5 rounded cursor-pointer outline-none focus:border-amber-500"
                          >
                            <option value="New Profile Logged">New Profile Logged</option>
                            <option value="Verifying Title Needs">Verifying Title Needs</option>
                            <option value="Executive Contacted">Executive Contacted</option>
                            <option value="Awaiting Site Tour Run">Awaiting Site Tour Run</option>
                            <option value="Registry Settled">Registry Settled</option>
                          </select>
                        </div>
                      </div>
                      
                    </div>
                  ))}
                </div>
              )}

            </div>

            {/* Bottom Actions footer */}
            <div className="p-6 bg-neutral-50 dark:bg-neutral-950 border-t border-neutral-150 dark:border-neutral-900 flex gap-3">
              <button
                disabled={leads.length === 0}
                onClick={exportCSV}
                className="flex-grow py-3 bg-neutral-900 hover:bg-neutral-800 disabled:opacity-40 disabled:hover:bg-neutral-900 text-white rounded text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Export Ledger (CSV)
              </button>

              <button
                disabled={leads.length === 0}
                onClick={onClearLeads}
                className="px-4.5 py-3 border border-red-500/25 dark:border-red-500/10 text-red-550 dark:text-red-400 hover:bg-red-500/5 hover:text-red-650 disabled:opacity-40 disabled:hover:bg-transparent rounded duration-200 transition-colors flex items-center justify-center cursor-pointer"
                title="Wipe leads memory"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
