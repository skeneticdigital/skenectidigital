import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Shield,
  Star,
  TrendingUp,
  Cpu,
  ChevronRight,
  Phone,
} from 'lucide-react';
import {
  COMPANY_DETAILS,
  SERVICES_DATA,
  WHY_CHOOSE_ITEMS,
  CONSULTING_DIFFERENCE,
  WORKING_PROCESS,
  FAQ_ITEMS,
  ServiceItem,
} from '../data/companyData';
import { DynamicIcon } from '../components/DynamicIcon';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onSelectService: (service: ServiceItem) => void;
  onOpenConsultation: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectService,
  onOpenConsultation,
}) => {
  const [activeServiceTab, setActiveServiceTab] = useState<'all' | 'it' | 'marketing'>('all');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const filteredServices = SERVICES_DATA.filter((s) => {
    if (activeServiceTab === 'all') return true;
    return s.category === activeServiceTab;
  });

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <div className="relative overflow-hidden bg-white">
      {/* =========================================================================
          1. HERO SECTION
      ========================================================================= */}
      <section className="relative min-h-[92vh] flex items-center pt-28 pb-16 lg:pt-36 lg:pb-24 bg-gradient-to-b from-slate-50 via-white to-white bg-tech-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.1] text-balance">
                Engineering <span className="text-blue-600">Scalable Digital</span> Experiences That Accelerate Growth
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                Skenetic Digital delivers high-performance website development, custom software engineering, Android apps, and result-driven digital marketing for ambitious companies.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                <button
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all duration-200 cursor-pointer active:scale-95"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight size={17} />
                </button>
                <button
                  onClick={onOpenConsultation}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 transition-all duration-200 cursor-pointer active:scale-95 shadow-sm"
                >
                  <span>Let&apos;s Talk</span>
                </button>
              </div>

            </div>

            {/* Right Column: Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 shadow-xl group">
                <div className="aspect-[16/10] sm:aspect-[16/11] w-full overflow-hidden relative">
                  <img
                    src="/src/assets/images/hero_tech_agency_1793955934423.jpg"
                    alt="Skenetic Digital Technology Engineering"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. BRAND INTRODUCTION BANNER
      ========================================================================= */}
      <section className="py-8 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <h2 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
                Empowering Businesses Across Web, Mobile, Software &amp; Digital Marketing
              </h2>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-600 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-blue-500" />
                Tailored Architecture
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-blue-500" />
                Clean Scalable Code
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-blue-500" />
                Full Security Compliance
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. ABOUT SKENETIC DIGITAL
      ========================================================================= */}
      <section className="py-20 lg:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual element */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 shadow-lg">
                <img
                  src="/src/assets/images/about_team_office_1793955936817.jpg"
                  alt="Skenetic Digital Collaborative Engineering Workspace"
                  className="w-full h-auto object-cover aspect-[4/3]"
                  referrerPolicy="no-referrer"
                />
                <div className="p-6 bg-white border-t border-slate-200">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-1">
                    Our Core Mission
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed font-normal">
                    &ldquo;{COMPANY_DETAILS.mission}&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start text-left">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">
                About Skenetic Digital
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                Leading the Way to Digital Growth &amp; Innovation
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed font-normal">
                Skenetic Digital is a leading digital solutions company dedicated to delivering high-quality, result-driven services for businesses of all sizes. With deep expertise in modern technology and industry-standard practices, we empower brands to grow, scale, and succeed in an ever-evolving digital landscape.
              </p>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                Backed by skilled professionals and customer-focused processes, Skenetic Digital stands at the forefront of digital transformation—continually evolving to bring our clients the most effective and future-ready solutions.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full">
                {[
                  { icon: <Cpu size={18} />, title: 'Latest & Modern Technologies', desc: 'High-performing modern web, app, and cloud stacks.' },
                  { icon: <TrendingUp size={18} />, title: 'Business-Focused Solutions', desc: 'Engineered to drive sales, leads, and operational efficiency.' },
                  { icon: <Shield size={18} />, title: 'Skilled & Experienced Team', desc: 'Dedicated engineering and marketing specialists.' },
                  { icon: <Star size={18} />, title: 'Excellence in Every Deliverable', desc: 'Strict quality controls and reliable timelines.' },
                ].map((item, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <button
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-md shadow-blue-200 cursor-pointer"
                >
                  <span>Read More About Us</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. WHY CHOOSE SKENETIC DIGITAL
      ========================================================================= */}
      <section className="py-20 lg:py-28 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight text-balance">
              Engineered for Reliability, Built for Business Growth
            </h2>
            <p className="mt-3 text-slate-500 text-sm sm:text-base">
              We combine technical craftsmanship with genuine business acumen, prioritizing long-term client success over transactional deliveries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all duration-300 flex flex-col justify-between group shadow-sm"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors duration-200">
                    <DynamicIcon name={item.iconName} size={22} />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-slate-900 mt-5 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. OUR CORE SERVICES
      ========================================================================= */}
      <section className="py-20 lg:py-28 bg-white bg-dot-matrix relative" id="services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                Our Core Services
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-2">
                Comprehensive IT &amp; Digital Marketing Solutions
              </h2>
              <p className="mt-2 text-slate-500 text-sm sm:text-base max-w-xl">
                Every service is built to solve tangible business bottlenecks and produce measurable outcomes.
              </p>
            </div>

            {/* Category Tabs */}
            <div className="inline-flex p-1 bg-slate-100 border border-slate-200 rounded-xl">
              {(['all', 'it', 'marketing'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveServiceTab(tab)}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    activeServiceTab === tab
                      ? 'bg-white text-blue-600 shadow-sm border border-slate-200'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {tab === 'all' ? `All Services (${SERVICES_DATA.length})` : tab === 'it' ? 'IT Services (5)' : 'Digital Marketing (4)'}
                </button>
              ))}
            </div>
          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all duration-300 flex flex-col justify-between group shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors duration-200">
                      <DynamicIcon name={service.iconName} size={22} />
                    </div>
                    <span className="text-[11px] font-medium tracking-wide uppercase px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200">
                      {service.category === 'it' ? 'IT Service' : service.category === 'marketing' ? 'Digital Marketing' : 'Flagship Product'}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-slate-900 mt-5 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-blue-600 font-medium mt-1">
                    {service.subtitle}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed font-normal">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
                  >
                    <span>View Service Details</span>
                    <ChevronRight size={14} />
                  </button>
                  <button
                    onClick={onOpenConsultation}
                    className="text-xs text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 hover:border-slate-400 transition-all cursor-pointer shadow-sm"
            >
              <span>Explore Complete Services Page</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. THE SKENETIC CONSULTING DIFFERENCE
      ========================================================================= */}
      <section className="py-20 lg:py-28 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                The Skenetic Difference
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-2 text-balance">
                Strategic Consulting Combined with Engineering Precision
              </h2>
              <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                We believe exceptional software is more than clean code—it is an engine for business efficiency, revenue acceleration, and risk mitigation.
              </p>
              <div className="mt-8 p-6 rounded-2xl bg-white border border-blue-200 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-base">Long-Term Partnerships</h3>
                    <p className="text-xs text-slate-500 mt-0.5">We accompany you from initial idea to enterprise scale.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-4">
              {CONSULTING_DIFFERENCE.map((diff) => (
                <div
                  key={diff.number}
                  className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 transition-all duration-200 flex items-start gap-5 shadow-sm"
                >
                  <span className="font-display font-bold text-xl sm:text-2xl text-blue-600 shrink-0 tabular-nums">
                    {diff.number}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-lg text-slate-900">
                      {diff.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-500 leading-relaxed font-normal">
                      {diff.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. FLAGSHIP PRODUCT SPOTLIGHT
      ========================================================================= */}
      <section className="py-20 lg:py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 px-3 py-1 rounded-full bg-blue-50 border border-blue-200">
                Flagship Retail Solution
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-4">
                Smart Retail POS Software &amp; Billing Systems
              </h2>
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
                  src="/src/assets/images/retail_pos_software_1793955937299.jpg"
                  alt="Modern Retail POS Billing Terminal"
                  className="w-full h-auto object-cover aspect-[16/10]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. OUR WORKING PROCESS
      ========================================================================= */}
      <section className="py-20 lg:py-28 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              A Transparent, Structured Project Journey
            </h2>
            <p className="mt-3 text-slate-500 text-sm sm:text-base">
              Our well-defined methodology ensures smooth execution, clear milestone delivery, and predictable business results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKING_PROCESS.map((item, idx) => (
              <div
                key={idx}
                className="relative p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all duration-300 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <span className="font-display font-black text-4xl text-blue-100 tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-display font-bold text-lg text-slate-900 mt-3">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          9. FAQ SECTION
      ========================================================================= */}
      <section className="py-20 lg:py-28 bg-slate-50 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Everything You Need to Know
            </h2>
            <p className="mt-2 text-slate-500 text-sm sm:text-base">
              Clear answers regarding our services, delivery timelines, and project workflow.
            </p>
          </div>

          <div className="flex flex-col gap-3.5">
            {FAQ_ITEMS.map((faq, idx) => {
              const isExpanded = expandedFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden transition-all duration-200 shadow-sm hover:shadow-md"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                    aria-expanded={isExpanded}
                  >
                    <span className="font-display font-semibold text-base sm:text-lg text-slate-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`text-blue-600 shrink-0 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isExpanded && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
};
