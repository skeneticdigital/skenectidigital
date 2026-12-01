import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, Phone, Mail, ChevronDown, Globe, Smartphone, Code2, Users, ShieldCheck, TrendingUp, Search, Share2, Receipt, GraduationCap } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';
import { routeToPath, RouteKey } from '../App';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
}

const IT_SERVICES = [
  { id: 'website-development',     path: '/website-development/',     label: 'Website Development',     icon: <Globe size={15} /> },
  { id: 'android-app-development', path: '/android-app-development/', label: 'Android App Development', icon: <Smartphone size={15} /> },
  { id: 'software-development',    path: '/software-development/',    label: 'Software Development',    icon: <Code2 size={15} /> },
  { id: 'website-maintenance',     path: '/website-maintenance/',     label: 'Website Maintenance',     icon: <ShieldCheck size={15} /> },
];

const DIGITAL_MARKETING_SERVICES = [
  { id: 'social-media-ads',         path: '/social-media-ads/',        label: 'Social Media Ads',        icon: <TrendingUp size={15} /> },
  { id: 'seo',                      path: '/seo/',                     label: 'SEO',                     icon: <Search size={15} /> },
  { id: 'social-media-management',  path: '/social-media-management/', label: 'Social Media Management', icon: <Share2 size={15} /> },
];

const PRODUCTS = [
  { id: 'retail-pos-software', path: '/retail-pos/',   label: 'Retail POS Software', icon: <Receipt size={15} /> },
  { id: 'crm-services',        path: '/crm-services/', label: 'CRM Software',        icon: <Users size={15} /> },
];

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, onOpenConsultation }) => {
  const [isScrolled, setIsScrolled]         = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen]     = useState(false);
  const [productsOpen, setProductsOpen]     = useState(false);
  const [careersOpen, setCareersOpen]       = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileCareersOpen, setMobileCareersOpen]   = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const productsDropdownRef = useRef<HTMLDivElement>(null);
  const careersDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
      if (productsDropdownRef.current && !productsDropdownRef.current.contains(e.target as Node)) {
        setProductsOpen(false);
      }
      if (careersDropdownRef.current && !careersDropdownRef.current.contains(e.target as Node)) {
        setCareersOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleNavClick = (pageId: string) => {
    // Normalise canonical route targets
    const route = pageId === 'about' ? 'about-us-3' : pageId === 'contact' ? 'contact-us' : pageId;
    onNavigate(route);
    setIsMobileMenuOpen(false);
    setServicesOpen(false);
    setProductsOpen(false);
    setCareersOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceClick = (serviceId: string) => {
    // Map service IDs to their exact canonical page routes
    const SERVICE_ROUTES: Record<string, string> = {
      'website-development': 'website-development',
      'android-app-development': 'android-app-development',
      'software-development': 'software-development',
      'crm-services': 'crm-services',
      'website-maintenance': 'website-maintenance',
      'social-media-ads': 'social-media-ads',
      'seo': 'seo',
      'social-media-management': 'social-media-management',
      'retail-pos-software': 'retail-pos',
    };
    const route = SERVICE_ROUTES[serviceId] || 'services';
    onNavigate(route);
    setServicesOpen(false);
    setProductsOpen(false);
    setCareersOpen(false);
    setIsMobileMenuOpen(false);
    setMobileServicesOpen(false);
    setMobileProductsOpen(false);
    setMobileCareersOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm py-3'
            : 'bg-white/90 backdrop-blur-sm border-b border-slate-100 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6">

            {/* Logo */}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg shrink-0 cursor-pointer"
              aria-label="Skenetic Digital Home"
            >
              <img
                src="/skenetic_logo.png"
                alt="Skenetic Digital"
                className="h-12 sm:h-14 lg:h-16 w-auto object-contain"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-0.5">

              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('home');
                }}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-150 rounded-lg whitespace-nowrap cursor-pointer"
              >
                Home
              </a>

              <a
                href="/about-us-3/"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('about-us-3');
                }}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-150 rounded-lg whitespace-nowrap cursor-pointer"
              >
                About Us
              </a>

              {/* Services dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-150 rounded-lg whitespace-nowrap cursor-pointer"
                >
                  Services
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* Dropdown panel */}
                {servicesOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[480px] bg-white border border-slate-200 rounded-2xl shadow-xl p-4 z-50">
                    <div className="grid grid-cols-2 gap-4">

                      {/* IT Services */}
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-2">IT Services</p>
                        <div className="flex flex-col gap-0.5">
                          {IT_SERVICES.map((s) => (
                            <a
                              key={s.id}
                              href={s.path}
                              onClick={(e) => {
                                e.preventDefault();
                                handleServiceClick(s.id);
                              }}
                              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-150 cursor-pointer text-left"
                            >
                              <span className="text-blue-500 shrink-0">{s.icon}</span>
                              {s.label}
                            </a>
                          ))}
                        </div>
                      </div>

                      {/* Digital Marketing */}
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-2">Digital Marketing</p>
                        <div className="flex flex-col gap-0.5">
                          {DIGITAL_MARKETING_SERVICES.map((s) => (
                            <a
                              key={s.id}
                              href={s.path}
                              onClick={(e) => {
                                e.preventDefault();
                                handleServiceClick(s.id);
                              }}
                              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-150 cursor-pointer text-left"
                            >
                              <span className="text-blue-500 shrink-0">{s.icon}</span>
                              {s.label}
                            </a>
                          ))}
                        </div>
                      </div>

                    </div>
                    <div className="mt-3 pt-3 border-t border-slate-100">
                      <a
                        href="/services/"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick('services');
                        }}
                        className="block w-full text-center text-sm text-blue-600 font-semibold hover:text-blue-700 transition-colors py-1 cursor-pointer"
                      >
                        View All Services →
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Products dropdown */}
              <div className="relative" ref={productsDropdownRef}>
                <button
                  onClick={() => setProductsOpen(!productsOpen)}
                  className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-150 rounded-lg whitespace-nowrap cursor-pointer"
                >
                  Products
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {productsOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl p-3 z-50">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-2">Our Products</p>
                    <div className="flex flex-col gap-0.5">
                      {PRODUCTS.map((p) => (
                        <a
                          key={p.id}
                          href={p.path}
                          onClick={(e) => {
                            e.preventDefault();
                            handleServiceClick(p.id);
                          }}
                          className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-150 cursor-pointer text-left"
                        >
                          <span className="text-blue-500 shrink-0">{p.icon}</span>
                          {p.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Careers dropdown */}
              <div className="relative" ref={careersDropdownRef}>
                <button
                  onClick={() => setCareersOpen(!careersOpen)}
                  className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors duration-150 rounded-lg whitespace-nowrap cursor-pointer ${
                    currentPage === 'careers' || currentPage === 'careers/internship' || currentPage === 'internship'
                      ? 'text-blue-600 bg-blue-50/80 font-semibold'
                      : 'text-slate-600 hover:text-blue-600'
                  }`}
                >
                  Careers
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${careersOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {careersOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl p-3 z-50">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-2">Opportunities</p>
                    <div className="flex flex-col gap-0.5">
                      <a
                        href="/careers/internship/"
                        onClick={(e) => {
                          e.preventDefault();
                          setCareersOpen(false);
                          handleNavClick('careers/internship');
                        }}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-150 cursor-pointer text-left"
                      >
                        <span className="text-blue-500 shrink-0"><GraduationCap size={16} /></span>
                        <div>
                          <p className="font-semibold text-slate-900 leading-tight">Internship</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">6 Domains · Live Projects</p>
                        </div>
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <a
                href="/blogs/"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('blogs');
                }}
                className={`px-4 py-2 text-sm font-medium transition-colors duration-150 rounded-lg whitespace-nowrap cursor-pointer ${
                  currentPage === 'blogs' || currentPage.startsWith('blogs/')
                    ? 'text-blue-600 bg-blue-50/80 font-semibold'
                    : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                Blogs
              </a>

              <a
                href="/contact-us/"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact-us');
                }}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-150 rounded-lg whitespace-nowrap cursor-pointer"
              >
                Contact Us
              </a>
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center">
              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-200 hover:shadow-blue-300 transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight size={15} />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-colors focus:outline-none"
                aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-6 shadow-lg">
            <div className="flex flex-col gap-1">

              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('home');
                }}
                className="px-4 py-3 rounded-xl text-left text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                Home
              </a>

              <a
                href="/about-us-3/"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('about-us-3');
                }}
                className="px-4 py-3 rounded-xl text-left text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                About Us
              </a>

              {/* Mobile Services accordion */}
              <div>
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  <span>Services</span>
                  <ChevronDown size={15} className={`transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileServicesOpen && (
                  <div className="pl-4 flex flex-col gap-1 mt-1">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-3 pt-1">IT Services</p>
                    {IT_SERVICES.map((s) => (
                      <a
                        key={s.id}
                        href={s.path}
                        onClick={(e) => {
                          e.preventDefault();
                          handleServiceClick(s.id);
                        }}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-colors text-left"
                      >
                        <span className="text-blue-400">{s.icon}</span>{s.label}
                      </a>
                    ))}
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-3 pt-2">Digital Marketing</p>
                    {DIGITAL_MARKETING_SERVICES.map((s) => (
                      <a
                        key={s.id}
                        href={s.path}
                        onClick={(e) => {
                          e.preventDefault();
                          handleServiceClick(s.id);
                        }}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-colors text-left"
                      >
                        <span className="text-blue-400">{s.icon}</span>{s.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Products accordion */}
              <div>
                <button
                  onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  <span>Products</span>
                  <ChevronDown size={15} className={`transition-transform ${mobileProductsOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileProductsOpen && (
                  <div className="pl-4 flex flex-col gap-1 mt-1">
                    {PRODUCTS.map((p) => (
                      <a
                        key={p.id}
                        href={p.path}
                        onClick={(e) => {
                          e.preventDefault();
                          handleServiceClick(p.id);
                        }}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-colors text-left"
                      >
                        <span className="text-blue-400">{p.icon}</span>{p.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Careers accordion */}
              <div>
                <button
                  onClick={() => setMobileCareersOpen(!mobileCareersOpen)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    currentPage === 'careers' || currentPage === 'careers/internship' || currentPage === 'internship'
                      ? 'text-blue-600 bg-blue-50/80 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span>Careers</span>
                  <ChevronDown
                    size={15}
                    className={`transition-transform ${mobileCareersOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {mobileCareersOpen && (
                  <div className="pl-4 flex flex-col gap-1 mt-1">
                    <a
                      href="/careers/internship/"
                      onClick={(e) => {
                        e.preventDefault();
                        setIsMobileMenuOpen(false);
                        handleNavClick('careers/internship');
                      }}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-colors text-left"
                    >
                      <span className="text-blue-500 shrink-0"><GraduationCap size={15} /></span>
                      <div>
                        <p className="font-semibold text-slate-900 text-xs">Internship</p>
                        <p className="text-[10px] text-slate-400">6 Domains · Live Projects</p>
                      </div>
                    </a>
                  </div>
                )}
              </div>

              <a
                href="/blogs/"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('blogs');
                }}
                className="px-4 py-3 rounded-xl text-left text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                Blogs
              </a>

              <a
                href="/contact-us/"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact-us');
                }}
                className="px-4 py-3 rounded-xl text-left text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                Contact Us
              </a>

              <div className="pt-3 mt-1 border-t border-slate-200">
                <button
                  onClick={() => { setIsMobileMenuOpen(false); onOpenConsultation(); }}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md transition-all cursor-pointer"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight size={16} />
                </button>
                <div className="flex flex-col gap-1 pt-3 text-xs px-1">
                  <a href={`tel:${COMPANY_DETAILS.phones[0].raw}`}
                    className="flex items-center gap-2 py-1 text-slate-600 hover:text-blue-600">
                    <Phone size={13} className="text-blue-500" />
                    {COMPANY_DETAILS.phones[0].display}
                  </a>
                  <a href={`mailto:${COMPANY_DETAILS.email}`}
                    className="flex items-center gap-2 py-1 text-slate-600 hover:text-blue-600">
                    <Mail size={13} className="text-blue-500" />
                    {COMPANY_DETAILS.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
