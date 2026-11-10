import React, { useState } from 'react';
import { MessageCircle, Phone, Mail, Facebook, Instagram, Linkedin, X, MessageSquareMore } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';

export const FloatingContact: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  const buttons = [
    {
      icon: <MessageCircle size={21} fill="white" strokeWidth={1.5} />,
      label: 'WhatsApp',
      href: `https://wa.me/${COMPANY_DETAILS.phones[0].raw.replace('+', '')}?text=Hello%2C%20I%27m%20interested%20in%20your%20services`,
      bg: '#25D366',
      shadow: 'rgba(37,211,102,0.45)',
      external: true,
    },
    {
      icon: <Phone size={19} strokeWidth={2} />,
      label: COMPANY_DETAILS.phones[0].display,
      href: `tel:${COMPANY_DETAILS.phones[0].raw}`,
      bg: '#2563EB',
      shadow: 'rgba(37,99,235,0.4)',
      external: false,
    },
    {
      icon: <Mail size={19} strokeWidth={2} />,
      label: 'Email Us',
      href: `mailto:${COMPANY_DETAILS.email}`,
      bg: '#0ea5e9',
      shadow: 'rgba(14,165,233,0.4)',
      external: false,
    },
    {
      icon: <Facebook size={19} strokeWidth={2} />,
      label: 'Facebook',
      href: COMPANY_DETAILS.socials.facebook,
      bg: '#1877F2',
      shadow: 'rgba(24,119,242,0.4)',
      external: true,
    },
    {
      icon: <Instagram size={19} strokeWidth={2} />,
      label: 'Instagram',
      href: COMPANY_DETAILS.socials.instagram,
      bg: '#E1306C',
      shadow: 'rgba(225,48,108,0.4)',
      external: true,
    },
    {
      icon: <Linkedin size={19} strokeWidth={2} />,
      label: 'LinkedIn',
      href: COMPANY_DETAILS.socials.linkedin,
      bg: '#0A66C2',
      shadow: 'rgba(10,102,194,0.4)',
      external: true,
    },
  ];

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-2.5">
      {/* Icon buttons — slide in/out */}
      <div
        className="flex flex-col gap-2.5 transition-all duration-300 ease-in-out"
        style={{
          opacity: isOpen ? 1 : 0,
          transform: isOpen ? 'translateX(0)' : 'translateX(80px)',
          pointerEvents: isOpen ? 'auto' : 'none',
        }}
      >
        {buttons.map((btn, idx) => (
          <a
            key={idx}
            href={btn.href}
            target={btn.external ? '_blank' : undefined}
            rel={btn.external ? 'noreferrer noopener' : undefined}
            aria-label={btn.label}
            className="relative flex items-center justify-center w-11 h-11 text-white rounded-full transition-all duration-200 group hover:scale-110 active:scale-95"
            style={{
              backgroundColor: btn.bg,
              boxShadow: `0 4px 14px ${btn.shadow}`,
              transitionDelay: isOpen ? `${idx * 40}ms` : '0ms',
            }}
          >
            {btn.icon}

            {/* Tooltip on hover */}
            <span
              className="absolute right-14 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-slate-900/90 text-white text-xs font-medium rounded-lg
                         whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-150
                         shadow-lg backdrop-blur-sm -translate-x-1 group-hover:translate-x-0"
            >
              {btn.label}
              {/* Tooltip arrow */}
              <span className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-slate-900/90" />
            </span>
          </a>
        ))}
      </div>

      {/* Toggle button — always visible */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close quick contacts' : 'Open quick contacts'}
        className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 group hover:scale-110 active:scale-95 cursor-pointer shadow-lg"
        style={{
          backgroundColor: isOpen ? '#64748b' : '#2563EB',
          boxShadow: isOpen
            ? '0 4px 14px rgba(100,116,139,0.4)'
            : '0 4px 14px rgba(37,99,235,0.45)',
        }}
      >
        <span
          className="text-white transition-transform duration-300"
          style={{ transform: isOpen ? 'rotate(0deg)' : 'rotate(180deg)' }}
        >
          {isOpen ? <X size={18} strokeWidth={2.5} /> : <MessageSquareMore size={18} strokeWidth={2} />}
        </span>
      </button>
    </div>
  );
};
