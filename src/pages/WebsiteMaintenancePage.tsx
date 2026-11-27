import React from 'react';
import {
  ShieldCheck,
  Zap,
  RefreshCw,
  Clock,
  Server,
  Cloud,
  Lock,
  Gauge,
  CheckCircle2,
  ArrowRight,
  Settings,
  BadgeCheck,
  Wrench,
  Globe,
  Award,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/BrandIcons';
import {
  AMC_PACKAGES,
  AMC_ADDONS,
  AMC_WHAT_WE_MAINTAIN,
  AMC_WHY_CHOOSE,
  buildWhatsAppEnquiryUrl,
} from '../data/pricingData';

interface WebsiteMaintenancePageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
  onEnquirePackage: (service: string, packageName?: string) => void;
}

export const WebsiteMaintenancePage: React.FC<WebsiteMaintenancePageProps> = ({
  onNavigate,
  onOpenConsultation,
  onEnquirePackage,
}) => {
  const importanceItems = [
    { icon: RefreshCw, title: 'Regular Updates', desc: 'Regular website updates & monitoring' },
    { icon: ShieldCheck, title: 'Website Security', desc: 'Protection from malware & security threats' },
    { icon: Zap, title: 'Fast Performance', desc: 'Improved website speed & performance' },
    { icon: Clock, title: 'Peace of Mind', desc: 'Reduced downtime & technical issues' },
  ];

  const maintenanceServices = [
    {
      icon: Settings,
      title: 'Website Core Maintenance',
      subtitle: 'Updates & health monitoring',
      features: [
        'Core, theme & plugin updates',
        'Security & compatibility checks',
        'Website health monitoring',
        'Backup & restore support',
      ],
    },
    {
      icon: Lock,
      title: 'Security & Backup',
      subtitle: 'Protection & data safety',
      features: [
        'Scheduled website backups',
        'Malware & vulnerability scans',
        'Firewall & security protection',
        'Data recovery support',
      ],
    },
    {
      icon: Gauge,
      title: 'Performance & Error Fixing',
      subtitle: 'Fast, stable & smooth performance',
      features: [
        'Speed optimization & tuning',
        'Error fixing & issue resolution',
        'Database cleanup & optimization',
        'Improved website load time',
      ],
    },
    {
      icon: Cloud,
      title: 'Cloud-Based Monitoring',
      subtitle: 'Uptime & smart monitoring',
      features: [
        'Cloud-based monitoring',
        '24/7 uptime tracking',
        'Cache optimization support',
        'Stable website performance',
      ],
    },
  ];

  const scrollToPlans = () => {
    document.getElementById('amc-plans')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-28 lg:pt-32">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-orange-50 via-amber-50 to-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-72 h-72 bg-orange-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <ShieldCheck className="w-4 h-4" /> Website Maintenance &amp; AMC
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4 leading-tight">
              Annual Website <span className="text-orange-600">Maintenance Contract</span>
            </h1>
            <p className="text-xl font-semibold text-orange-700 mb-4">
              Hassle-Free Website Maintenance at Affordable Prices
            </p>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Our Annual Maintenance Contract (AMC) keeps your website secure, updated, and running smoothly all year. No tension, no downtime — we handle everything for you.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={scrollToPlans}
                className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-orange-600/25 cursor-pointer"
              >
                Choose Your AMC Plan <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href={buildWhatsAppEnquiryUrl('Website Maintenance (AMC)')}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-6 py-3.5 rounded-xl font-semibold transition-all shadow-md"
              >
                <WhatsAppIcon size={18} />
                <span>WhatsApp Support</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* AMC Pricing Plans */}
      <section id="amc-plans" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">
              Annual Maintenance Plans
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3 mb-4">
              Choose Your AMC Plan
            </h2>
            <p className="text-slate-600 text-base">
              Year-round protection, updates, backups, and support with zero hidden charges.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {AMC_PACKAGES.map((plan) => {
              const packageLabel = `${plan.name} (${plan.price} ${plan.period})`;
              const whatsappHref = buildWhatsAppEnquiryUrl('Website Maintenance (AMC)', packageLabel);

              return (
                <div
                  key={plan.id}
                  className={`relative rounded-3xl border p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                    plan.isPremium
                      ? 'bg-gradient-to-b from-slate-900 to-slate-800 border-slate-800 text-white shadow-2xl'
                      : plan.highlighted
                      ? 'bg-white border-orange-500 shadow-xl shadow-orange-100 ring-1 ring-orange-500/20'
                      : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  {plan.badge && (
                    <div
                      className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide inline-flex items-center gap-1.5 shadow-md ${
                        plan.isPremium
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-orange-600 text-white'
                      }`}
                    >
                      <BadgeCheck size={12} />
                      <span>{plan.badge}</span>
                    </div>
                  )}

                  <div>
                    <h3
                      className={`text-2xl font-bold ${
                        plan.isPremium ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span
                        className={`text-4xl font-extrabold tracking-tight ${
                          plan.isPremium ? 'text-white' : 'text-orange-600'
                        }`}
                      >
                        {plan.price}
                      </span>
                      <span
                        className={`text-sm font-semibold uppercase ${
                          plan.isPremium ? 'text-amber-300' : 'text-slate-500'
                        }`}
                      >
                        {plan.period}
                      </span>
                    </div>
                    <p
                      className={`mt-3 text-sm leading-relaxed pb-5 border-b ${
                        plan.isPremium
                          ? 'text-slate-300 border-white/15'
                          : 'text-slate-600 border-slate-100'
                      }`}
                    >
                      <span className="font-semibold">Best for:</span> {plan.bestFor}
                    </p>

                    <ul className="space-y-3 mt-6">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={`w-5 h-5 mt-0.5 shrink-0 ${
                              plan.isPremium ? 'text-amber-400' : 'text-emerald-500'
                            }`}
                          />
                          <span className={plan.isPremium ? 'text-slate-100' : 'text-slate-700'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => onEnquirePackage('Website Maintenance (AMC)', packageLabel)}
                      className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                        plan.isPremium
                          ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-lg'
                          : plan.highlighted
                          ? 'bg-orange-600 hover:bg-orange-700 text-white shadow-lg shadow-orange-600/25'
                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      <span>Choose Your AMC Plan</span>
                      <ArrowRight size={16} />
                    </button>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all ${
                        plan.isPremium
                          ? 'bg-white/10 hover:bg-[#25D366] text-white border border-white/15'
                          : 'bg-emerald-50 hover:bg-[#25D366] text-emerald-700 hover:text-white border border-emerald-200'
                      }`}
                    >
                      <WhatsAppIcon size={15} />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Add-On Services */}
      <section className="py-20 bg-slate-50 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">
              Flexible Extras
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3 mb-3">
              Add-On Services
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Need occasional extra work or urgent fixes? Book add-on services anytime with transparent pricing.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AMC_ADDONS.map((addon, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-orange-300 hover:shadow-md transition-all"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
                    <Wrench size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{addon.name}</h3>
                  <p className="text-xl font-extrabold text-orange-600 mt-2">{addon.price}</p>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {addon.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onEnquirePackage(
                      'Website Maintenance (AMC)',
                      `Add-On: ${addon.name} (${addon.price})`
                    )
                  }
                  className="mt-5 w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-orange-50 hover:bg-orange-600 text-orange-700 hover:text-white border border-orange-200 transition-colors cursor-pointer"
                >
                  Request Add-On
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Maintain & Why Choose Our AMC */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* What We Maintain */}
            <div className="lg:col-span-5 bg-orange-50 rounded-3xl border border-orange-100 p-8 sm:p-10">
              <div className="inline-flex items-center gap-2 text-orange-700 text-xs font-bold uppercase tracking-wider mb-3">
                <Globe size={15} />
                <span>Supported Platforms</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                What We Maintain
              </h2>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                Whether your website is built on WordPress, custom code, or an e-commerce platform, our maintenance team keeps it healthy and secure.
              </p>
              <ul className="space-y-3">
                {AMC_WHAT_WE_MAINTAIN.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-orange-200/70 text-slate-800 font-medium text-sm shadow-xs"
                  >
                    <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Why Choose Our AMC */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
                <Award size={15} />
                <span>Trusted Website Care</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                Why Choose Our AMC?
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mb-8">
                Reliable maintenance backed by Skenetic Digital&apos;s engineering team so your website never loses customers to downtime or security glitches.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {AMC_WHY_CHOOSE.map((reason, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-orange-300 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0" />
                      <h3 className="font-bold text-slate-900 text-base">{reason.title}</h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{reason.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Important */}
      <section className="py-16 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Why Website Maintenance is Important
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {importanceItems.map((item, i) => (
              <div key={i} className="text-center p-6 bg-white border border-slate-200 rounded-2xl">
                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-orange-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Services Detail */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">
              Comprehensive Coverage
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">
              What&apos;s Covered Under Our Maintenance Services
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {maintenanceServices.map((s, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-orange-200 transition-all group"
              >
                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-600 transition-colors">
                  <s.icon className="w-7 h-7 text-orange-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">{s.title}</h3>
                <p className="text-sm text-orange-600 font-medium mb-4">{s.subtitle}</p>
                <ul className="space-y-2">
                  {s.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Server className="w-10 h-10 text-orange-200 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Keep Your Website Running Smoothly All Year
          </h2>
          <p className="text-orange-100 text-lg mb-8">
            Focus on your business growth while we handle security, backups, updates, and performance.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onEnquirePackage('Website Maintenance (AMC)', 'Standard AMC (₹11,999 / Year)')}
              className="inline-flex items-center gap-2 bg-white text-orange-600 hover:bg-orange-50 px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg cursor-pointer"
            >
              Choose Your AMC Plan <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="/contact-us/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact-us');
              }}
              className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white text-white px-7 py-3.5 rounded-xl font-semibold transition-all cursor-pointer"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
