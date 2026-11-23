import React from 'react';
import { WhatsAppIcon } from './BrandIcons';
import { COMPANY_DETAILS } from '../data/companyData';

export const FloatingContact: React.FC = () => {
  const whatsappNumber = COMPANY_DETAILS.whatsapp || COMPANY_DETAILS.phones[0].raw.replace('+', '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hello%20Skenetic%20Digital%2C%20I%20would%20like%20to%20enquire%20about%20your%20services`;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Skenetic Digital on WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg shadow-[#25D366]/35 transition-all duration-300 hover:scale-110 active:scale-95 hover:shadow-xl hover:shadow-[#25D366]/45 focus:outline-none focus:ring-4 focus:ring-[#25D366]/30 cursor-pointer"
      >
        {/* Subtle breathing ripple wave */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none duration-1000" />
        
        {/* WhatsApp Official Logo */}
        <WhatsAppIcon size={30} className="relative z-10 text-white drop-shadow-sm" />

        {/* Hover Tooltip on desktop */}
        <span
          className="absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg
                     whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200
                     shadow-md -translate-x-1 group-hover:translate-x-0 hidden sm:block"
        >
          Chat with Us
          <span className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-slate-900" />
        </span>
      </a>
    </div>
  );
};
