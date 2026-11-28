import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Shield,
  Award,
  TrendingUp,
  Cpu,
  ChevronRight,
  Users,
  Code2,
  Globe,
  Smartphone,
  ShieldCheck,
  Receipt,
  Search,
  Share2,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/BrandIcons';
import {
  COMPANY_DETAILS,
  SERVICES_DATA,
  WHY_CHOOSE_ITEMS,
  FAQ_ITEMS,
  ServiceItem,
} from '../data/companyData';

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
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const itServices = SERVICES_DATA.filter((s) => s.category === 'it');
  const marketingServices = SERVICES_DATA.filter((s) => s.category === 'marketing');
  const products = SERVICES_DATA.filter((s) => s.category === 'product');

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const getServicePath = (serviceId: string): string => {
    const routeMap: Record<string, string> = {
      'website-development': '/website-development/',
      'android-app-development': '/android-app-development/',
      'software-development': '/software-development/',
      'website-maintenance': '/website-maintenance/',
      'social-media-ads': '/social-media-ads/',
      'seo': '/seo/',
      'social-media-management': '/social-media-management/',
      'retail-pos-software': '/retail-pos/',
      'crm-services': '/crm-services/',
    };
    return routeMap[serviceId] || '/services/';
  };

  const handleServiceClick = (serviceId: string) => {
    const routeMap: Record<string, string> = {
      'website-development': 'website-development',
      'android-app-development': 'android-app-development',
      'software-development': 'software-development',
      'website-maintenance': 'website-maintenance',
      'social-media-ads': 'social-media-ads',
      'seo': 'seo',
      'social-media-management': 'social-media-management',
      'retail-pos-software': 'retail-pos',
      'crm-services': 'crm-services',
    };
    const route = routeMap[serviceId];
    if (route) {
      onNavigate(route);
    } else {
      onNavigate('services');
    }
  };

  const whatsappHref = `https://wa.me/${COMPANY_DETAILS.whatsapp || COMPANY_DETAILS.phones[0].raw.replace('+', '')}?text=Hello%20Skenetic%20Digital%2C%20I%20would%20like%20to%20enquire%20about%20your%20services`;

  return (
    <div className="relative overflow-hidden bg-white text-slate-900">
      {/* =========================================================================
          1. HERO SECTION (Clean, Corporate, Vetri IT Inspired)
      ========================================================================= */}
      <section className="relative min-h-[85vh] flex items-center pt-28 pb-16 lg:pt-36 lg:pb-24 bg-gradient-to-b from-slate-50/80 via-white to-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.12]">
                Custom Software, Web &amp; Mobile Apps Built for{' '}
                <span className="text-blue-600">Business Growth</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                Skenetic Digital engineers enterprise-grade software, high-converting websites, scalable mobile applications, and growth-focused digital marketing tailored to your commercial goals.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
                <a
                  href="/services/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all duration-200 cursor-pointer active:scale-95"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight size={17} />
                </a>
                <a
                  href="/contact-us/"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenConsultation();
                  }}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 transition-all duration-200 cursor-pointer active:scale-95 shadow-xs"
                >
                  <span>Request a Quote</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-emerald-700 bg-emerald-50 hover:bg-[#25D366] hover:text-white border border-emerald-200 transition-all duration-200"
                >
                  <WhatsAppIcon size={18} />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              {/* Quick Trust Points */}
              <div className="mt-10 pt-6 border-t border-slate-200/80 w-full flex flex-wrap items-center gap-5 sm:gap-8 text-xs font-medium text-slate-600">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-blue-600" />
                  Custom Architecture
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-blue-600" />
                  Transparent Pricing
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-blue-600" />
                  Continuous Maintenance Support
                </span>
              </div>
            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-xl shadow-slate-200/50 group">
                <img
                  src="/images/corporate-hero.jpg"
                  alt="Skenetic Digital Enterprise IT Engineering"
                  className="w-full h-auto aspect-[16/10] sm:aspect-[16/11] lg:h-[400px] object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-5 sm:p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-300 mb-1">
                    IT &amp; Digital Solutions
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-white leading-snug">
                    Delivering scalable technology products across Tamil Nadu &amp; India
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          2. ABOUT SKENETIC DIGITAL
      ========================================================================= */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Visual Column */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-lg">
                <img
                  src="/images/skenetic-team-office.jpg"
                  alt="Skenetic Digital Team at Work"
                  className="w-full h-auto object-contain sm:object-cover aspect-[16/10] sm:aspect-[16/11]"
                />
                <div className="p-6 bg-white border-t border-slate-200">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-1">
                    Our Mission
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                    &ldquo;{COMPANY_DETAILS.mission}&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start text-left">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">
                About Skenetic Digital
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
                Your Trusted Digital Partner for Modern Technology
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Skenetic Digital is a full-service software development and digital marketing company based in Srivilliputtur, Tamil Nadu. We specialize in building custom business software, intuitive mobile apps, fast-loading responsive websites, and data-backed digital campaigns that elevate your brand and drive verifiable ROI.
              </p>
              <p className="mt-3 text-xs sm:text-sm text-slate-500 leading-relaxed">
                Whether you need a bespoke ERP, a retail POS system, a high-converting website, or active social media management, our dedicated team brings modern software engineering practices to your doorstep.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full">
                {[
                  { icon: <Cpu size={18} />, title: 'Modern Engineering', desc: 'React, Next.js, Android, Node.js & Cloud.' },
                  { icon: <TrendingUp size={18} />, title: 'Business-Focused', desc: 'Built to boost revenue and operational speed.' },
                  { icon: <Shield size={18} />, title: 'Experienced Team', desc: 'Hands-on developers and campaign strategists.' },
                  { icon: <Award size={18} />, title: 'Quality & Consistency', desc: 'Predictable milestones and dependable delivery.' },
                ].map((item, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-semibold text-slate-900">{item.title}</h3>
                      <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href="/about-us-3/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about-us-3');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20 cursor-pointer"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          3. OUR SERVICES (IT Services & Digital Marketing with Real Images)
      ========================================================================= */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-blue-600 font-semibold text-xs uppercase tracking-widest">
              What We Do
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-slate-900 mt-2">
              Our Core IT &amp; Digital Marketing Services
            </h2>
            <p className="mt-3 text-slate-600 text-xs sm:text-sm leading-relaxed">
              Explore our comprehensive range of technology solutions designed to empower your business operations and market visibility.
            </p>
          </div>

          {/* Subheading: IT Services */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code2 size={18} className="text-blue-600" />
              <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900">
                IT &amp; Software Engineering
              </h3>
            </div>
            <a
              href="/services/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
            >
              <span>View All</span>
              <ChevronRight size={14} />
            </a>
          </div>

          {/* IT Services Cards with Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {itServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden hover:border-blue-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group shadow-xs"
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
                  <div className="p-5">
                    <h4 className="font-display font-bold text-base text-slate-900 group-hover:text-blue-600 transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-[11px] font-semibold text-blue-600 mt-0.5">
                      {service.subtitle}
                    </p>
                    <p className="mt-2.5 text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <a
                    href={getServicePath(service.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleServiceClick(service.id);
                    }}
                    className="w-full inline-flex items-center justify-between text-xs font-semibold text-blue-600 hover:text-blue-700 py-2 border-t border-slate-100 transition-colors cursor-pointer"
                  >
                    <span>Explore Service</span>
                    <ChevronRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Subheading: Digital Marketing */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp size={18} className="text-blue-600" />
              <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900">
                Digital Marketing &amp; Brand Growth
              </h3>
            </div>
          </div>

          {/* Digital Marketing Cards with Images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {marketingServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden hover:border-blue-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group shadow-xs"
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
                  <div className="p-5">
                    <h4 className="font-display font-bold text-base text-slate-900 group-hover:text-blue-600 transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-[11px] font-semibold text-blue-600 mt-0.5">
                      {service.subtitle}
                    </p>
                    <p className="mt-2.5 text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <a
                    href={getServicePath(service.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleServiceClick(service.id);
                    }}
                    className="w-full inline-flex items-center justify-between text-xs font-semibold text-blue-600 hover:text-blue-700 py-2 border-t border-slate-100 transition-colors cursor-pointer"
                  >
                    <span>View Packages</span>
                    <ChevronRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          4. OUR PRODUCTS (CRM Software, Retail POS, Billing Software)
      ========================================================================= */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-blue-600 font-semibold text-xs uppercase tracking-widest">
              Business Software
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-slate-900 mt-2">
              Our Flagship Software Products
            </h2>
            <p className="mt-3 text-slate-600 text-xs sm:text-sm leading-relaxed">
              Pre-built, customizable business software solutions engineered for rapid deployment and immediate productivity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-slate-50/70 rounded-2xl border border-slate-200 overflow-hidden hover:bg-white hover:border-blue-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group shadow-xs"
              >
                <div>
                  {product.image && (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
                      <Receipt size={14} />
                      <span>Software Product</span>
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 group-hover:text-blue-600 transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-xs font-semibold text-blue-600 mt-1">
                      {product.subtitle}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {product.shortDescription}
                    </p>

                    <div className="mt-5 space-y-2 pt-4 border-t border-slate-200/80">
                      {product.deliverables.slice(0, 3).map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-600">
                          <CheckCircle2 size={14} className="text-blue-600 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-7 pt-0 flex items-center gap-3">
                  <a
                    href={getServicePath(product.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleServiceClick(product.id);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm cursor-pointer"
                  >
                    <span>View Features &amp; Pricing</span>
                    <ArrowRight size={15} />
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center p-3 rounded-xl bg-emerald-50 hover:bg-[#25D366] text-emerald-700 hover:text-white border border-emerald-200 transition-all"
                    aria-label="Enquire on WhatsApp"
                  >
                    <WhatsAppIcon size={18} />
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          5. WHY CHOOSE US
      ========================================================================= */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-blue-600 font-semibold text-xs uppercase tracking-widest">
              Why Partner With Us
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-slate-900 mt-2">
              Engineered for Reliability, Built for Business Growth
            </h2>
            <p className="mt-3 text-slate-600 text-xs sm:text-sm">
              We combine technical craftsmanship with genuine business acumen, prioritizing long-term client success over transactional deliveries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all duration-300 flex flex-col justify-between group shadow-xs"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
                    <CheckCircle2 size={20} />
                  </div>
                  <h3 className="font-display font-semibold text-base sm:text-lg text-slate-900 mt-4 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. CONTACT / CTA SECTION (Vetri IT Corporate Navy Style)
      ========================================================================= */}
      <section className="py-16 lg:py-20 bg-blue-900 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl mb-4">
            Have a Project in Mind? Let&apos;s Build It Together.
          </h2>
          <p className="text-blue-100 text-xs sm:text-base mb-8 max-w-2xl mx-auto leading-relaxed">
            Reach out to our engineering and marketing experts for a free technical consultation and customized project proposal.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/contact-us/"
              onClick={(e) => {
                e.preventDefault();
                onOpenConsultation();
              }}
              className="inline-flex items-center gap-2 bg-white text-blue-900 hover:bg-blue-50 px-7 py-3.5 rounded-xl font-semibold text-xs sm:text-sm transition-all shadow-md cursor-pointer active:scale-95"
            >
              <span>Request Free Consultation</span>
              <ArrowRight size={16} />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white px-6 py-3.5 rounded-xl font-semibold text-xs sm:text-sm transition-all shadow-md active:scale-95"
            >
              <WhatsAppIcon size={16} />
              <span>Direct WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. FAQ SECTION
      ========================================================================= */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-xs uppercase tracking-widest">
              FAQ
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {FAQ_ITEMS.map((faq, idx) => {
              const isExpanded = expandedFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl bg-slate-50 border border-slate-200 overflow-hidden transition-all duration-200 shadow-xs"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                    aria-expanded={isExpanded}
                  >
                    <span className="font-display font-semibold text-sm sm:text-base text-slate-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-blue-600 shrink-0 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isExpanded && (
                    <div className="px-4 sm:px-5 pb-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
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
