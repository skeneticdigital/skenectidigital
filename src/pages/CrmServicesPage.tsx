import React, { useState } from 'react';
import {
  Users,
  BellRing,
  Database,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  BadgeCheck,
  Crown,
  Check,
  X,
  Sliders,
  FileSpreadsheet,
  GraduationCap,
  ShieldCheck,
  Clock,
  UserPlus,
  CreditCard,
  PlayCircle,
  BarChart3,
  CalendarClock,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/BrandIcons';
import { EnquiryContext } from '../components/EnquiryModal';
import {
  CRM_PACKAGES,
  CRM_COMPARISON_ROWS,
  CRM_SETUP_INCLUDES,
  CRM_TERMS,
  CrmPackage,
  buildWhatsAppEnquiryUrl,
} from '../data/pricingData';

interface CrmServicesPageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
  onEnquirePackage: (
    service: string,
    packageName?: string,
    extra?: Partial<EnquiryContext>
  ) => void;
}

export const CrmServicesPage: React.FC<CrmServicesPageProps> = ({
  onNavigate,
  onEnquirePackage,
}) => {
  const [billingCycle, setBillingCycle] = useState<'Monthly' | 'Annual'>('Monthly');

  const keyFeatures = [
    {
      icon: Users,
      title: 'Lead Management',
      tagline: 'Capture and track every business lead without missing a single enquiry.',
      bullets: [
        'Store all incoming business enquiries',
        'Track new and existing leads',
        'Organize leads based on their status',
        'Manage customer enquiries efficiently',
        'Never miss an important business opportunity',
      ],
    },
    {
      icon: BellRing,
      title: 'Automated Follow-up Reminders',
      tagline: 'Get timely alerts and reminders about when to call or follow up with each customer.',
      bullets: [
        'Automatic follow-up reminders',
        'Schedule customer calls',
        'Track pending follow-ups',
        'Receive timely notifications',
        'Improve customer communication',
      ],
    },
    {
      icon: Database,
      title: 'Centralized Customer Database',
      tagline: 'Access complete customer history, site visit details, and deal status anytime.',
      bullets: [
        'Centralized customer information',
        'Complete customer interaction history',
        'Site visit details',
        'Customer contact management',
        'Easy access to customer records',
        'Track customer requirements and deal status',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Sales Pipeline Tracking',
      tagline: 'Monitor every stage from initial enquiry to final deal closure.',
      bullets: [
        'Track leads through different sales stages',
        'Monitor enquiry progress',
        'Identify potential customers',
        'Track deal status',
        'Manage the complete sales process',
        'Improve sales team productivity',
      ],
    },
  ];

  const setupIcons = [Sliders, FileSpreadsheet, GraduationCap];
  const termIcons = [CreditCard, UserPlus, Clock];

  const scrollToPricing = () => {
    document.getElementById('crm-pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectPlan = (pkg: CrmPackage) => {
    const subscriptionAmount =
      billingCycle === 'Annual' ? pkg.annualPrice : pkg.monthlyPrice;
    onEnquirePackage('CRM Software', `${pkg.name} (${pkg.userLimit})`, {
      billingPreference: billingCycle,
      setupFee: pkg.setupFee,
      subscriptionAmount,
      usersCount: pkg.defaultUsers,
    });
  };

  const handleRequestDemo = () => {
    onEnquirePackage('CRM Software', 'CRM Live Demo Request', {
      billingPreference: billingCycle,
      setupFee: '₹15,000',
      subscriptionAmount: billingCycle === 'Annual' ? 'Annual Plan' : 'Monthly Plan',
      usersCount: 'Up to 10 Users',
    });
  };

  return (
    <div className="pt-28 lg:pt-32 bg-white text-slate-900">
      {/* =========================================================================
          1. HERO SECTION
      ========================================================================= */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-br from-blue-50 via-sky-50/70 to-white overflow-hidden border-b border-slate-200/70">
        <div className="absolute top-12 right-12 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-xs font-semibold tracking-wide uppercase mb-5">
                <Users size={14} />
                <span>CRM Software</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight leading-[1.12]">
                CRM <span className="text-blue-600">Software Solutions</span>
              </h1>

              <p className="mt-3 text-lg sm:text-xl font-semibold text-blue-700">
                Smart Customer Relationship Management for Growing Businesses.
              </p>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
                Manage your business leads, customer relationships, sales activities, and follow-ups in one centralized platform. Our customized CRM solutions help businesses improve productivity, manage customer interactions, and convert more enquiries into successful deals.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={scrollToPricing}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/25 transition-all cursor-pointer active:scale-95"
                >
                  <span>Get Started</span>
                  <ArrowRight size={17} />
                </button>
                <button
                  type="button"
                  onClick={handleRequestDemo}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-blue-700 bg-white hover:bg-blue-50 border-2 border-blue-200 hover:border-blue-400 transition-all cursor-pointer shadow-sm"
                >
                  <PlayCircle size={17} />
                  <span>Request a Demo</span>
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-emerald-600" />
                  5–7 Working Days Delivery
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-emerald-600" />
                  Excel/CSV Data Import
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-emerald-600" />
                  Live Team Training Included
                </span>
              </div>
            </div>

            {/* Right: Modern SaaS CRM Dashboard Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-white border border-slate-200 shadow-2xl shadow-blue-900/10 overflow-hidden">
                {/* Browser / App Top Bar */}
                <div className="bg-slate-900 px-5 py-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-xs font-medium text-slate-300">
                      Skenetic CRM — Sales &amp; Leads Workspace
                    </span>
                  </div>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold">
                    Live Sync
                  </span>
                </div>

                {/* Dashboard Body */}
                <div className="p-5 sm:p-6 bg-slate-50/70 space-y-5">
                  {/* Top KPI Strip */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs">
                      <div className="flex items-center justify-between text-blue-600 mb-1.5">
                        <Users size={16} />
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                          Active
                        </span>
                      </div>
                      <p className="text-lg sm:text-xl font-extrabold text-slate-900">Lead Inbox</p>
                      <p className="text-[11px] text-slate-500">Zero missed enquiries</p>
                    </div>
                    <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs">
                      <div className="flex items-center justify-between text-amber-600 mb-1.5">
                        <CalendarClock size={16} />
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">
                          Alerts
                        </span>
                      </div>
                      <p className="text-lg sm:text-xl font-extrabold text-slate-900">Follow-ups</p>
                      <p className="text-[11px] text-slate-500">Auto call reminders</p>
                    </div>
                    <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs">
                      <div className="flex items-center justify-between text-emerald-600 mb-1.5">
                        <BarChart3 size={16} />
                        <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">
                          Stages
                        </span>
                      </div>
                      <p className="text-lg sm:text-xl font-extrabold text-slate-900">Pipeline</p>
                      <p className="text-[11px] text-slate-500">Enquiry to closure</p>
                    </div>
                  </div>

                  {/* Sales Pipeline Stages Preview */}
                  <div className="bg-white rounded-2xl p-4 border border-slate-200/80">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Sales Pipeline Stages
                      </p>
                      <span className="text-[11px] text-blue-600 font-semibold">
                        Customizable Workflow
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center">
                      {[
                        { label: 'New Enquiry', bar: 'bg-blue-500', width: 'w-full' },
                        { label: 'Follow-up', bar: 'bg-sky-500', width: 'w-4/5' },
                        { label: 'Site Visit', bar: 'bg-indigo-500', width: 'w-3/5' },
                        { label: 'Deal Closed', bar: 'bg-emerald-500', width: 'w-2/3' },
                      ].map((stage, i) => (
                        <div key={i} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                          <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden mb-2">
                            <div className={`h-full ${stage.bar} ${stage.width} rounded-full`} />
                          </div>
                          <p className="text-[11px] font-semibold text-slate-700 leading-tight">
                            {stage.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Upcoming Reminders Preview */}
                  <div className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Automated Follow-up Queue
                    </p>
                    {[
                      { title: 'Callback Reminder — Site Enquiry', tag: 'Due Today', color: 'text-amber-700 bg-amber-50' },
                      { title: 'Send Quotation via WhatsApp / Email', tag: 'Scheduled', color: 'text-blue-700 bg-blue-50' },
                      { title: 'Site Visit History & Deal Status Update', tag: 'Logged', color: 'text-emerald-700 bg-emerald-50' },
                    ].map((row, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 text-xs py-2 px-3 rounded-xl bg-slate-50 border border-slate-100"
                      >
                        <span className="font-medium text-slate-700 truncate">{row.title}</span>
                        <span className={`px-2 py-0.5 rounded-md font-semibold shrink-0 text-[11px] ${row.color}`}>
                          {row.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. KEY BENEFITS AND FEATURES (4 MAJOR CARDS)
      ========================================================================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Key Benefits &amp; Features
            </span>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-slate-900 mt-3 mb-4">
              Everything Your Sales Team Needs in One Centralized CRM
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Capture every lead, automate timely follow-ups, keep complete customer records, and track every deal through closure.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {keyFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-8 hover:border-blue-300 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                        <Icon size={26} />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                          0{idx + 1} · Core Capability
                        </span>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
                          {feature.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                      {feature.tagline}
                    </p>

                    <ul className="space-y-2.5 pt-5 border-t border-slate-100">
                      {feature.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 size={17} className="text-blue-600 shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. CRM PRICING & SUBSCRIPTION PLANS (WITH MONTHLY / ANNUAL TOGGLE)
      ========================================================================= */}
      <section id="crm-pricing" className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              CRM Pricing &amp; Subscriptions
            </span>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-slate-900 mt-3 mb-4">
              Simple, Transparent CRM Plans
            </h2>
            <p className="text-slate-600 text-base">
              Choose Monthly or Annual billing. Every plan includes our complete ₹15,000 one-time custom setup, data import, and live team training.
            </p>

            {/* Monthly / Annual Billing Switcher */}
            <div className="mt-8 inline-flex items-center p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <button
                type="button"
                onClick={() => setBillingCycle('Monthly')}
                className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  billingCycle === 'Monthly'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('Annual')}
                className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  billingCycle === 'Annual'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Annual Billing
              </button>
            </div>
            <p className="mt-3 text-xs font-medium text-slate-500">
              Currently viewing:{' '}
              <span className="text-blue-700 font-bold">{billingCycle} Subscription</span> · One-Time Setup Fee fixed at{' '}
              <span className="text-slate-800 font-bold">₹15,000</span>
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid lg:grid-cols-3 gap-8 items-stretch mt-10">
            {CRM_PACKAGES.map((pkg) => {
              const activeSubPrice =
                billingCycle === 'Annual' ? pkg.annualPrice : pkg.monthlyPrice;
              const alternateSubLabel =
                billingCycle === 'Annual'
                  ? `Monthly option: ${pkg.monthlyPrice}`
                  : `Annual option: ${pkg.annualPrice}`;

              const whatsappHref = buildWhatsAppEnquiryUrl(
                'CRM Software',
                `${pkg.name} (${pkg.userLimit})`,
                {
                  billingPreference: billingCycle,
                  setupFee: pkg.setupFee,
                  subscriptionAmount: activeSubPrice,
                  usersCount: pkg.defaultUsers,
                }
              );

              return (
                <div
                  key={pkg.id}
                  className={`relative rounded-3xl border p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                    pkg.recommended
                      ? 'bg-white border-blue-600 shadow-2xl shadow-blue-100 ring-2 ring-blue-600/25 lg:-mt-2 lg:mb-2'
                      : pkg.isEnterprise
                      ? 'bg-gradient-to-b from-slate-900 to-blue-950 border-slate-800 text-white shadow-xl'
                      : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  {pkg.badge && (
                    <div
                      className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide inline-flex items-center gap-1.5 shadow-md whitespace-nowrap ${
                        pkg.recommended
                          ? 'bg-blue-600 text-white'
                          : 'bg-amber-400 text-slate-950'
                      }`}
                    >
                      {pkg.isEnterprise ? <Crown size={13} /> : <BadgeCheck size={12} />}
                      <span>{pkg.badge}</span>
                    </div>
                  )}

                  <div>
                    {/* Plan Header */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3
                        className={`font-display font-bold text-2xl ${
                          pkg.isEnterprise ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {pkg.name}
                      </h3>
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full ${
                          pkg.isEnterprise
                            ? 'bg-white/10 text-amber-300 border border-white/15'
                            : 'bg-blue-50 text-blue-700 border border-blue-100'
                        }`}
                      >
                        {pkg.userLimit}
                      </span>
                    </div>

                    {/* Dynamic Subscription Price */}
                    <div
                      className={`mt-5 pb-5 border-b ${
                        pkg.isEnterprise ? 'border-white/15' : 'border-slate-100'
                      }`}
                    >
                      <span
                        className={`text-xs font-semibold uppercase tracking-wider block mb-1 ${
                          pkg.isEnterprise ? 'text-blue-200' : 'text-slate-400'
                        }`}
                      >
                        {billingCycle} Subscription
                      </span>
                      <div className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                        <span className={pkg.isEnterprise ? 'text-white' : 'text-blue-600'}>
                          {activeSubPrice}
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs font-medium ${
                          pkg.isEnterprise ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {alternateSubLabel}
                      </p>

                      {/* Fixed One-Time Setup Fee Box */}
                      <div
                        className={`mt-4 px-3.5 py-2.5 rounded-xl flex items-center justify-between text-xs font-semibold ${
                          pkg.isEnterprise
                            ? 'bg-white/10 text-white border border-white/15'
                            : 'bg-slate-50 text-slate-700 border border-slate-200'
                        }`}
                      >
                        <span>One-Time Setup Fee</span>
                        <span className={pkg.isEnterprise ? 'text-amber-300 font-bold text-sm' : 'text-slate-900 font-bold text-sm'}>
                          {pkg.setupFee}
                        </span>
                      </div>
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 mt-6">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={`w-5 h-5 mt-0.5 shrink-0 ${
                              pkg.isEnterprise ? 'text-amber-400' : 'text-blue-600'
                            }`}
                          />
                          <span className={pkg.isEnterprise ? 'text-slate-100' : 'text-slate-700'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Buttons */}
                  <div className="mt-8 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleSelectPlan(pkg)}
                      className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                        pkg.recommended
                          ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25'
                          : pkg.isEnterprise
                          ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-lg'
                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      <span>{pkg.buttonLabel}</span>
                      <ArrowRight size={16} />
                    </button>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all ${
                        pkg.isEnterprise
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

      {/* =========================================================================
          4. PRICING COMPARISON TABLE
      ========================================================================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Side-by-Side Comparison
            </span>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-slate-900 mt-3 mb-3">
              Compare CRM Plans
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Review user limits, setup cost, subscription tiers, integrations, reporting, and support across all three plans.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Features
                  </th>
                  <th className="py-4 px-5 text-sm font-bold text-slate-900">
                    Starter Plan
                    <span className="block text-xs font-semibold text-slate-500 mt-0.5">
                      Up to 3 Users
                    </span>
                  </th>
                  <th className="py-4 px-5 text-sm font-bold text-blue-700 bg-blue-50/70 border-x border-blue-100">
                    Growth Plan
                    <span className="inline-block ml-2 text-[10px] font-bold uppercase bg-blue-600 text-white px-2 py-0.5 rounded-full align-middle">
                      Recommended
                    </span>
                    <span className="block text-xs font-semibold text-blue-600 mt-0.5">
                      Up to 10 Users
                    </span>
                  </th>
                  <th className="py-4 px-5 text-sm font-bold text-white bg-slate-900">
                    Enterprise Plan
                    <span className="block text-xs font-semibold text-amber-300 mt-0.5">
                      Up to 25 Users
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {CRM_COMPARISON_ROWS.map((row, idx) => {
                  const renderCell = (val: string, highlight = false) => {
                    if (val === 'Included') {
                      return (
                        <span className="inline-flex items-center gap-1.5 text-emerald-600 font-semibold">
                          <Check size={16} /> Included
                        </span>
                      );
                    }
                    if (val === 'Not Included') {
                      return (
                        <span className="inline-flex items-center gap-1.5 text-slate-400">
                          <X size={15} /> Not Included
                        </span>
                      );
                    }
                    return (
                      <span className={highlight ? 'font-semibold text-slate-900' : 'text-slate-700'}>
                        {val}
                      </span>
                    );
                  };

                  return (
                    <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-5 font-semibold text-slate-800">{row.feature}</td>
                      <td className="py-3.5 px-5">{renderCell(row.starter)}</td>
                      <td className="py-3.5 px-5 bg-blue-50/35 border-x border-blue-100/70">
                        {renderCell(row.growth, true)}
                      </td>
                      <td className="py-3.5 px-5 bg-slate-50/50">
                        {renderCell(row.enterprise, true)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. WHAT IS INCLUDED IN ₹15,000 ONE-TIME SETUP?
      ========================================================================= */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Initial Onboarding &amp; Setup
            </span>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-slate-900 mt-3 mb-4">
              What You Get with Our ₹15,000 One-Time Setup
            </h2>
            <p className="text-slate-600 text-base">
              We handle the full technical setup, data migration, and hands-on staff training so your team can start closing deals immediately.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {CRM_SETUP_INCLUDES.map((item, idx) => {
              const Icon = setupIcons[idx] || Sliders;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:border-blue-300 hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                    <Icon size={26} />
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. TERMS AND CONDITIONS
      ========================================================================= */}
      <section className="py-16 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 sm:p-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h2 className="font-display font-bold text-2xl text-slate-900">
                  Terms and Conditions
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Clear, upfront commercial terms for CRM setup and ongoing subscriptions.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {CRM_TERMS.map((term, idx) => {
                const Icon = termIcons[idx] || ShieldCheck;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs"
                  >
                    <div className="flex items-center gap-2.5 mb-3">
                      <Icon size={18} className="text-blue-600 shrink-0" />
                      <h3 className="font-display font-bold text-base text-slate-900">
                        {term.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {term.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. FINAL CTA SECTION
      ========================================================================= */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Ready to Organize Your Leads and Close More Deals?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Book a live CRM walkthrough or choose a plan to get your custom CRM live in 5–7 working days.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleRequestDemo}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold text-blue-600 bg-white hover:bg-blue-50 transition-all cursor-pointer shadow-lg"
            >
              <PlayCircle size={17} />
              <span>Request a Demo</span>
            </button>
            <a
              href={buildWhatsAppEnquiryUrl('CRM Software', 'Growth Plan (Up to 10 Users)', {
                billingPreference: billingCycle,
                setupFee: '₹15,000',
                subscriptionAmount: billingCycle === 'Annual' ? '₹30,000/year' : '₹2,500/month',
              })}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1ebe5d] transition-all shadow-lg"
            >
              <WhatsAppIcon size={18} />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="/contact-us/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact-us');
              }}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 border border-blue-400/50 transition-all cursor-pointer"
            >
              <span>Contact Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
