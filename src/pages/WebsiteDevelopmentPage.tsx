import React from 'react';
import { Globe, Code2, ShoppingCart, Search, Smartphone, Settings, Layers, Plug, Monitor, Server, Palette, TrendingUp, DollarSign, Share2, CheckCircle2, ArrowRight, Zap, Eye } from 'lucide-react';

interface WebsiteDevelopmentPageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
}

export const WebsiteDevelopmentPage: React.FC<WebsiteDevelopmentPageProps> = ({ onNavigate, onOpenConsultation }) => {
  const plans = [
    { name: 'Basic Plan', desc: 'Create a simple, modern one-page website to showcase your business details in a clean layout.', color: 'blue' },
    { name: 'Smart Plan', desc: 'High-converting landing page designed to promote offers, capture leads, and boost results.', color: 'indigo', popular: true },
    { name: 'Pro Plan', desc: 'Fully functional online store with product pages, cart, and secure checkout for easy selling.', color: 'violet' },
  ];

  const companyHighlights = [
    { icon: Zap, title: 'Fast Loading Web Pages' },
    { icon: TrendingUp, title: 'More Website Traffic' },
    { icon: Smartphone, title: 'Responsive Mobile Website' },
    { icon: Eye, title: 'User-Friendly Web Design' },
  ];

  const services = [
    { icon: Code2, title: 'Customized Web Application', desc: 'We create custom web applications that focus on your specific business needs. From the initial idea to deployment, we customize every feature for performance and usability. Our solutions simplify operations, improve user experience, and increase efficiency. You will receive a scalable, secure, and future-ready application built just for you.' },
    { icon: Globe, title: 'Web Development/Design', desc: 'We build attractive and easy-to-use websites that show off your brand. Our development makes sure the sites are responsive, load quickly, and are optimized for search engines. We pay attention to every detail, from layout to functionality, to create a strong impact. Our goal is to provide smooth digital experiences that encourage engagement and growth.' },
    { icon: ShoppingCart, title: 'Ecommerce Development', desc: 'We create strong eCommerce websites that fit your business needs. Our solutions provide secure payments, simple navigation, and smooth user experiences. They are built to increase sales, handle inventory, and grow easily. Convert visitors into loyal customers with an online store packed with features.' },
  ];

  const processSteps = [
    { step: '01', title: 'Discovery & Planning', desc: 'Unlock new opportunities with thorough research and practical insights. Set clear goals that match your business vision. Get to know your users, market trends, and digital possibilities. Our expert planning prepares the way for meaningful results.' },
    { step: '02', title: 'Design & Development', desc: 'Unlock new opportunities with thorough research and practical insights. Set clear goals that match your business vision. Get to know your users, market trends, and digital possibilities. Our expert planning prepares the way for meaningful results.' },
    { step: '03', title: 'Maintenance & Support', desc: 'We offer ongoing support to keep your website running well. Regular updates and maintenance help it perform at its best. You can rely on us to manage technical problems before they affect your users.' },
    { step: '04', title: 'Testing & Launch', desc: 'Experience a live demo of your website before the official launch. Test each feature to ensure smooth functionality and performance. Launch with confidence, knowing your site is fully optimized and ready.' },
  ];

  const keyFeatures = [
    { icon: Code2, title: 'Custom Web Development', desc: 'We specialize in custom web development. We create strong, scalable, and personalized solutions that fit your specific business goals. You can rely on us to provide a smooth, high-performing website that delivers a great user experience and achieves results.' },
    { icon: Plug, title: 'API Integration', desc: "We focus on smooth API integration to improve your website's capabilities. Custom APIs are designed to meet your specific business needs. Our integration provides faster performance and smoother user interactions. Improve functionality and scalability with targeted API solutions." },
    { icon: Smartphone, title: 'Mobile Responsive Web Designs', desc: 'We focus on responsive web design that fits all screen sizes. Your website will look great and function well on mobile, tablet, and desktop. We prioritize simple layouts that improve user experience. Increase engagement with mobile-first designs that keep users connected.' },
    { icon: Layers, title: 'CMS', desc: 'We provide easy-to-use CMS solutions that make website management simple. Our systems fit your needs, allowing straightforward content updates and control. Smooth integration and customization create a seamless digital experience. Improve efficiency and gain full control of your website with ease.' },
    { icon: Server, title: 'Hosting & Maintenance', desc: 'We offer reliable hosting and regular maintenance for your website. Our secure servers ensure quick loading speeds and low downtime. Expert support is always ready to handle updates and technical issues. Keep your website safe and stable with our trusted service.' },
    { icon: Palette, title: 'Front-end Web Development', desc: 'At skeneticdigital Designs, we focus on front-end development that brings designs to life. Our team creates visually striking, responsive, and user-friendly interfaces. We combine creativity with functionality for smooth and intuitive user experiences. Improve your digital presence with clean and accessible web design.' },
  ];

  const differentiators = [
    { icon: Search, title: 'SEO Friendly Web Designs', desc: "We at Skenticdigital Designs know how important visibility is for your company. We create SEO-friendly websites that improve your website's search engine rankings. This ensures that your brand gets noticed." },
    { icon: TrendingUp, title: 'Increase in Sales and Revenue', desc: 'We at Skenticdigital Designs build engaging websites that boost conversions. As one of the top web design companies in Srivilliputtur, we turn visitors into higher revenue with our seamless user experiences.' },
    { icon: DollarSign, title: 'Saving Money on Advertising', desc: 'You can invest in promoting your page through SEO rather than paying for costly offline and online ads. This approach will have lasting effects because the money you spend on marketing your page is money well spent.' },
    { icon: Share2, title: 'Social Media Integration', desc: "As a web design and development company in Coimbatore, we integrate social media to improve engagement. We make it simple for visitors to connect and share. This approach ultimately expands your brand's reach and visibility." },
  ];

  const benefitHighlights = ['Transparent Process', 'Affordable and Cost-Effective', 'Exceptional quality', 'Improved user experience'];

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
              Professional <span className="text-blue-600">Website Development</span> Company
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Using new technologies and skilled web developers, Skeneticdigital Designs helps your company stand out online by increasing reviews and ratings. To achieve great results and ongoing support in the digital age, work with the best web development company in Srivilliputtur. Connect with us today.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <button onClick={onOpenConsultation} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/25">
                Get Started <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {companyHighlights.map((h, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-700 bg-white/80 backdrop-blur-sm rounded-xl px-4 py-3 border border-slate-100">
                  <h.icon className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-sm font-medium">{h.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Our Plans</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">Choose Your Plan</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <div key={i} className={`relative bg-white rounded-2xl border ${plan.popular ? 'border-blue-500 shadow-xl shadow-blue-100' : 'border-slate-200 shadow-sm'} p-8 hover:shadow-lg transition-all`}>
                {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-semibold">Most Popular</div>}
                <h3 className="text-xl font-bold text-slate-900 mb-4">{plan.name}</h3>
                <p className="text-slate-600 leading-relaxed mb-6">{plan.desc}</p>
                <button onClick={onOpenConsultation} className={`w-full py-3 rounded-xl font-semibold transition-all ${plan.popular ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}>Get Quote</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">What We Offer</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-blue-200 transition-all group">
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
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Our Process</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">Maximize your visibility, and save time, effort, and money</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-5 text-2xl font-bold">{item.step}</div>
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
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Solutions</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">Key Features of Our Web Development Services</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {keyFeatures.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-blue-200 transition-all group">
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
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Key Differentiator</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">Why Choose skeneticdigital Designs As Your Web Developer?</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {differentiators.map((d, i) => (
              <div key={i} className="bg-blue-50 rounded-2xl p-8 hover:shadow-lg transition-all text-center">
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
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Best Website Design Company</h2>
          <p className="text-blue-100 text-lg mb-10">
            Choose Skeneticdigital Designs to make custom websites that boost engagement and deliver results. Our skilled web developers create smooth, friendly designs tailored for your company.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {benefitHighlights.map((h, i) => (
              <span key={i} className="inline-flex items-center gap-2 bg-white/15 text-white px-5 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4" /> {h}
              </span>
            ))}
          </div>
          <button onClick={onOpenConsultation} className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg">
            Get Free Consultation <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
};
