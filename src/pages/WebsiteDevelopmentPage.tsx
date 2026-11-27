import React from 'react';
import {
  Globe,
  Code2,
  ShoppingCart,
  Search,
  Smartphone,
  Layers,
  Plug,
  Server,
  Palette,
  TrendingUp,
  DollarSign,
  Share2,
  CheckCircle2,
  ArrowRight,
  Zap,
  Eye,
  BadgeCheck,
  Crown,
  Check,
  Minus,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/BrandIcons';
import { FeatureIcon } from '../components/FeatureIcon';
import {
  WEBSITE_DEV_PACKAGES,
  WEBSITE_COMPARISON_ROWS,
  buildWhatsAppEnquiryUrl,
} from '../data/pricingData';

interface WebsiteDevelopmentPageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
  onEnquirePackage: (service: string, packageName?: string) => void;
}

export const WebsiteDevelopmentPage: React.FC<WebsiteDevelopmentPageProps> = ({
  onNavigate,
  onOpenConsultation,
  onEnquirePackage,
}) => {
  const companyHighlights = [
    { icon: Zap, title: 'Fast Loading Web Pages' },
    { icon: TrendingUp, title: 'More Website Traffic' },
    { icon: Smartphone, title: 'Responsive Mobile Website' },
    { icon: Eye, title: 'User-Friendly Web Design' },
  ];

  const services = [
    {
      icon: Code2,
      title: 'Customized Web Application',
      desc: 'We create custom web applications that focus on your specific business needs. From the initial idea to deployment, we customize every feature for performance and usability. Our solutions simplify operations, improve user experience, and increase efficiency. You will receive a scalable, secure, and future-ready application built just for you.',
    },
    {
      icon: Globe,
      title: 'Web Development/Design',
      desc: 'We build attractive and easy-to-use websites that show off your brand. Our development makes sure the sites are responsive, load quickly, and are optimized for search engines. We pay attention to every detail, from layout to functionality, to create a strong impact. Our goal is to provide smooth digital experiences that encourage engagement and growth.',
    },
    {
      icon: ShoppingCart,
      title: 'Ecommerce Development',
      desc: 'We create strong eCommerce websites that fit your business needs. Our solutions provide secure payments, simple navigation, and smooth user experiences. They are built to increase sales, handle inventory, and grow easily. Convert visitors into loyal customers with an online store packed with features.',
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Discovery & Planning',
      desc: 'Unlock new opportunities with thorough research and practical insights. Set clear goals that match your business vision. Get to know your users, market trends, and digital possibilities. Our expert planning prepares the way for meaningful results.',
    },
    {
      step: '02',
      title: 'Design & Development',
      desc: 'Our designers and engineers translate your business goals into a clean, modern, and responsive website architecture built for performance, usability, and conversions.',
    },
    {
      step: '03',
      title: 'Maintenance & Support',
      desc: 'We offer ongoing support to keep your website running well. Regular updates and maintenance help it perform at its best. You can rely on us to manage technical problems before they affect your users.',
    },
    {
      step: '04',
      title: 'Testing & Launch',
      desc: 'Experience a live demo of your website before the official launch. Test each feature to ensure smooth functionality and performance. Launch with confidence, knowing your site is fully optimized and ready.',
    },
  ];

  const keyFeatures = [
    {
      icon: Code2,
      title: 'Custom Web Development',
      desc: 'We specialize in custom web development. We create strong, scalable, and personalized solutions that fit your specific business goals. You can rely on us to provide a smooth, high-performing website that delivers a great user experience and achieves results.',
    },
    {
      icon: Plug,
      title: 'API Integration',
      desc: "We focus on smooth API integration to improve your website's capabilities. Custom APIs are designed to meet your specific business needs. Our integration provides faster performance and smoother user interactions. Improve functionality and scalability with targeted API solutions.",
    },
    {
      icon: Smartphone,
      title: 'Mobile Responsive Web Designs',
      desc: 'We focus on responsive web design that fits all screen sizes. Your website will look great and function well on mobile, tablet, and desktop. We prioritize simple layouts that improve user experience. Increase engagement with mobile-first designs that keep users connected.',
    },
    {
      icon: Layers,
      title: 'CMS',
      desc: 'We provide easy-to-use CMS solutions that make website management simple. Our systems fit your needs, allowing straightforward content updates and control. Smooth integration and customization create a seamless digital experience. Improve efficiency and gain full control of your website with ease.',
    },
    {
      icon: Server,
      title: 'Hosting & Maintenance',
      desc: 'We offer reliable hosting and regular maintenance for your website. Our secure servers ensure quick loading speeds and low downtime. Expert support is always ready to handle updates and technical issues. Keep your website safe and stable with our trusted service.',
    },
    {
      icon: Palette,
      title: 'Front-end Web Development',
      desc: 'At Skenetic Digital, we focus on front-end development that brings designs to life. Our team creates visually striking, responsive, and user-friendly interfaces. We combine creativity with functionality for smooth and intuitive user experiences. Improve your digital presence with clean and accessible web design.',
    },
  ];

  const differentiators = [
    {
      icon: Search,
      title: 'SEO Friendly Web Designs',
      desc: "We at Skenetic Digital know how important visibility is for your company. We create SEO-friendly websites that improve your website's search engine rankings. This ensures that your brand gets noticed.",
    },
    {
      icon: TrendingUp,
      title: 'Increase in Sales and Revenue',
      desc: 'We build engaging websites that boost conversions. As one of the top web design companies in Srivilliputtur, we turn visitors into higher revenue with our seamless user experiences.',
    },
    {
      icon: DollarSign,
      title: 'Saving Money on Advertising',
      desc: 'You can invest in promoting your page through SEO rather than paying for costly offline and online ads. This approach will have lasting effects because the money you spend on marketing your page is money well spent.',
    },
    {
      icon: Share2,
      title: 'Social Media Integration',
      desc: "We integrate social media to improve engagement and make it simple for visitors to connect and share. This approach ultimately expands your brand's reach and visibility.",
    },
  ];

  const benefitHighlights = [
    'Transparent Process',
    'Affordable and Cost-Effective',
    'Exceptional quality',
    'Improved user experience',
  ];

  const scrollToPackages = () => {
    document.getElementById('website-packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-28 lg:pt-32">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-50 via-sky-50 to-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-72 h-72 bg-blue-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Globe className="w-4 h-4" /> Website Development
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Professional <span className="text-blue-600">Website Development</span> Packages &amp; Services
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Using new technologies and skilled web developers, Skenetic Digital helps your company stand out online. From high-converting landing pages to full-featured business and e-commerce websites, choose a transparent package designed to grow your business.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <button
                onClick={scrollToPackages}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/25 cursor-pointer"
              >
                View Pricing Packages <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => onEnquirePackage('Website Development', 'Custom Website Requirement')}
                className="inline-flex items-center gap-2 border-2 border-slate-300 hover:border-blue-600 text-slate-700 hover:text-blue-600 px-7 py-3.5 rounded-xl font-semibold transition-all cursor-pointer"
              >
                Request Custom Quote
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {companyHighlights.map((h, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-slate-700 bg-white/80 backdrop-blur-sm rounded-xl px-4 py-3 border border-slate-100"
                >
                  <h.icon className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-sm font-medium">{h.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section id="website-packages" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Website Development Packages
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3 mb-4">
              Transparent, All-Inclusive Website Pricing
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Every package includes mobile-responsive design, WhatsApp integration, business email setup, and free logo creation. Domain, Server &amp; Hosting renewal is ₹3,000/year.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {WEBSITE_DEV_PACKAGES.map((pkg) => {
              const packageLabel = `${pkg.name} (${pkg.price})`;
              const whatsappHref = buildWhatsAppEnquiryUrl('Website Development', packageLabel);

              return (
                <div
                  key={pkg.id}
                  className={`relative rounded-3xl border p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                    pkg.isPremium
                      ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-blue-950 border-blue-500 text-white shadow-2xl shadow-blue-900/20 ring-2 ring-blue-500/40'
                      : pkg.highlighted
                      ? 'bg-white border-blue-500 shadow-xl shadow-blue-100 ring-1 ring-blue-500/20'
                      : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  {pkg.badge && (
                    <div
                      className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide inline-flex items-center gap-1.5 shadow-md ${
                        pkg.isPremium
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-blue-600 text-white'
                      }`}
                    >
                      {pkg.isPremium ? <Crown size={13} /> : <BadgeCheck size={12} />}
                      <span>{pkg.badge}</span>
                    </div>
                  )}

                  <div>
                    {/* Header */}
                    <div className="mb-6">
                      <h3
                        className={`text-2xl font-bold ${
                          pkg.isPremium ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {pkg.name}
                      </h3>
                      <p
                        className={`text-sm mt-1.5 ${
                          pkg.isPremium ? 'text-blue-100/80' : 'text-slate-500'
                        }`}
                      >
                        {pkg.tagline}
                      </p>
                      <div className="mt-5 flex items-baseline gap-2">
                        <span
                          className={`text-4xl font-extrabold tracking-tight ${
                            pkg.isPremium ? 'text-white' : 'text-blue-600'
                          }`}
                        >
                          {pkg.price}
                        </span>
                        <span
                          className={`text-xs font-medium ${
                            pkg.isPremium ? 'text-blue-200' : 'text-slate-500'
                          }`}
                        >
                          one-time build
                        </span>
                      </div>
                      <p
                        className={`mt-2 text-xs font-medium px-3 py-1.5 rounded-lg inline-block ${
                          pkg.isPremium
                            ? 'bg-white/10 text-amber-300 border border-white/15'
                            : 'bg-blue-50 text-blue-700 border border-blue-100'
                        }`}
                      >
                        {pkg.renewalNote}
                      </p>
                    </div>

                    {/* Core Includes */}
                    <div
                      className={`pt-5 border-t ${
                        pkg.isPremium ? 'border-white/15' : 'border-slate-100'
                      }`}
                    >
                      <p
                        className={`text-xs font-bold uppercase tracking-wider mb-3 ${
                          pkg.isPremium ? 'text-amber-300' : 'text-slate-400'
                        }`}
                      >
                        Includes
                      </p>
                      <ul className="space-y-2.5">
                        {pkg.includes.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm">
                            <CheckCircle2
                              className={`w-4 h-4 mt-0.5 shrink-0 ${
                                pkg.isPremium ? 'text-amber-400' : 'text-blue-600'
                              }`}
                            />
                            <span className={pkg.isPremium ? 'text-slate-100' : 'text-slate-700'}>
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Additional Features */}
                    <div
                      className={`mt-6 pt-5 border-t ${
                        pkg.isPremium ? 'border-white/15' : 'border-slate-100'
                      }`}
                    >
                      <p
                        className={`text-xs font-bold uppercase tracking-wider mb-3 ${
                          pkg.isPremium ? 'text-blue-300' : 'text-emerald-600'
                        }`}
                      >
                        Additional Features
                      </p>
                      <ul className="space-y-2">
                        {pkg.additionalFeatures.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm">
                            <FeatureIcon
                              text={feat}
                              className={`w-4 h-4 mt-0.5 shrink-0 ${
                                pkg.isPremium ? 'text-blue-300' : 'text-emerald-500'
                              }`}
                            />
                            <span className={pkg.isPremium ? 'text-slate-200' : 'text-slate-600'}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="mt-8 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => onEnquirePackage('Website Development', packageLabel)}
                      className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                        pkg.isPremium
                          ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-lg shadow-amber-400/20'
                          : pkg.highlighted
                          ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25'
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

          {/* Feature Comparison Table */}
          <div className="mt-20">
            <div className="text-center mb-10">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                Side-by-Side Comparison
              </span>
              <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mt-2">
                Compare Website Packages
              </h3>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Feature
                    </th>
                    <th className="py-4 px-5 text-sm font-bold text-slate-900">
                      Landing Page
                      <span className="block text-blue-600 font-extrabold text-base">₹10,000</span>
                    </th>
                    <th className="py-4 px-5 text-sm font-bold text-slate-900 bg-blue-50/50">
                      Business Website
                      <span className="block text-blue-600 font-extrabold text-base">₹20,000</span>
                    </th>
                    <th className="py-4 px-5 text-sm font-bold text-white bg-slate-900">
                      E-Commerce (Premium)
                      <span className="block text-amber-400 font-extrabold text-base">₹25,000</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {WEBSITE_COMPARISON_ROWS.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-5 font-medium text-slate-800">{row.feature}</td>
                      <td className="py-3.5 px-5 text-slate-600">
                        {row.landing === 'Included' ? (
                          <span className="inline-flex items-center gap-1.5 text-emerald-600 font-medium">
                            <Check size={16} /> Included
                          </span>
                        ) : row.landing === '—' ? (
                          <Minus size={16} className="text-slate-300" />
                        ) : (
                          row.landing
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-slate-700 bg-blue-50/30 font-medium">
                        {row.business === 'Included' ? (
                          <span className="inline-flex items-center gap-1.5 text-emerald-600 font-medium">
                            <Check size={16} /> Included
                          </span>
                        ) : row.business === '—' ? (
                          <Minus size={16} className="text-slate-300" />
                        ) : (
                          row.business
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-slate-900 bg-amber-50/30 font-semibold">
                        {row.ecommerce === 'Included' ? (
                          <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                            <Check size={16} /> Included
                          </span>
                        ) : (
                          row.ecommerce
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Our Services
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">What We Offer</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-blue-200 transition-all group"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                  <s.icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Our Process
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">
              Maximize your visibility, and save time, effort, and money
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-5 text-2xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Solutions
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">
              Key Features of Our Web Development Services
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {keyFeatures.map((f, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-blue-200 transition-all group"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                  <f.icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
                <p className="text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Key Differentiator
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">
              Why Choose Skenetic Digital As Your Web Developer?
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {differentiators.map((d, i) => (
              <div
                key={i}
                className="bg-blue-50 rounded-2xl p-8 hover:shadow-lg transition-all text-center"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <d.icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{d.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits CTA */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Need Ongoing Website Care After Launch?
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Pair your new website with our affordable Annual Maintenance Contract (AMC) starting at ₹5,999/year, or talk to our web developers today.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {benefitHighlights.map((h, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 bg-white/15 text-white px-5 py-2 rounded-full text-sm font-medium backdrop-blur-sm"
              >
                <CheckCircle2 className="w-4 h-4" /> {h}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/contact-us/"
              onClick={(e) => {
                e.preventDefault();
                onOpenConsultation();
              }}
              className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg cursor-pointer"
            >
              Get Free Consultation <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="/website-maintenance/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('website-maintenance');
              }}
              className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white text-white px-7 py-3.5 rounded-xl font-semibold transition-all cursor-pointer"
            >
              Explore AMC Plans
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
