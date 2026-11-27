import React from 'react';
import {
  Search,
  TrendingUp,
  Globe,
  MapPin,
  ShoppingCart,
  FileText,
  Link,
  Settings,
  Target,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  BadgeCheck,
  Info,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/BrandIcons';
import { SEO_PACKAGES, buildWhatsAppEnquiryUrl } from '../data/pricingData';

interface SeoPageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
  onEnquirePackage: (service: string, packageName?: string) => void;
}

export const SeoPage: React.FC<SeoPageProps> = ({
  onNavigate,
  onOpenConsultation,
  onEnquirePackage,
}) => {
  const highlights = [
    { icon: TrendingUp, title: 'Website Traffic', desc: 'Increase organic visitors' },
    { icon: FileText, title: 'Relevant Content', desc: 'Quality content strategy' },
    { icon: Settings, title: 'User Friendly Website', desc: 'Optimized user experience' },
    { icon: Target, title: 'Generate Leads', desc: 'Convert visitors to customers' },
  ];

  const services = [
    {
      icon: Search,
      title: 'Keyword Research',
      desc: 'Keyword research is the process of finding the words and phrases people use when searching for information online. It helps us understand what users are looking for and improves content to perform stronger in search engines. Effective keyword research is important for attracting targeted traffic and increasing online visibility.',
    },
    {
      icon: Link,
      title: 'Off Page Optimization',
      desc: "Off-page optimization involves actions taken outside a website to strengthen its search presence. It includes building quality backlinks, managing online reputation, and using social signals to drive referral traffic. These efforts increase a website's authority, trust, and visibility online.",
    },
    {
      icon: BarChart3,
      title: 'Competitor Analysis',
      desc: 'Competitor analysis means looking at your business rivals. You want to understand their strengths, weaknesses, strategies, and market position. This analysis helps you spot ways to set your brand apart and improve your products or services. Businesses can then make smart decisions and stay ahead in the industry.',
    },
    {
      icon: FileText,
      title: 'Content Development',
      desc: 'Content development is the process of planning, creating, and refining useful content to engage a specific audience. It includes blogs, articles, web pages, and multimedia designed for user needs. Well-developed content boosts SEO performance and builds brand credibility.',
    },
    {
      icon: Settings,
      title: 'On Page Optimization',
      desc: 'On-page optimization means improving elements within a website to increase its visibility in search engines. This includes title tags, meta descriptions, and URL structures. These steps help search engines index your site better and improve the overall user experience. They also assist search engines in understanding your website effectively.',
    },
    {
      icon: Globe,
      title: 'Technical Optimization',
      desc: 'Technical optimization focuses on improving the backend structure of a website. This aims to boost performance and search visibility. It includes site speed, mobile responsiveness, secure access, and structured data.',
    },
  ];

  const process = [
    {
      step: '01',
      title: "Get Client's Business Goals",
      desc: 'We understand your business goals to create a targeted and effective SEO plan.',
    },
    {
      step: '02',
      title: 'Search Visibility',
      desc: "Our ethical, white-hat methods aim to steadily improve your website's organic visibility on major search engines.",
    },
    {
      step: '03',
      title: 'Drive Relevant Traffic',
      desc: 'Our method attracts visitors who are truly interested in your services.',
    },
    {
      step: '04',
      title: 'Implementing Strategies',
      desc: 'We use effective SEO techniques designed to fit your goals and market needs.',
    },
  ];

  const seoTypes = [
    {
      icon: MapPin,
      title: 'LOCAL SEO',
      desc: 'Local SEO helps your business show up in local search results and maps. It targets nearby customers looking for services in your area. This improves foot traffic and visibility in your local community.',
    },
    {
      icon: Globe,
      title: 'NATIONAL SEO',
      desc: 'National SEO focuses on reaching customers all over the country. It builds brand awareness and helps your site compete for broader keywords. It is ideal for businesses looking to establish a large online presence.',
    },
    {
      icon: TrendingUp,
      title: 'GLOBAL SEO',
      desc: 'Global SEO targets audiences from different countries and regions. It involves multilingual content and international search strategies. This approach is perfect for brands that want to broaden their reach across the globe.',
    },
    {
      icon: ShoppingCart,
      title: 'E-COMMERCE SEO',
      desc: 'E-commerce SEO improves product pages to attract online shoppers. It increases visibility in search engines, which leads to higher sales and more traffic. This boosts conversions and supports long-term business growth.',
    },
  ];

  const bottomHighlights = [
    'GOOGLE SEARCH QUALITY GUIDELINES',
    '100% WHITE-HAT SEO',
    'GOAL ORIENTED',
    'DATA-DRIVEN REPORTING',
  ];

  const scrollToPackages = () => {
    document.getElementById('seo-packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-28 lg:pt-32">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-emerald-50 to-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-72 h-72 bg-green-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-56 h-56 bg-emerald-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Search className="w-4 h-4" /> Search Engine Optimization
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Powerful <span className="text-green-600">SEO Strategies</span> That Drive Organic Growth
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Drive more organic visitors and turn high-intent searches into enquiries with ethical, research-driven SEO. From technical audits and on-page optimization to local SEO and content strategy, we build lasting search visibility.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={scrollToPackages}
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-green-600/25 cursor-pointer"
              >
                View SEO Packages <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href="/contact-us/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact-us');
                }}
                className="inline-flex items-center gap-2 border-2 border-slate-300 hover:border-green-600 text-slate-700 hover:text-green-600 px-8 py-3.5 rounded-xl font-semibold transition-all cursor-pointer"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Pricing Packages */}
      <section id="seo-packages" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">
              SEO Pricing Packages
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3 mb-4">
              Transparent SEO Plans for Sustainable Search Growth
            </h2>
            <p className="text-slate-600 text-base">
              Pick the right level of technical optimization, keyword targeting, and ongoing reporting for your website.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {SEO_PACKAGES.map((pkg) => {
              const packageLabel = `${pkg.name} (${pkg.price})`;
              const whatsappHref = buildWhatsAppEnquiryUrl(
                'SEO (Search Engine Optimization)',
                packageLabel
              );

              return (
                <div
                  key={pkg.id}
                  className={`relative rounded-3xl border p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                    pkg.isPremium
                      ? 'bg-gradient-to-b from-slate-900 to-emerald-950 border-emerald-600 text-white shadow-2xl'
                      : pkg.highlighted
                      ? 'bg-white border-green-500 shadow-xl shadow-green-100 ring-1 ring-green-500/20'
                      : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  {pkg.badge && (
                    <div
                      className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide inline-flex items-center gap-1.5 shadow-md ${
                        pkg.isPremium
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-green-600 text-white'
                      }`}
                    >
                      <BadgeCheck size={12} />
                      <span>{pkg.badge}</span>
                    </div>
                  )}

                  <div>
                    <h3
                      className={`text-2xl font-bold ${
                        pkg.isPremium ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {pkg.name}
                    </h3>
                    <p
                      className={`text-sm mt-1.5 ${
                        pkg.isPremium ? 'text-emerald-100/80' : 'text-slate-500'
                      }`}
                    >
                      {pkg.tagline}
                    </p>
                    <div className="mt-5 pb-5 border-b border-slate-200/20 flex items-baseline gap-1.5">
                      <span
                        className={`text-4xl font-extrabold tracking-tight ${
                          pkg.isPremium ? 'text-white' : 'text-green-600'
                        }`}
                      >
                        {pkg.price}
                      </span>
                    </div>

                    <ul className="space-y-3 mt-6">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={`w-5 h-5 mt-0.5 shrink-0 ${
                              pkg.isPremium ? 'text-amber-400' : 'text-green-600'
                            }`}
                          />
                          <span className={pkg.isPremium ? 'text-slate-100' : 'text-slate-700'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        onEnquirePackage('SEO (Search Engine Optimization)', packageLabel)
                      }
                      className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                        pkg.isPremium
                          ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-lg'
                          : pkg.highlighted
                          ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/25'
                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      <span>Get Started</span>
                      <ArrowRight size={16} />
                    </button>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all ${
                        pkg.isPremium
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

          {/* Honest Ethical SEO Disclaimer */}
          <div className="mt-10 max-w-3xl mx-auto p-4 sm:p-5 rounded-2xl bg-green-50/70 border border-green-200/80 flex items-start gap-3">
            <Info size={18} className="text-green-700 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-900">Ethical SEO Transparency:</span>{' '}
              We follow Google Search Essentials and white-hat SEO best practices. Search engine rankings are influenced by industry competition, algorithm updates, and domain history, so we never make unrealistic ranking guarantees — instead, we deliver transparent technical improvements, content quality, and measurable traffic reporting.
            </p>
          </div>
        </div>
      </section>

      {/* How SEO is Important */}
      <section className="py-16 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">How SEO is Important</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((item, i) => (
              <div key={i} className="text-center p-6 bg-white border border-slate-200 rounded-2xl">
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">
              Our Services
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">SEO Services</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-green-200 transition-all group"
              >
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-600 transition-colors">
                  <service.icon className="w-7 h-7 text-green-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our SEO Process */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">
              Our Process
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">Our SEO Process</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-green-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-5 text-2xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Types */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">
              SEO Types
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">
              Types of SEO We Offer
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {seoTypes.map((type, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-green-200 transition-all text-center group"
              >
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 transition-colors">
                  <type.icon className="w-7 h-7 text-green-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{type.title}</h3>
                <p className="text-slate-600 leading-relaxed">{type.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BadgeCheck className="w-10 h-10 text-green-200 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Let Our Specialized SEO Professionals Handle Your Website
          </h2>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {bottomHighlights.map((item, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 bg-white/15 text-white px-5 py-2 rounded-full text-sm font-medium backdrop-blur-sm"
              >
                <CheckCircle2 className="w-4 h-4" /> {item}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 bg-white text-green-600 hover:bg-green-50 px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg cursor-pointer"
            >
              Get Free Consultation <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="/contact-us/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact-us');
              }}
              className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-white text-white px-8 py-3.5 rounded-xl font-semibold transition-all cursor-pointer"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
