import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Phone, Mail } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, onOpenConsultation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (pageId: string) => {
    onNavigate(pageId);
    setIsMobileMenuOpen(false);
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

            {/* Brand Logo — bigger, clear, no background */}
            <button
              onClick={() => handleNavClick('home')}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg shrink-0"
              aria-label="Skenetic Digital Home"
            >
              <img
                src="/skenetic_logo.png"
                alt="Skenetic Digital"
                className="h-12 sm:h-14 lg:h-16 w-auto object-contain"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </button>

            {/* Desktop Navigation — no active highlight, plain links */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-0.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-150 rounded-lg whitespace-nowrap cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Desktop CTA — right side clean */}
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
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-6 shadow-lg">
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="flex items-center px-4 py-3 rounded-xl text-left text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col gap-2.5">
                <button
                  onClick={() => { setIsMobileMenuOpen(false); onOpenConsultation(); }}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md transition-all cursor-pointer"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight size={16} />
                </button>

                <div className="flex flex-col gap-1.5 pt-2 text-xs text-slate-500 px-1">
                  <a
                    href={`tel:${COMPANY_DETAILS.phones[0].raw}`}
                    className="flex items-center gap-2 py-1 text-slate-600 hover:text-blue-600"
                  >
                    <Phone size={13} className="text-blue-500" />
                    <span>{COMPANY_DETAILS.phones[0].display}</span>
                  </a>
                  <a
                    href={`mailto:${COMPANY_DETAILS.email}`}
                    className="flex items-center gap-2 py-1 text-slate-600 hover:text-blue-600"
                  >
                    <Mail size={13} className="text-blue-500" />
                    <span>{COMPANY_DETAILS.email}</span>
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
