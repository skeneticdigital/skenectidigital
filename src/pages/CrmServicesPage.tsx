import React from 'react';
import {
  Users,
  Settings,
  Plug,
  BarChart3,
  Database,
  Zap,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Layers,
  Target,
  Sparkles,
  Shield,
  Clock,
  ChevronRight,
} from 'lucide-react';

interface CrmServicesPageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
}

export const CrmServicesPage: React.FC<CrmServicesPageProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const plans = [
    {
      name: 'Basic Plan',
      tagline: 'Best for small businesses & startups.',
      description:
        'Includes CRM setup, basic customization, lead management, and essential automation to organize your customer data and improve follow-ups.',
      badge: 'Starter Choice',
      popular: false,
      features: [
        'CRM Setup & Configuration',
        'Basic Customization',
        'Lead Management',
        'Essential Automation Workflows',
        'Customer Data Organization',
        'Follow-up Management',
      ],
    },
    {
      name: 'Smart Plan',
      tagline: 'Ideal for growing brands.',
      description:
        'Advanced CRM customization, sales pipeline setup, email automation, and reporting dashboards to improve sales performance and customer engagement.',
      badge: 'Most Popular',
      popular: true,
      features: [
        'Advanced CRM Customization',
        'Sales Pipeline Setup & Tracking',
        'Automated Email Sequences',
        'Interactive Reporting Dashboards',
        'Customer Engagement Tools',
        'Pipeline Stage Optimization',
      ],
    },
    {
      name: 'Pro Plan',
      tagline: 'Faster growth with smarter CRM.',
      description:
        'Full CRM implementation, advanced automation, integrations, performance analytics, and optimization for maximum efficiency and business scalability.',
      badge: 'Enterprise Grade',
      popular: false,
      features: [
        'Full CRM Implementation & Deployment',
        'Advanced Multi-Step Automation',
        'Seamless Third-Party Integrations',
        'Comprehensive Performance Analytics',
        'Ongoing System Optimization',
        'Maximum Efficiency & Scalability',
      ],
    },
  ];

  const services = [
    {
      title: 'CRM Implementation',
      icon: Settings,
      description:
        'Get a smooth and hassle-free CRM implementation tailored to your business needs. We manage setup and deployment to ensure your CRM is ready to support your teams from day one.',
      bullets: [
        'Customized CRM Setup',
        'Workflow & Pipeline Configuration',
      ],
    },
    {
      title: 'CRM Integration',
      icon: Plug,
      description:
        'Connect your CRM with email, marketing tools, accounting software, and other business systems. Our integrations ensure smooth data flow and a unified business ecosystem.',
      bullets: [
        'Third-Party Tool Integrations',
        'Seamless Data Synchronization',
      ],
    },
    {
      title: 'CRM Customization & Automation',
      icon: Zap,
      description:
        'Automate repetitive tasks and customize your CRM to match your business processes. Our automation solutions save time, reduce manual work, and improve overall efficiency.',
      bullets: [
        'Smart Workflow Automation',
        'Custom Fields & Process Design',
      ],
    },
    {
      title: 'CRM Reporting & Analytics',
      icon: BarChart3,
      description:
        'Make smarter decisions with real-time dashboards and detailed performance reports. Our analytics solutions help you track sales, customer behavior, and business performance with clarity.',
      bullets: [
        'Custom Dashboards',
        'Actionable Business Insights',
      ],
    },
  ];

  const whyChooseItems = [
    {
      title: 'Centralized Data',
      icon: Database,
      description:
        'All customer information in one secure and accessible platform for efficiency.',
    },
    {
      title: 'Automation',
      icon: Zap,
      description:
        'Automate repetitive tasks to save time and boost team productivity.',
    },
    {
      title: 'Sales Growth',
      icon: TrendingUp,
      description:
        'Track leads, optimize pipelines, and close deals faster with data-driven insights.',
    },
  ];

  return (
    <div className="pt-28 lg:pt-32 bg-white text-slate-900">
      {/* =========================================================================
          1. HERO SECTION
      ========================================================================= */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-b from-blue-50 via-white to-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200 text-blue-700 text-xs font-semibold tracking-wide uppercase mb-6">
              <Users size={14} className="text-blue-600" />
              <span>Smart Customer Relationship Management</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.15]">
              Empower Your Business With{' '}
              <span className="text-blue-600">Customized CRM</span> Solutions
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Empower your business with powerful and customized CRM solutions designed to streamline your sales, marketing, and customer support processes. Our CRM services help you manage leads, automate workflows, and build stronger customer relationships — all from one centralized platform. With data-driven insights and seamless integrations, we help you improve productivity, increase conversions, and deliver exceptional customer experiences. Let&apos;s turn your customer data into a powerful growth engine.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onOpenConsultation}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all duration-200 cursor-pointer active:scale-95"
              >
                <span>Request CRM Consultation</span>
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 transition-all duration-200 cursor-pointer shadow-sm"
              >
                <span>Contact Our Specialists</span>
              </button>
            </div>

            {/* Hero Trust Badges */}
            <div className="mt-12 pt-8 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
              {[
                { icon: Layers, label: 'Centralized Platform' },
                { icon: Zap, label: 'Automated Workflows' },
                { icon: BarChart3, label: 'Data-Driven Insights' },
                { icon: Target, label: 'Higher Conversions' },
              ].map((badge, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs font-medium text-slate-600 bg-white/70 backdrop-blur-sm p-2.5 rounded-lg border border-slate-200/60 shadow-xs">
                  <badge.icon size={16} className="text-blue-600 shrink-0" />
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. OUR SERVICES (4 CARDS)
      ========================================================================= */}
      <section className="py-16 lg:py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 px-3 py-1 rounded-full bg-blue-50 border border-blue-200">
              OUR SERVICES
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-4">
              Maximize productivity, improve customer relationships, and drive growth
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              Tailored CRM solutions built to empower every stage of your sales funnel and customer lifecycle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-200 mb-6">
                      <Icon size={24} />
                    </div>
                    <h3 className="font-display font-bold text-xl text-slate-900 group-hover:text-blue-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-100 space-y-2.5">
                    {service.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                        <CheckCircle2 size={16} className="text-blue-600 shrink-0" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. OUR CRM PLANS (3-COLUMN PRICING STYLE)
      ========================================================================= */}
      <section className="py-16 lg:py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 px-3 py-1 rounded-full bg-blue-50 border border-blue-200">
              Pricing &amp; Packages
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-4">
              Our CRM Plans
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              Choose the ideal CRM tier to match your team size, workflow complexity, and growth objectives.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl bg-white border p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? 'border-blue-500 shadow-xl ring-2 ring-blue-500/20 lg:-translate-y-2'
                    : 'border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-md'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-sm">
                    {plan.badge}
                  </div>
                )}

                <div>
                  {!plan.popular && (
                    <span className="inline-block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      {plan.badge}
                    </span>
                  )}
                  <h3 className="font-display font-bold text-2xl text-slate-900 mt-1">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-blue-600">
                    {plan.tagline}
                  </p>
                  <p className="mt-4 text-slate-600 text-sm leading-relaxed min-h-[72px]">
                    {plan.description}
                  </p>

                  <div className="mt-8 pt-6 border-t border-slate-100">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Included Capabilities
                    </span>
                    <ul className="mt-4 space-y-3">
                      {plan.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 size={16} className="text-blue-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6">
                  <button
                    onClick={onOpenConsultation}
                    className={`w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      plan.popular
                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-200 hover:shadow-blue-300'
                        : 'bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 border border-slate-200'
                    }`}
                  >
                    Select {plan.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. WHY CHOOSE OUR CRM
      ========================================================================= */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 px-3 py-1 rounded-full bg-blue-50 border border-blue-200">
              Why Choose Our CRM
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-4">
              Enhance customer relationships, streamline workflows, and grow your business with our smart CRM solutions.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-200 mb-6">
                    <Icon size={26} />
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bottom text callout */}
          <div className="mt-12 rounded-2xl bg-gradient-to-r from-blue-50 via-slate-50 to-blue-50 border border-blue-100 p-6 sm:p-8 text-center">
            <p className="font-display font-semibold text-lg sm:text-xl text-slate-900">
              Make smarter business decisions with live dashboards and actionable metrics.
            </p>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl mx-auto">
              Unlock the full potential of your sales pipeline with transparent, actionable customer data in real time.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. CTA SECTION
      ========================================================================= */}
      <section className="py-16 lg:py-20 bg-blue-600 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Ready to Turn Your Customer Data Into a Growth Engine?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Partner with Skenetic Digital to deploy, customize, and optimize a CRM solution engineered specifically for your business processes.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold text-blue-600 bg-white hover:bg-blue-50 transition-all duration-200 cursor-pointer shadow-lg active:scale-95"
            >
              <span>Schedule Free CRM Consultation</span>
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 border border-blue-500 transition-all duration-200 cursor-pointer active:scale-95"
            >
              <span>Speak With Our Team</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
