import React, { useState } from 'react';
import { Receipt, ShoppingCart, Users, BarChart3, Cloud, Shield, CreditCard, Package, Smartphone, CheckCircle2, ArrowRight, ChevronDown, ChevronUp, Zap, Award, Headphones, DollarSign } from 'lucide-react';

interface RetailPosPageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
}

export const RetailPosPage: React.FC<RetailPosPageProps> = ({ onNavigate, onOpenConsultation }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const keyHighlights = [
    { icon: ShoppingCart, title: 'Comprehensive Retail Management' },
    { icon: Zap, title: 'Customizable to Your Business' },
    { icon: Award, title: 'Growth-Focused Technology Partner' },
  ];

  const whatWeServe = [
    { icon: Package, text: 'All-in-One Technology Partner – From websites to mobile apps, we handle it all.' },
    { icon: ShoppingCart, text: 'Retail Expertise – Our POS is designed specifically for retail and small businesses.' },
    { icon: Zap, text: 'Customization Options – We tailor software based on your workflow.' },
    { icon: Headphones, text: '24/7 Support – Friendly, responsive technical team always ready to assist.' },
    { icon: DollarSign, text: 'Affordable Pricing – Flexible plans for startups, SMEs, and large retailers.' },
  ];

  const features = [
    { icon: Receipt, title: 'Quick & Easy Billing', items: ['Generate invoices instant', 'Accept multiple payment modes (cash, card, UPI, wallets)', 'Print or share digital receipts'] },
    { icon: Users, title: 'Customer Management', items: ['Maintain customer purchase history', 'Loyalty programs & discounts', 'SMS and email marketing integration'] },
    { icon: BarChart3, title: 'Smart Analytics', items: ['Sales & profit reports', 'Tax summaries & daily performance overview', 'Export reports in Excel or PDF'] },
    { icon: Cloud, title: 'Cloud-Based & Secure', items: ['Access from anywhere, anytime', 'Multi-user role-based access', 'Automatic cloud backups'] },
  ];

  const faqs = [
    { q: 'What is Retail POS Software?', a: 'Retail POS Software is a smart billing and inventory management system that automates your daily store operations. It helps you generate bills quickly, track stock, manage customers, and analyze sales performance – all from one easy-to-use dashboard.' },
    { q: 'Can I access it from anywhere?', a: 'Yes! Our Retail POS Software is cloud-based, allowing you to manage billing, inventory, and reports from any device, anywhere, anytime – whether you\'re in-store or on the go.' },
    { q: 'Is my data safe?', a: 'Absolutely. We use secure cloud servers with data encryption and backups, ensuring your business data stays protected. The interface is user-friendly and requires minimal training, making it simple for anyone to use.' },
  ];

  return (
    <div className="pt-28 lg:pt-32">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-emerald-50 via-green-50 to-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-72 h-72 bg-emerald-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Receipt className="w-4 h-4" /> Retail POS Software
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Transform Your <span className="text-emerald-600">Retail Business</span> with Us
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Our Retail POS Software is built to make your store management faster, easier, and more profitable. Whether you're running a single shop or multiple outlets, our system helps you streamline billing, track inventory, manage customers, and monitor sales in real-time – all from one powerful dashboard.
            </p>
            <button onClick={onOpenConsultation} className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-emerald-600/25">
              Enquiry Now <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Key Highlights</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {keyHighlights.map((h, i) => (
              <div key={i} className="text-center p-8 bg-emerald-50 rounded-2xl">
                <div className="w-16 h-16 bg-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-5">
                  <h.icon className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{h.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Serve */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">What We Serve</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">Why Choose Us</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {whatWeServe.map((item, i) => (
              <div key={i} className="flex items-start gap-4 bg-white rounded-xl p-5 border border-slate-200 hover:shadow-md transition-all">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-emerald-600" />
                </div>
                <p className="text-slate-700 font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Features</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">Key Features of Our Retail POS Software</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-emerald-200 transition-all group">
                <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition-colors">
                  <f.icon className="w-7 h-7 text-emerald-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{f.title}</h3>
                <ul className="space-y-2">
                  {f.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">FAQ</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-slate-900">{faq.q}</span>
                  {openFaq === i ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6">
                    <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-emerald-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Smartphone className="w-10 h-10 text-emerald-200 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Ready to Transform Your Retail Business?</h2>
          <p className="text-emerald-100 text-lg mb-8">Get started with our powerful POS software and streamline your store operations today.</p>
          <button onClick={onOpenConsultation} className="inline-flex items-center gap-2 bg-white text-emerald-600 hover:bg-emerald-50 px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg">
            Get Free Consultation <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
};
