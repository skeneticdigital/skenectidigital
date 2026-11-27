import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Phone,
} from 'lucide-react';
import {
  SERVICES_DATA,
  COMPANY_DETAILS,
  ServiceItem,
} from '../data/companyData';
import { DynamicIcon } from '../components/DynamicIcon';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
  onSelectService: (service: ServiceItem) => void;
  onOpenConsultation: () => void;
  onEnquirePackage?: (service: string, packageName?: string) => void;
}

const SERVICE_PAGE_MAP: Record<string, string> = {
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

const SERVICE_PAGE_URLS: Record<string, string> = {
  'website-development': '/website-development/',
  'android-app-development': '/android-app-development/',
  'software-development': '/software-development/',
  'crm-services': '/crm-services/',
  'website-maintenance': '/website-maintenance/',
  'social-media-ads': '/social-media-ads/',
  'seo': '/seo/',
  'social-media-management': '/social-media-management/',
  'retail-pos-software': '/retail-pos/',
};

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onSelectService,
  onOpenConsultation,
  onEnquirePackage,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'it' | 'marketing' | 'product'>('all');

  const itCount = SERVICES_DATA.filter((s) => s.category === 'it').length;
  const marketingCount = SERVICES_DATA.filter((s) => s.category === 'marketing').length;
  const productCount = SERVICES_DATA.filter((s) => s.category === 'product').length;

  const filteredServices = SERVICES_DATA.filter((s) => {
    if (activeCategory === 'all') return true;
    return s.category === activeCategory;
  });

  const handleOpenServicePage = (service: ServiceItem) => {
    const route = SERVICE_PAGE_MAP[service.id];
    if (route) {
      onNavigate(route);
    } else {
      onSelectService(service);
    }
  };

  return (
    <div className="pt-24 lg:pt-32 pb-20 bg-white text-slate-900">
      {/* HERO SECTION */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight">
            Tailored IT &amp; Digital Marketing Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal">
            We specialize in web development, mobile apps, software engineering, and digital marketing tailored to your business goals. From concept to launch, we deliver smart, scalable, and results-driven solutions.
          </p>

          {/* Category Filter */}
          <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-2 p-1.5 bg-slate-100 border border-slate-200 rounded-2xl shadow-sm">
            {[
              { key: 'all', label: `All Offerings (${SERVICES_DATA.length})` },
              { key: 'it', label: `IT Services (${itCount})` },
              { key: 'marketing', label: `Digital Marketing (${marketingCount})` },
              { key: 'product', label: `Products (${productCount})` },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveCategory(tab.key as 'all' | 'it' | 'marketing' | 'product')}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeCategory === tab.key
                    ? 'bg-white text-blue-600 shadow-sm border border-slate-200'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES LISTING */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
              {activeCategory === 'all'
                ? 'All Solutions & Capabilities'
                : activeCategory === 'it'
                ? 'IT & Software Engineering Services'
                : activeCategory === 'marketing'
                ? 'Digital Marketing Services'
                : 'Software Products & Solutions'}
            </h2>
            <span className="text-xs text-slate-400 font-medium">
              Showing {filteredServices.length} solutions
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group shadow-xs overflow-hidden"
              >
                <div>
                  {service.image && (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-200">
                        <DynamicIcon name={service.iconName} size={20} />
                      </div>
                      <span className="text-[11px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 border border-slate-200/80">
                        {service.category === 'it'
                          ? 'IT Service'
                          : service.category === 'marketing'
                          ? 'Digital Marketing'
                          : 'Software Product'}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl text-slate-900 group-hover:text-blue-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs font-semibold text-blue-600 mt-1">{service.subtitle}</p>
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {service.shortDescription}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col gap-2">
                      {service.deliverables.slice(0, 3).map((del, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-500">
                          <CheckCircle2 size={13} className="text-blue-600 shrink-0" />
                          <span className="truncate">{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between">
                  {SERVICE_PAGE_URLS[service.id] ? (
                    <a
                      href={SERVICE_PAGE_URLS[service.id]}
                      onClick={(e) => {
                        e.preventDefault();
                        handleOpenServicePage(service);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
                    >
                      <span>Explore Service &amp; Plans</span>
                      <ChevronRight size={15} />
                    </a>
                  ) : (
                    <button
                      onClick={() => handleOpenServicePage(service)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
                    >
                      <span>Explore Service &amp; Plans</span>
                      <ChevronRight size={15} />
                    </button>
                  )}

                  <button
                    onClick={() =>
                      onEnquirePackage
                        ? onEnquirePackage(
                            service.id === 'website-maintenance'
                              ? 'Website Maintenance (AMC)'
                              : service.title
                          )
                        : onOpenConsultation()
                    }
                    className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIGITAL ECOSYSTEM SHOWCASE */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-12 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Full-Lifecycle Engineering
                </span>
                <h3 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-2">
                  Unified Development &amp; Continuous Maintenance
                </h3>
                <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                  From architecting your initial MVP to continuous security monitoring and performance optimization, we serve as your extended engineering team.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <a
                    href="/contact-us/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('contact-us');
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer shadow-md shadow-blue-200"
                  >
                    <span>Schedule Project Discussion</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                  <img
                    src="/images/services_digital_ecosystem_1793955936218.jpg"
                    alt="Skenetic Digital Software Ecosystem"
                    className="w-full h-auto object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONSULTATION CTA */}
      <section className="py-20 bg-white border-t border-slate-200 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Have a Specific Project or Feature in Mind?
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Talk directly to our technical consultants to receive an honest timeline estimate and architectural recommendation.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/contact-us/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact-us');
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all cursor-pointer"
            >
              <span>Get Free Technical Consultation</span>
              <ArrowRight size={16} />
            </a>
            <a
              href={`tel:${COMPANY_DETAILS.phones[0].raw}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 hover:border-slate-400 transition-all shadow-sm"
            >
              <Phone size={15} className="text-blue-500" />
              <span>Call: {COMPANY_DETAILS.phones[0].display}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
