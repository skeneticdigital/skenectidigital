import React from 'react';
import {
  Globe,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Home,
  Info,
  Layers,
  PhoneCall,
  Share2,
  TrendingUp,
  Search,
  Receipt,
  Smartphone,
  Code2,
  Users,
  ShieldCheck,
  Facebook,
  Instagram,
  Linkedin,
} from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';

interface FooterProps {
  onNavigate: (page: string) => void;
  onSelectService: (serviceId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectService }) => {
  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceClick = (serviceId: string) => {
    onNavigate('services');
    onSelectService(serviceId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-blue-700 text-white pt-14 pb-8 overflow-hidden">
      {/* Subtle depth overlays */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-900/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">



        {/* â”€â”€ MAIN GRID â”€â”€ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/20">

          {/* Column 1: Logo + Description + Socials */}
          <div className="lg:col-span-3 flex flex-col items-center gap-5">
            <button
              onClick={() => handleNav('home')}
              aria-label="Skenetic Digital Home"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-xl"
            >
              <img
                src="/skenetic_logo.png"
                alt="Skenetic Digital"
                className="h-16 sm:h-20 w-auto object-contain brightness-0 invert"
              />
            </button>
            <p className="text-sm text-white/85 leading-relaxed text-center">
              We specialize in web development, mobile apps, and digital marketing tailored to your business goals. From concept to launch, we deliver smart, scalable, and results-driven solutions.
            </p>
            <div className="flex items-center gap-3">
              <a href={COMPANY_DETAILS.socials.facebook} target="_blank" rel="noreferrer noopener"
                className="w-9 h-9 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-blue-700 transition-all duration-200" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href={COMPANY_DETAILS.socials.instagram} target="_blank" rel="noreferrer noopener"
                className="w-9 h-9 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-pink-600 transition-all duration-200" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href={COMPANY_DETAILS.socials.linkedin} target="_blank" rel="noreferrer noopener"
                className="w-9 h-9 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-blue-800 transition-all duration-200" aria-label="LinkedIn">
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase flex items-center gap-2 mb-2 opacity-90">
              <Layers size={14} className="opacity-70" /><span>Quick Links</span>
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { id: 'home', label: 'Home', icon: <Home size={13} /> },
                { id: 'about', label: 'About Us', icon: <Info size={13} /> },
                { id: 'services', label: 'Services', icon: <Layers size={13} /> },
                { id: 'contact', label: 'Contact Us', icon: <PhoneCall size={13} /> },
              ].map((item) => (
                <li key={item.id}>
                  <button onClick={() => handleNav(item.id)}
                    className="flex items-center gap-2 text-sm text-white/85 hover:text-white transition-colors cursor-pointer group">
                    <span className="opacity-60 group-hover:opacity-100 transition-opacity">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Digital Marketing */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase flex items-center gap-2 mb-2 opacity-90">
              <TrendingUp size={14} className="opacity-70" /><span>Digital Marketing</span>
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { id: 'social-media-ads', label: 'Social Media Ads', icon: <TrendingUp size={13} /> },
                { id: 'seo', label: 'SEO', icon: <Search size={13} /> },
                { id: 'social-media-management', label: 'Social Media Management', icon: <Share2 size={13} /> },
                { id: 'billing-software-development', label: 'Billing Software', icon: <Receipt size={13} /> },
              ].map((item) => (
                <li key={item.id}>
                  <button onClick={() => handleServiceClick(item.id)}
                    className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors text-left cursor-pointer group">
                    <span className="opacity-60 group-hover:opacity-100 transition-opacity shrink-0">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: IT Services */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase flex items-center gap-2 mb-2 opacity-90">
              <Code2 size={14} className="opacity-70" /><span>IT Services</span>
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { id: 'website-development', label: 'Website Development', icon: <Globe size={13} /> },
                { id: 'android-app-development', label: 'Android App Dev', icon: <Smartphone size={13} /> },
                { id: 'software-development', label: 'Software Development', icon: <Code2 size={13} /> },
                { id: 'crm-services', label: 'CRM Services', icon: <Users size={13} /> },
                { id: 'website-maintenance', label: 'Website Maintenance', icon: <ShieldCheck size={13} /> },
              ].map((item) => (
                <li key={item.id}>
                  <button onClick={() => handleServiceClick(item.id)}
                    className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors text-left cursor-pointer group">
                    <span className="opacity-60 group-hover:opacity-100 transition-opacity shrink-0">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact Details */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase flex items-center gap-2 mb-2 opacity-90">
              <PhoneCall size={14} className="opacity-70" /><span>Contact Details</span>
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              <a href={COMPANY_DETAILS.websiteUrl} target="_blank" rel="noreferrer noopener"
                className="flex items-center gap-2.5 text-white/85 hover:text-white transition-colors">
                <Globe size={15} className="opacity-70 shrink-0" />
                <span>{COMPANY_DETAILS.website}</span>
                <ArrowUpRight size={13} className="opacity-50" />
              </a>
              <a href={`mailto:${COMPANY_DETAILS.email}`}
                className="flex items-center gap-2.5 text-white/85 hover:text-white transition-colors">
                <Mail size={15} className="opacity-70 shrink-0" />
                <span>{COMPANY_DETAILS.email}</span>
              </a>
              <div className="flex flex-col gap-2">
                {COMPANY_DETAILS.phones.map((phone, idx) => (
                  <a key={idx} href={`tel:${phone.raw}`}
                    className="flex items-center gap-2.5 text-white/85 hover:text-white transition-colors">
                    <Phone size={15} className="opacity-70 shrink-0" />
                    <span className="font-medium">{phone.display}</span>
                  </a>
                ))}
              </div>
              <div className="flex items-start gap-2.5 text-sm text-white/85 leading-relaxed">
                <MapPin size={15} className="opacity-70 shrink-0 mt-0.5" />
                <span>{COMPANY_DETAILS.address.full}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-7 text-center">
          <p className="text-sm text-white/60 font-normal">
            Copyright @2025 All Right Reserved{' '}
            <a
              href="https://skeneticdigital.com/"
              target="_blank"
              rel="noreferrer noopener"
              className="text-white font-semibold hover:text-white/80 transition-colors underline underline-offset-4 decoration-white/30"
            >
              skeneticdigital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};


