import React from 'react';
import { Code2, Settings, BarChart3, ArrowRightLeft, Database, Zap, Building2, Factory, Briefcase, Users, CheckCircle2, ArrowRight, Layers, Monitor } from 'lucide-react';

interface SoftwareDevPageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
}

export const SoftwareDevPage: React.FC<SoftwareDevPageProps> = ({ onNavigate, onOpenConsultation }) => {
  const highlights = [
    'Customized Options to Meet Your Needs',
    'Experienced team with expert skills',
    'Proven Track Record of Success',
    'A collaborative and client-centered approach',
    'Easily Integrated with Present Technologies',
    'Using a User-Centric Approach to Optimize Engagement',
    'Cost-effective Solutions for a High ROI',
  ];

  const services = [
    { icon: Code2, title: 'Application Development Services', desc: 'We are a top application development company with a focus on creating smart apps that increase productivity and streamline procedures. Our solutions empower businesses, cut down on operational expenses, and minimise manual labour.' },
    { icon: Settings, title: 'System Integration Services', desc: 'With our system integration services, we guarantee a continuous connection between your new software solutions and current systems. We carefully plan and carry out integration campaigns to improve data flow and operational efficiency.' },
    { icon: BarChart3, title: 'Dashboards Services', desc: 'Our dashboard services provide real-time insights that can be customised to meet the needs of your business. We easily integrate with your data sources so you can keep an eye on important KPIs and make wise choices.' },
    { icon: ArrowRightLeft, title: 'Application Migration', desc: 'We offer seamless application migration services to move your existing apps to new technologies with the least amount of disruption. You can count on us to maintain business stability while increasing capacity and speed.' },
    { icon: Database, title: 'Big Data Application Services', desc: 'We provide data integration, analysis, and visualisation services to uncover useful information and guide strategic decisions. Our scalable and dependable infrastructure ensures that your data is managed securely and effectively.' },
    { icon: Zap, title: 'Real-time Applications', desc: 'We develop real-time applications that enable seamless user interactions and process data instantly. Our top software development services guarantee that your business runs on the most up-to-date data available, improving responsiveness.' },
  ];

  const softwareTypes = [
    { icon: Building2, title: 'Enterprise Application Software', desc: 'Our cutting-edge application solutions combine different business processes into a single, effective system that is customised to meet the demands of enterprises. Our custom-built platforms support even the most intricate organisational processes, streamline workflows, and increase productivity while integrating seamlessly with your current infrastructure.', subs: ['Smooth Organizational Integration', 'Adaptable and Expandable Versions', 'Enhanced Automated Procedure Effectiveness', 'Adaptable to Business Requirements'] },
    { icon: Factory, title: 'Industrial Software', desc: 'Workflow automation, real-time analytics, equipment monitoring, and production control tools are common features of this robust software. It increases productivity, lowers operating costs, and improves overall efficiency by simplifying operations, maintenance, and quality assurance management.', subs: ['Optimizes Industrial Workflows', 'Real-Time Data Analysis', 'Automates Workflows in Production', 'Boosts Efficiency in Operations'] },
    { icon: Briefcase, title: 'Specialized Services Software Solutions', desc: 'It entails developing unique software solutions tailored to the demands of certain markets. This includes creating apps specifically for sectors like banking, healthcare, logistics, and manufacturing. Being a top software development company, we guarantee that these solutions are efficient and smoothly incorporated into your business processes, increasing output and outcomes.', subs: ['Accuracy in Industrial Uses', 'Personalized Programs for Effectiveness', 'Industry-Focused Software Solutions', 'Improved Connectivity with Protocols'] },
    { icon: Users, title: 'Customer-centric Apps', desc: 'Customer-centric apps offer smooth operation, customised features, and user-friendly interfaces because they are created with a strong emphasis on user requirements and expectations. By addressing particular issues, increasing user satisfaction, and strengthening engagement, these apps eventually increase brand loyalty and customer retention.', subs: ['Enhanced User Satisfaction', 'Integration of Personalized Features', 'User-Friendly Navigation', 'Optimized User Engagement'] },
  ];

  return (
    <div className="pt-28 lg:pt-32">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-indigo-50 via-blue-50 to-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-72 h-72 bg-indigo-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Code2 className="w-4 h-4" /> Software Development
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Why Skenetic Digital for Custom <span className="text-indigo-600">Software Development</span> Services?
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              At SkeneticDigital, we create robust web applications that produce tangible business outcomes. Being a top software development company, we create unique web solutions that make you stand out by fusing strategy, innovation, and state-of-the-art technology. Our comprehensive development services are made to help you expand in the rapidly changing digital landscape of today. Our speciality is creating applications that flawlessly complement your brand, guaranteeing smooth operation and memorable user experiences. Join forces with us for creativity, accuracy, and a digital presence that is prepared for the future.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <button onClick={onOpenConsultation} className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-600/25">
                Get Started <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {highlights.map((h, i) => (
                <span key={i} className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-indigo-100 text-slate-700 px-4 py-2 rounded-full text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600" /> {h}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">Software Development Services</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-indigo-200 transition-all group">
                <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                  <s.icon className="w-7 h-7 text-indigo-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Software Types */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">Solutions</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">Custom Software Types We Offer</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {softwareTypes.map((type, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg transition-all">
                <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                  <type.icon className="w-7 h-7 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{type.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-5">{type.desc}</p>
                <div className="grid grid-cols-2 gap-3">
                  {type.subs.map((sub, j) => (
                    <div key={j} className="flex items-start gap-2 text-slate-700 text-sm bg-indigo-50 rounded-lg px-3 py-2">
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Monitor className="w-10 h-10 text-indigo-200 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Ready to Build Your Software?</h2>
          <p className="text-indigo-100 text-lg mb-8">Let our expert team develop custom software solutions tailored to your business needs.</p>
          <button onClick={onOpenConsultation} className="inline-flex items-center gap-2 bg-white text-indigo-600 hover:bg-indigo-50 px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg">
            Get Free Consultation <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
};
