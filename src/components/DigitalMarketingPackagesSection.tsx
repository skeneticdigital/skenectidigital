import React from 'react';
import { CheckCircle2, ArrowRight, BadgeCheck, Info, IndianRupee } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';
import { DIGITAL_MARKETING_PACKAGES, buildWhatsAppEnquiryUrl, type DigitalMarketingPackage } from '../data/pricingData';

interface DigitalMarketingPackagesSectionProps {
  serviceName: string;
  accent?: 'blue' | 'purple';
  onEnquirePackage: (service: string, packageName: string) => void;
  packages?: DigitalMarketingPackage[];
  eyebrow?: string;
  heading?: string;
  description?: string;
  showAdNotice?: boolean;
}

export const DigitalMarketingPackagesSection: React.FC<DigitalMarketingPackagesSectionProps> = ({
  serviceName,
  accent = 'blue',
  onEnquirePackage,
  packages = DIGITAL_MARKETING_PACKAGES,
  eyebrow = 'Digital Marketing Packages',
  heading = 'Transparent Digital Marketing Plans with Clear Budget Allocation',
  description = 'Choose a package tailored to your brand stage — every rupee is accounted for across creative posters, reels, paid promotion, and strategy consultation.',
  showAdNotice = true,
}) => {
  const isPurple = accent === 'purple';

  return (
    <section id="digital-marketing-packages" className="py-20 bg-slate-50 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span
            className={`font-semibold text-sm uppercase tracking-wider ${
              isPurple ? 'text-purple-600' : 'text-blue-600'
            }`}
          >
            {eyebrow}
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3 mb-4">
            {heading}
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            {description}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => {
            const fullPkgLabel = `${pkg.name} (${pkg.price})`;
            const whatsappHref = buildWhatsAppEnquiryUrl(serviceName, fullPkgLabel);

            const borderClasses = pkg.isPremium
              ? 'border-slate-900 bg-gradient-to-b from-slate-900 to-slate-800 text-white shadow-2xl'
              : pkg.highlighted
              ? isPurple
                ? 'border-purple-500 bg-white shadow-xl shadow-purple-100 ring-1 ring-purple-500/20'
                : 'border-blue-500 bg-white shadow-xl shadow-blue-100 ring-1 ring-blue-500/20'
              : 'border-slate-200 bg-white shadow-sm';

            return (
              <div
                key={pkg.id}
                className={`relative rounded-3xl border p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${borderClasses}`}
              >
                {pkg.badge && (
                  <div
                    className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold tracking-wide uppercase inline-flex items-center gap-1.5 shadow-md ${
                      pkg.isPremium
                        ? 'bg-amber-400 text-slate-950'
                        : isPurple
                        ? 'bg-purple-600 text-white'
                        : 'bg-blue-600 text-white'
                    }`}
                  >
                    <BadgeCheck size={12} />
                    <span>{pkg.badge}</span>
                  </div>
                )}

                <div>
                  {/* Header */}
                  <div className="mb-6">
                    <h3
                      className={`text-xl font-bold ${
                        pkg.isPremium ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {pkg.name}
                    </h3>
                    <p
                      className={`text-sm mt-1 ${
                        pkg.isPremium ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {pkg.tagline}
                    </p>
                    <div className="mt-5 flex items-baseline gap-1.5">
                      <span
                        className={`text-4xl font-extrabold tracking-tight ${
                          pkg.isPremium
                            ? 'text-white'
                            : isPurple
                            ? 'text-purple-600'
                            : 'text-blue-600'
                        }`}
                      >
                        {pkg.price}
                      </span>
                      <span
                        className={`text-sm font-medium ${
                          pkg.isPremium ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        / package
                      </span>
                    </div>
                  </div>

                  {/* Included Deliverables */}
                  <div
                    className={`pt-5 border-t ${
                      pkg.isPremium ? 'border-white/15' : 'border-slate-100'
                    }`}
                  >
                    <p
                      className={`text-xs font-bold uppercase tracking-wider mb-3.5 ${
                        pkg.isPremium ? 'text-amber-300' : 'text-slate-400'
                      }`}
                    >
                      What&apos;s Included
                    </p>
                    <ul className="space-y-2.5">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              pkg.isPremium
                                ? 'text-amber-400'
                                : isPurple
                                ? 'text-purple-600'
                                : 'text-blue-600'
                            }`}
                          />
                          <span className={pkg.isPremium ? 'text-slate-100' : 'text-slate-700'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Budget Allocation Breakdown */}
                  {pkg.budgetAllocation && pkg.budgetAllocation.length > 0 && (
                  <div
                    className={`mt-6 p-4 rounded-2xl border ${
                      pkg.isPremium
                        ? 'bg-white/5 border-white/15'
                        : 'bg-slate-50 border-slate-200/80'
                    }`}
                  >
                    <p
                      className={`text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5 ${
                        pkg.isPremium ? 'text-blue-300' : 'text-slate-700'
                      }`}
                    >
                      <IndianRupee size={13} />
                      <span>Budget Allocation</span>
                    </p>
                    <div className="space-y-2">
                      {pkg.budgetAllocation.map((row, idx) => (
                        <div
                          key={idx}
                          className="flex items-start justify-between gap-2 text-xs sm:text-[13px]"
                        >
                          <div>
                            <span
                              className={
                                pkg.isPremium
                                  ? 'text-slate-200 font-medium'
                                  : 'text-slate-700 font-medium'
                              }
                            >
                              {row.label}
                            </span>
                            {row.detail && (
                              <span
                                className={`block text-[11px] ${
                                  pkg.isPremium ? 'text-slate-400' : 'text-slate-500'
                                }`}
                              >
                                ({row.detail})
                              </span>
                            )}
                          </div>
                          <span
                            className={`font-bold shrink-0 ${
                              pkg.isPremium ? 'text-white' : 'text-slate-900'
                            }`}
                          >
                            {row.amount}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="mt-7 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onEnquirePackage(serviceName, fullPkgLabel)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      pkg.isPremium
                        ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-lg shadow-amber-400/20'
                        : pkg.highlighted
                        ? isPurple
                          ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/25'
                          : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25'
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
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ad Spend Transparency Notice */}
        {showAdNotice && (
        <div className="mt-10 max-w-3xl mx-auto p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 flex items-start gap-3 shadow-sm">
          <Info size={18} className="text-blue-600 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            <span className="font-semibold text-slate-900">Transparent Ad Spend Policy:</span>{' '}
            Each package clearly lists the included Paid Promotion allocation above. Any additional custom advertising budget / ad spend requested beyond the package allocation is separate and paid directly by the client to Meta/Google platforms.
          </p>
        </div>
        )}
      </div>
    </section>
  );
};
