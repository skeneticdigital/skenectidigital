import React from 'react';
import { Search, TrendingUp, Globe, MapPin, ShoppingCart, FileText, Link, Settings, Target, BarChart3, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

interface SeoPageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
}

export const SeoPage: React.FC<SeoPageProps> = ({ onNavigate, onOpenConsultation }) => {
  const highlights = [
    { icon: TrendingUp, title: 'Website Traffic', desc: 'Increase organic visitors' },
    { icon: FileText, title: 'Relevant Content', desc: 'Quality content strategy' },
    { icon: Settings, title: 'User Friendly Website', desc: 'Optimized user experience' },
    { icon: Target, title: 'Generate Leads', desc: 'Convert visitors to customers' },
  ];

  const services = [
    { icon: Search, title: 'Keyword Research', desc: 'Keyword research is the process of finding the words and phrases people use when searching for information online. It helps us understand what users are looking for and improves content to rank higher in search engines. Effective keyword research is important for attracting targeted traffic and increasing online visibility.' },
    { icon: Link, title: 'Off Page Optimization', desc: 'Off-page optimization involves actions taken outside a website to improve its search engine rankings. It includes building backlinks, managing online reputation, and using social media to drive traffic. These efforts increase a website\'s authority, trust, and visibility online.' },
    { icon: BarChart3, title: 'Competitor Analysis', desc: 'Competitor analysis means looking at your business rivals. You want to understand their strengths, weaknesses, strategies, and market position. This analysis helps you spot ways to set your brand apart and improve your products or services. Businesses can then make smart decisions and stay ahead in the industry.' },
    { icon: FileText, title: 'Content Development', desc: 'Content development is the process of planning, creating, and refining useful content to engage a specific audience. It includes blogs, articles, web pages, and multimedia designed for user needs. Well-developed content boosts SEO performance and builds brand credibility.' },
    { icon: Settings, title: 'On Page Optimization', desc: 'On-page optimization means improving elements within a website to increase its visibility in search engines. This includes title tags, meta descriptions, and URL structures. These steps help search engines index your site better and improve the overall user experience. They also assist search engines in understanding your website effectively.' },
    { icon: Globe, title: 'Technical Optimization', desc: 'Technical optimization focuses on improving the backend structure of a website. This aims to boost performance and search visibility. It includes site speed, mobile responsiveness, secure access, and structured data.' },
  ];

  const process = [
    { step: '01', title: "Get Client's Business Goals", desc: 'We understand your business goals to create a targeted and effective SEO plan.' },
    { step: '02', title: 'Search Ranking', desc: "Our methods aim to boost your website's ranking on major search engines." },
    { step: '03', title: 'Drive Relevant Traffic', desc: 'Our method attracts visitors who are truly interested in your services.' },
    { step: '04', title: 'Implementing Strategies', desc: 'We use effective SEO techniques designed to fit your goals and market needs.' },
  ];

  const seoTypes = [
    { icon: MapPin, title: 'LOCAL SEO', desc: 'Local SEO helps your business show up in local search results and maps. It targets nearby customers looking for services in your area. This improves foot traffic and visibility in your local community.' },
    { icon: Globe, title: 'NATIONAL SEO', desc: 'National SEO focuses on reaching customers all over the country. It builds brand awareness and helps your site rank for broader keywords. It is ideal for businesses looking to establish a large online presence.' },
    { icon: TrendingUp, title: 'GLOBAL SEO', desc: 'Global SEO targets audiences from different countries and regions. It involves multilingual content and international search strategies. This approach is perfect for brands that want to broaden their reach across the globe.' },
    { icon: ShoppingCart, title: 'E-COMMERCE SEO', desc: 'E-commerce SEO improves product pages to attract online shoppers. It increases visibility in search engines, which leads to higher sales and more traffic. This boosts conversions and supports long-term business growth.' },
  ];

  const bottomHighlights = ['GOOGLE SEARCH QUALITY GUIDELINES', '100% Professionals', 'GOAL ORIENTED', 'HIGH ROI'];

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
              Powerful <span className="text-green-600">SEO Strategies</span> That Drive Results
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Drive more organic visitors and turn searches into sales with our powerful SEO strategies. From keyword research to link building and content optimization, we help your business rank higher and stay visible on Google.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={onOpenConsultation} className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-green-600/25">
                Get Started <ArrowRight className="w-5 h-5" />
              </button>
              <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 border-2 border-slate-300 hover:border-green-600 text-slate-700 hover:text-green-600 px-8 py-3.5 rounded-xl font-semibold transition-all">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How SEO is Important */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">How SEO is Important</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((item, i) => (
              <div key={i} className="text-center p-6 bg-green-50 rounded-2xl">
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
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">SEO Services</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-green-200 transition-all group">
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
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Our Process</span>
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
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">SEO Types</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">Types of SEO We Offer</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {seoTypes.map((type, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-green-200 transition-all text-center group">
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
          <Sparkles className="w-10 h-10 text-green-200 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Let Our Specialized SEO Professionals Handle Your Website</h2>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {bottomHighlights.map((item, i) => (
              <span key={i} className="inline-flex items-center gap-2 bg-white/15 text-white px-5 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4" /> {item}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={onOpenConsultation} className="inline-flex items-center gap-2 bg-white text-green-600 hover:bg-green-50 px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg">
              Get Free Consultation <ArrowRight className="w-5 h-5" />
            </button>
            <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-white text-white px-8 py-3.5 rounded-xl font-semibold transition-all">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
