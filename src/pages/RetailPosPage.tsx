import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SERVICES_DATA, ServiceItem } from '../data/companyData';

interface RetailPosPageProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenConsultation: () => void;
}

export const RetailPosPage: React.FC<RetailPosPageProps> = ({ onSelectService, onOpenConsultation }) => {
  return (
    <div className="pt-28 lg:pt-32">
      <section className="py-16 lg:py-24 bg-white" id="flagship-pos">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 px-3 py-1 rounded-full bg-blue-50 border border-blue-200">
                Flagship Retail Solution
              </span>
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-4">
                Smart Retail POS Software &amp; Billing Systems
              </h1>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                Smart, secure, and fully customizable Point of Sale systems designed for retail shops, boutiques, and multi-location enterprises. Cut checkout times, track stock automatically, and prevent inventory leakages.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                {['Instant Touch Billing', 'Barcode & Thermal Printing', 'Multi-Store Stock Sync', 'GST-Compliant Invoicing'].map((feat) => (
                  <div key={feat} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-blue-500 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => {
                    const posService = SERVICES_DATA.find((s) => s.id === 'retail-pos-software');
                    if (posService) onSelectService(posService);
                  }}
                  className="px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-200 transition-all cursor-pointer"
                >
                  View POS Specifications
                </button>
                <button
                  onClick={onOpenConsultation}
                  className="px-6 py-3 rounded-xl text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 hover:border-slate-400 transition-all cursor-pointer shadow-sm"
                >
                  Request POS Demo
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-xl">
                <img
                  src="/images/retail_pos_software_1793955937299.jpg"
                  alt="Modern Retail POS Billing Terminal"
                  className="w-full h-auto object-cover aspect-[16/10]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
