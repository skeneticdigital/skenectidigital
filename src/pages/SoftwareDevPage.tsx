import React from 'react';
import {
  Code2,
  Settings,
  BarChart3,
  ArrowRightLeft,
  Database,
  Zap,
  Building2,
  Factory,
  Briefcase,
  Users,
  CheckCircle2,
  ArrowRight,
  Monitor,
  ShieldCheck,
  Cpu,
  Layers,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/BrandIcons';
import { COMPANY_DETAILS } from '../data/companyData';

interface SoftwareDevPageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
}

export const SoftwareDevPage: React.FC<SoftwareDevPageProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const highlights = [
    'Tailored Architecture for High ROI',
    'Enterprise-Grade Data Security',
    'Modern Scalable Microservices',
    'Seamless Integration with Existing ERP/CRM',
  ];

  const services = [
    {
      icon: Code2,
      title: 'Custom Application Development',
      desc: 'Robust web and desktop applications engineered specifically around your business rules, cutting operational expenses and automating repetitive manual tasks.',
    },
    {
      icon: Settings,
      title: 'System Integration Services',
      desc: 'Unify legacy platforms, internal databases, third-party payment gateways, and cloud APIs into one seamless, synchronized business workflow.',
    },
    {
      icon: BarChart3,
      title: 'Business Dashboards & Analytics',
      desc: 'Real-time administrative dashboards that visualize business KPIs, customer trends, and operational metrics for informed decision-making.',
    },
    {
      icon: ArrowRightLeft,
      title: 'Cloud & Application Migration',
      desc: 'Migrate legacy architectures to modern, secure cloud infrastructure with zero business downtime and accelerated response times.',
    },
    {
      icon: Database,
      title: 'Database Architecture & Scalability',
      desc: 'High-performance SQL and NoSQL database modeling with automated backups, encryption, and lightning-fast query execution.',
    },
    {
      icon: Zap,
      title: 'Real-Time Automation Engines',
      desc: 'Automated notification pipelines, order processing engines, and workflow dispatchers that eliminate bottlenecks across departments.',
    },
  ];

  const softwareTypes = [
    {
      icon: Building2,
      title: 'Enterprise Management Systems',
      desc: 'Centralized ERP platforms that connect HR, inventory, procurement, and accounts into one synchronized corporate interface.',
      subs: ['Modular Architecture', 'Role-Based Access Control', 'Automated Approval Workflows', 'Audit Trail Logging'],
    },
    {
      icon: Factory,
      title: 'Industrial & Operational Software',
      desc: 'Real-time telemetry, equipment scheduling, warehouse management, and production analytics that lower unit costs.',
      subs: ['Production Tracking', 'Equipment Health Alerts', 'Inventory Auditing', 'Automated Dispatching'],
    },
    {
      icon: Briefcase,
      title: 'Specialized Niche Business Software',
      desc: 'Domain-specific software for retail chains, healthcare providers, education, logistics, and professional service agencies.',
      subs: ['Industry Standard Compliance', 'Customized Billing Modules', 'Client Portals', 'Automated Invoicing'],
    },
    {
      icon: Users,
      title: 'Client-Facing Web Portals',
      desc: 'High-speed, intuitive customer portals with self-service account management, payment processing, and support ticket tracking.',
      subs: ['Self-Service Dashboards', 'Payment Gateways', 'Instant Status Tracking', 'Multi-Device Responsiveness'],
    },
  ];

  const whatsappHref = `https://wa.me/${COMPANY_DETAILS.whatsapp || COMPANY_DETAILS.phones[0].raw.replace('+', '')}?text=Hello%20Skenetic%20Digital%2C%20I%20would%20like%20to%20discuss%20a%20Custom%20Software%20Development%20project`;

  return (
    <div className="pt-24 lg:pt-28 bg-slate-50 text-slate-900">
      {/* =========================================================================
          HERO SECTION: 2-Column Professional Layout with Visual Media
      ========================================================================= */}
      <section className="relative py-14 lg:py-20 bg-gradient-to-b from-white via-slate-50/50 to-slate-100/60 border-b border-slate-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column: Heading, Description, Highlights, CTAs */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold tracking-wide uppercase mb-5">
                <Code2 size={14} className="text-blue-600" />
                <span>Software Development</span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight leading-[1.15]">
                Why Skenetic Digital for Custom{' '}
                <span className="text-blue-600">Software Development</span> Services?
              </h1>

              <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
                At Skenetic Digital, we engineer robust web and enterprise applications that produce tangible business outcomes. By fusing business strategy, clean software architecture, and modern engineering practices, we build software that eliminates operational bottlenecks, automates manual tasks, and accelerates growth.
              </p>

              {/* Highlights Pill Badges */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-xl">
                {highlights.map((h, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 bg-white border border-slate-200 rounded-xl px-3.5 py-2 shadow-xs text-xs sm:text-[13px] font-medium text-slate-700"
                  >
                    <CheckCircle2 size={15} className="text-blue-600 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  onClick={onOpenConsultation}
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-semibold text-sm transition-all shadow-md shadow-blue-600/20 active:scale-95 cursor-pointer"
                >
                  <span>Get Started</span>
                  <ArrowRight size={16} />
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-50 hover:bg-[#25D366] text-emerald-700 hover:text-white border border-emerald-200 px-5 py-3 rounded-xl font-semibold text-sm transition-all active:scale-95"
                >
                  <WhatsAppIcon size={16} />
                  <span>Quick WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            {/* Right Column: High Quality Professional Software Workspace Image */}
            <div className="lg:col-span-5 w-full">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Decorative background glow */}
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-3xl blur-xl pointer-events-none" />

                <div className="relative rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-xl shadow-slate-200/50">
                  <img
                    src="/images/software-dev-workspace.jpg"
                    alt="Professional Software Development Engineering Workspace"
                    className="w-full h-72 sm:h-80 lg:h-96 object-cover object-center transition-transform duration-500 hover:scale-105"
                    loading="eager"
                  />
                  {/* Subtle bottom gradient overlay with info badge */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent p-5 text-white">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300 mb-1">
                      <Cpu size={14} />
                      <span>Enterprise Engineering</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 font-medium leading-snug">
                      Custom Architecture • Clean Code • Cloud Scalable
                    </p>
                  </div>
                </div>

                {/* Floating Metric Card */}
                <div className="absolute -bottom-4 -left-4 bg-white/95 backdrop-blur-md border border-slate-200 rounded-xl px-4 py-2.5 shadow-lg hidden sm:flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">100% Custom Built</p>
                    <p className="text-[11px] text-slate-500">Zero template compromises</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SERVICES CAPABILITIES GRID
      ========================================================================= */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-blue-600 font-semibold text-xs uppercase tracking-widest">
              Capabilities
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-slate-900 mt-2">
              Software Development Services We Deliver
            </h2>
            <p className="text-slate-600 text-sm mt-3">
              End-to-end engineering from requirements analysis to architecture design, implementation, and continuous monitoring.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {services.map((s, i) => (
              <div
                key={i}
                className="bg-slate-50/70 rounded-2xl border border-slate-200/90 p-7 hover:bg-white hover:border-blue-300 hover:shadow-lg transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center mb-5 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
                    <s.icon size={22} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 mb-2.5 group-hover:text-blue-600 transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          CUSTOM SOFTWARE TYPES (SOLUTIONS)
      ========================================================================= */}
      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-blue-600 font-semibold text-xs uppercase tracking-widest">
              Solutions
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-slate-900 mt-2">
              Custom Software Types We Build
            </h2>
            <p className="text-slate-600 text-sm mt-3">
              Purpose-built architectures tailored to enterprise operations, industrial monitoring, and customer workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {softwareTypes.map((type, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 hover:shadow-lg hover:border-blue-200 transition-all duration-200 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                      <type.icon size={22} />
                    </div>
                    <h3 className="font-display font-bold text-xl text-slate-900">
                      {type.title}
                    </h3>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    {type.desc}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-5 border-t border-slate-100">
                  {type.subs.map((sub, j) => (
                    <div
                      key={j}
                      className="flex items-center gap-2 text-slate-700 text-xs bg-slate-50 border border-slate-100 rounded-lg px-3 py-2 font-medium"
                    >
                      <CheckCircle2 size={14} className="text-blue-600 shrink-0" />
                      <span className="truncate">{sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          CALL TO ACTION (Vetri IT Style Corporate Navy Banner)
      ========================================================================= */}
      <section className="py-16 lg:py-20 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-blue-800 to-blue-950 opacity-90" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 text-blue-300 flex items-center justify-center mx-auto mb-5">
            <Monitor size={24} />
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl mb-4">
            Ready to Build Your Custom Software Solution?
          </h2>
          <p className="text-blue-100 text-sm sm:text-base mb-8 max-w-2xl mx-auto leading-relaxed">
            Discuss your requirements with our technical architects and receive a detailed project roadmap with transparent timelines and milestone pricing.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 bg-white text-blue-900 hover:bg-blue-50 px-7 py-3.5 rounded-xl font-semibold text-sm transition-all shadow-md cursor-pointer active:scale-95"
            >
              <span>Get Free Consultation</span>
              <ArrowRight size={16} />
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3.5 rounded-xl font-semibold text-sm transition-all shadow-md active:scale-95"
            >
              <WhatsAppIcon size={16} />
              <span>Talk on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
