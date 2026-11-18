import React from 'react';
import { ShieldCheck, Zap, RefreshCw, Clock, Server, Database, Cloud, Lock, Gauge, CheckCircle2, ArrowRight, Settings, Eye } from 'lucide-react';

interface WebsiteMaintenancePageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
}

export const WebsiteMaintenancePage: React.FC<WebsiteMaintenancePageProps> = ({ onNavigate, onOpenConsultation }) => {
  const importanceItems = [
    { icon: RefreshCw, title: 'Regular Updates', desc: 'Regular website updates & monitoring' },
    { icon: ShieldCheck, title: 'Website Security', desc: 'Protection from malware & security threats' },
    { icon: Zap, title: 'Fast Performance', desc: 'Improved website speed & performance' },
    { icon: Clock, title: 'Peace of Mind', desc: 'Reduced downtime & technical issues' },
  ];

  const plans = [
    { name: 'Basic Plan', features: ['WordPress core, theme & plugin updates', 'Basic security monitoring', 'Monthly website backup', 'Minor bug fixes', 'Email support'] },
    { name: 'Smart Plan', features: ['Weekly updates & backups', 'Advanced security scans', 'Speed & performance optimization', 'Error fixing & broken link checks', 'Priority email & WhatsApp support'], popular: true },
    { name: 'Pro Plan', features: ['Daily website monitoring', 'Advanced malware protection', 'Daily backups & restore support', 'Continuous speed optimization', 'Dedicated support & monthly report'] },
  ];

  const whoNeeds = ['Small & Medium Businesses', 'E-commerce Websites', 'Corporate Websites', 'Portfolio & Personal Websites', 'Startup Companies'];

  const maintenanceServices = [
    { icon: Settings, title: 'Website Core Maintenance', subtitle: 'Updates & health monitoring', features: ['Core, theme & plugin updates', 'Security & compatibility checks', 'Website health monitoring', 'Backup & restore support'] },
    { icon: Lock, title: 'Security & Backup', subtitle: 'Protection & data safety', features: ['Scheduled website backups', 'Malware & vulnerability scans', 'Firewall & security protection', 'Data recovery support'] },
    { icon: Gauge, title: 'Performance & Error Fixing', subtitle: 'Fast, stable & smooth performance', features: ['Speed optimization & tuning', 'Error fixing & issue resolution', 'Database cleanup & optimization', 'Improved website load time'] },
    { icon: Cloud, title: 'Cloud-Based Monitoring', subtitle: 'Uptime & smart monitoring', features: ['Cloud-based monitoring', '24/7 uptime tracking', 'Cache optimization support', 'Stable website performance'] },
  ];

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
              <Settings className="w-4 h-4" /> Website Maintenance
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Reliable <span className="text-orange-600">Website Maintenance</span> Services
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              We provide reliable website maintenance services to keep your website secure, fast, updated, and running smoothly at all times. Focus on your business growth while we take care of your website.
            </p>
            <button onClick={onOpenConsultation} className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-orange-600/25">
              Get Maintenance <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Why Important */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Why Website Maintenance is Important</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {importanceItems.map((item, i) => (
              <div key={i} className="text-center p-6 bg-orange-50 rounded-2xl">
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

      {/* Security & Performance */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl border border-slate-200 p-10">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Website Security & Protection</h3>
              <p className="text-slate-600 leading-relaxed">We monitor your website continuously to protect it from malware, hacking attempts, and vulnerabilities. Our security measures ensure your data and customer information remain safe.</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-10">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Performance & Speed Optimization</h3>
              <p className="text-slate-600 leading-relaxed">Slow websites can affect user experience and SEO. We optimize your website speed by improving loading time, cleaning databases, optimizing images, and enhancing overall performance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Our Plans</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">Choose Your Plan</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <div key={i} className={`relative bg-white rounded-2xl border ${plan.popular ? 'border-orange-500 shadow-xl shadow-orange-100' : 'border-slate-200 shadow-sm'} p-8 hover:shadow-lg transition-all`}>
                {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-600 text-white px-4 py-1 rounded-full text-xs font-semibold">Most Popular</div>}
                <h3 className="text-xl font-bold text-slate-900 mb-6">{plan.name}</h3>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={onOpenConsultation} className={`w-full py-3 rounded-xl font-semibold transition-all ${plan.popular ? 'bg-orange-600 hover:bg-orange-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}>Get Quote</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Needs */}
      <section className="py-16 bg-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Who Needs Website Maintenance?</h2>
          <p className="text-slate-600 mb-8">Website maintenance is important for:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {whoNeeds.map((item, i) => (
              <span key={i} className="inline-flex items-center gap-2 bg-white border border-orange-200 text-slate-700 px-5 py-2.5 rounded-full text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-orange-600" /> {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {maintenanceServices.map((s, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-orange-200 transition-all group">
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
                <button onClick={onOpenConsultation} className="mt-6 w-full py-2.5 rounded-xl font-semibold bg-slate-100 hover:bg-orange-100 text-slate-700 hover:text-orange-700 transition-all text-sm">
                  GET QUOTE
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Server className="w-10 h-10 text-orange-200 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Keep Your Website Running Smoothly</h2>
          <p className="text-orange-100 text-lg mb-8">Focus on your business growth while we take care of your website maintenance.</p>
          <button onClick={onOpenConsultation} className="inline-flex items-center gap-2 bg-white text-orange-600 hover:bg-orange-50 px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg">
            Get Free Consultation <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
};
