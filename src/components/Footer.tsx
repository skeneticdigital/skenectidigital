import React from 'react';
import {
  Globe,
  Mail,
  Phone,
  MapPin,
  Home,
  Info,
  Layers,
  PhoneCall,
  Share2,
  TrendingUp,
  Search,
  Smartphone,
  Code2,
  Users,
  ShieldCheck,
  GraduationCap,
} from 'lucide-react';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from './BrandIcons';
import { COMPANY_DETAILS } from '../data/companyData';
import { buildWhatsAppEnquiryUrl } from '../data/pricingData';
import { routeToPath, RouteKey } from '../App';

interface FooterProps {
  onNavigate: (page: string) => void;
  onSelectService?: (serviceId: string) => void;
}

const SERVICE_ROUTES: Record<string, string> = {
  'website-development': 'website-development',
  'android-app-development': 'android-app-development',
  'software-development': 'software-development',
  'crm-services': 'crm-services',
  'website-maintenance': 'website-maintenance',
  'social-media-ads': 'social-media-ads',
  'seo': 'seo',
  'social-media-management': 'social-media-management',
};

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (page: string) => {
    const route = page === 'about' ? 'about-us-3' : page === 'contact' ? 'contact-us' : page;
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceClick = (serviceId: string) => {
    const route = SERVICE_ROUTES[serviceId] || 'services';
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappHref = buildWhatsAppEnquiryUrl('General Consultation');

  return (
    <footer className="relative bg-blue-700 text-white pt-14 pb-8 overflow-hidden">
      {/* Subtle depth overlays */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-900/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/20">
          {/* Column 1: Logo + Description + Socials */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-start gap-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNav('home');
              }}
              aria-label="Skenetic Digital Home"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-xl cursor-pointer"
            >
              <img
                src="/skenetic_logo.png"
                alt="Skenetic Digital"
                className="h-16 sm:h-20 w-auto object-contain brightness-0 invert"
              />
            </a>
            <p className="text-sm text-white/85 leading-relaxed text-center lg:text-left">
              We specialize in web development, mobile apps, and digital marketing tailored to your business goals. From concept to launch, we deliver smart, scalable, and results-driven solutions.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={COMPANY_DETAILS.socials.facebook}
                target="_blank"
                rel="noreferrer noopener"
                className="w-9 h-9 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center text-white hover:bg-[#1877F2] hover:border-[#1877F2] transition-all duration-200"
                aria-label="Facebook"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href={COMPANY_DETAILS.socials.instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="w-9 h-9 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center text-white hover:bg-[#E1306C] hover:border-[#E1306C] transition-all duration-200"
                aria-label="Instagram"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={COMPANY_DETAILS.socials.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="w-9 h-9 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] transition-all duration-200"
                aria-label="LinkedIn"
              >
                <LinkedInIcon size={16} />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer noopener"
                className="w-9 h-9 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center text-white hover:bg-[#25D366] hover:border-[#25D366] transition-all duration-200"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase flex items-center gap-2 mb-2 opacity-90">
              <Layers size={14} className="opacity-70" />
              <span>Quick Links</span>
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { id: 'home', path: '/', label: 'Home', icon: <Home size={13} /> },
                { id: 'about-us-3', path: '/about-us-3/', label: 'About Us', icon: <Info size={13} /> },
                { id: 'services', path: '/services/', label: 'Services', icon: <Layers size={13} /> },
                { id: 'careers/internship', path: '/careers/internship/', label: 'Internship Program', icon: <GraduationCap size={13} /> },
                { id: 'retail-pos', path: '/retail-pos/', label: 'Retail POS Software', icon: <Layers size={13} /> },
                { id: 'crm-services', path: '/crm-services/', label: 'CRM Software', icon: <Users size={13} /> },
                { id: 'contact-us', path: '/contact-us/', label: 'Contact Us', icon: <PhoneCall size={13} /> },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.id);
                    }}
                    className="flex items-center gap-2 text-sm text-white/85 hover:text-white transition-colors cursor-pointer group"
                  >
                    <span className="opacity-60 group-hover:opacity-100 transition-opacity shrink-0">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Digital Marketing */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase flex items-center gap-2 mb-2 opacity-90">
              <TrendingUp size={14} className="opacity-70" />
              <span>Digital Marketing</span>
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { id: 'social-media-ads', path: '/social-media-ads/', label: 'Social Media Ads', icon: <TrendingUp size={13} /> },
                { id: 'seo', path: '/seo/', label: 'SEO', icon: <Search size={13} /> },
                { id: 'social-media-management', path: '/social-media-management/', label: 'Social Media Management', icon: <Share2 size={13} /> },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleServiceClick(item.id);
                    }}
                    className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors text-left cursor-pointer group"
                  >
                    <span className="opacity-60 group-hover:opacity-100 transition-opacity shrink-0">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: IT Services */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase flex items-center gap-2 mb-2 opacity-90">
              <Code2 size={14} className="opacity-70" />
              <span>IT Services</span>
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { id: 'website-development', path: '/website-development/', label: 'Website Development', icon: <Globe size={13} /> },
                { id: 'android-app-development', path: '/android-app-development/', label: 'Android App Development', icon: <Smartphone size={13} /> },
                { id: 'software-development', path: '/software-development/', label: 'Software Development', icon: <Code2 size={13} /> },
                { id: 'crm-services', path: '/crm-services/', label: 'CRM Services', icon: <Users size={13} /> },
                { id: 'website-maintenance', path: '/website-maintenance/', label: 'Website Maintenance', icon: <ShieldCheck size={13} /> },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleServiceClick(item.id);
                    }}
                    className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors text-left cursor-pointer group"
                  >
                    <span className="opacity-60 group-hover:opacity-100 transition-opacity shrink-0">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact Details */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase flex items-center gap-2 mb-2 opacity-90">
              <PhoneCall size={14} className="opacity-70" />
              <span>Contact Details</span>
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              <p className="font-semibold text-white">{COMPANY_DETAILS.name}</p>
              <a
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="flex items-center gap-2.5 text-white/85 hover:text-white transition-colors break-all"
              >
                <Mail size={15} className="opacity-70 shrink-0" />
                <span>{COMPANY_DETAILS.email}</span>
              </a>
              <div className="flex flex-col gap-2">
                {COMPANY_DETAILS.phones.map((phone, idx) => (
                  <a
                    key={idx}
                    href={`tel:${phone.raw}`}
                    className="flex items-center gap-2.5 text-white/85 hover:text-white transition-colors"
                  >
                    <Phone size={15} className="opacity-70 shrink-0" />
                    <span className="font-medium">{phone.display}</span>
                  </a>
                ))}
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2.5 text-white/90 hover:text-white transition-colors"
              >
                <WhatsAppIcon size={15} className="text-emerald-300 shrink-0" />
                <span className="font-medium">WhatsApp: +91 9080917850</span>
              </a>
              <div className="flex items-start gap-2.5 text-sm text-white/85 leading-relaxed">
                <MapPin size={15} className="opacity-70 shrink-0 mt-0.5" />
                <span>
                  137/24 Bhagavathi Bhavanam,
                  <br />
                  SBI Opposite,
                  <br />
                  Srivilliputtur – 626125.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-7 text-center">
          <p className="text-sm text-white/60 font-normal">
            Copyright © {new Date().getFullYear()} All Rights Reserved{' '}
            <a
              href="https://skeneticdigital.com"
              target="_blank"
              rel="noreferrer noopener"
              className="text-white font-semibold hover:text-white/80 transition-colors underline underline-offset-4 decoration-white/30"
            >
              Skenetic Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
