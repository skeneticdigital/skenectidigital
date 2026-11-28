import React, { useEffect, useState } from 'react';
import { X, Send, CheckCircle2, AlertCircle, Loader2, BadgeCheck } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';
import { COMPANY_DETAILS } from '../data/companyData';
import {
  CRM_PACKAGES,
  SERVICE_PACKAGE_OPTIONS,
  buildWhatsAppEnquiryUrl,
} from '../data/pricingData';

export interface EnquiryContext {
  service: string;
  packageName?: string;
  billingPreference?: 'Monthly' | 'Annual';
  setupFee?: string;
  subscriptionAmount?: string;
  usersCount?: string;
}

interface EnquiryModalProps {
  enquiry: EnquiryContext | null;
  onClose: () => void;
}

const SERVICE_NAMES = Object.keys(SERVICE_PACKAGE_OPTIONS);

function getCrmPricingMeta(packageName: string, billing: 'Monthly' | 'Annual') {
  const lower = packageName.toLowerCase();
  const matched =
    CRM_PACKAGES.find((p) => lower.includes(p.id)) ||
    CRM_PACKAGES.find((p) => lower.includes(p.name.toLowerCase()));

  if (!matched) {
    return {
      setupFee: '₹15,000',
      subscriptionAmount: billing === 'Annual' ? 'Annual Plan (TBD)' : 'Monthly Plan (TBD)',
      defaultUsers: 'Up to 10 Users',
    };
  }

  return {
    setupFee: matched.setupFee,
    subscriptionAmount: billing === 'Annual' ? matched.annualPrice : matched.monthlyPrice,
    defaultUsers: matched.defaultUsers,
  };
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({ enquiry, onClose }) => {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Website Development');
  const [packageName, setPackageName] = useState('');
  const [billingPreference, setBillingPreference] = useState<'Monthly' | 'Annual'>('Monthly');
  const [usersCount, setUsersCount] = useState('Up to 10 Users');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isCrm = service === 'CRM Software';

  // Sync form when modal opens with a new enquiry context
  useEffect(() => {
    if (!enquiry) return;
    const requested = enquiry.service === 'CRM Services' ? 'CRM Software' : enquiry.service;
    const matchedService = SERVICE_NAMES.includes(requested)
      ? requested
      : 'General Consultation';
    const availablePackages = SERVICE_PACKAGE_OPTIONS[matchedService] || [];
    const defaultPkg =
      enquiry.packageName && enquiry.packageName.trim()
        ? enquiry.packageName
        : availablePackages[0] || '';

    const initialBilling = enquiry.billingPreference || 'Monthly';
    setService(matchedService);
    setPackageName(defaultPkg);
    setBillingPreference(initialBilling);

    if (matchedService === 'CRM Software') {
      const meta = getCrmPricingMeta(defaultPkg, initialBilling);
      setUsersCount(enquiry.usersCount || meta.defaultUsers);
    }

    setErrors({});
    setServerError(null);
    setIsSubmitted(false);
  }, [enquiry]);

  // Close on Escape key
  useEffect(() => {
    if (!enquiry) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [enquiry, onClose]);

  if (!enquiry) return null;

  const packageOptions = SERVICE_PACKAGE_OPTIONS[service] || [];
  const hasCustomSelectedPackage =
    Boolean(packageName) && !packageOptions.includes(packageName);

  const crmMeta = isCrm ? getCrmPricingMeta(packageName, billingPreference) : null;

  const handleServiceChange = (newService: string) => {
    setService(newService);
    const nextPackages = SERVICE_PACKAGE_OPTIONS[newService] || [];
    const nextPkg = nextPackages[0] || '';
    setPackageName(nextPkg);
    if (newService === 'CRM Software') {
      const meta = getCrmPricingMeta(nextPkg, billingPreference);
      setUsersCount(meta.defaultUsers);
    }
    if (errors.service) setErrors((prev) => ({ ...prev, service: '' }));
  };

  const handlePackageChange = (nextPkg: string) => {
    setPackageName(nextPkg);
    if (isCrm) {
      const meta = getCrmPricingMeta(nextPkg, billingPreference);
      setUsersCount(meta.defaultUsers);
    }
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (isCrm && (!businessName.trim() || businessName.trim().length < 2)) {
      nextErrors.businessName = 'Please enter your business or company name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (!phone.trim() || digits.length < 8 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!service.trim()) {
      nextErrors.service = 'Please select a service.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please share a brief overview of your requirements (min 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;

    setIsSubmitting(true);

    const targetWaUrl = buildWhatsAppEnquiryUrl(service, packageName, {
      name: name.trim() || undefined,
      businessName: isCrm && businessName.trim() ? businessName.trim() : undefined,
      phone: phone.trim() || undefined,
      email: email.trim() || undefined,
      billingPreference: isCrm ? billingPreference : undefined,
      setupFee: isCrm && crmMeta ? crmMeta.setupFee : undefined,
      subscriptionAmount: isCrm && crmMeta ? crmMeta.subscriptionAmount : undefined,
      usersCount: isCrm ? usersCount : undefined,
      message: message.trim() || undefined,
    });

    try {
      try {
        const response = await fetch('/api/enquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            businessName: isCrm ? businessName.trim() : undefined,
            phone: phone.trim(),
            email: email.trim(),
            service,
            packageName,
            billingPreference: isCrm ? billingPreference : undefined,
            setupFee: isCrm && crmMeta ? crmMeta.setupFee : undefined,
            subscriptionAmount: isCrm && crmMeta ? crmMeta.subscriptionAmount : undefined,
            usersCount: isCrm ? usersCount : undefined,
            message: message.trim(),
            source: isCrm ? 'CRM Software Pricing Modal' : 'Package Enquiry Modal',
            website: honeypot,
          }),
        });

        const data = (await response.json().catch(() => ({}))) as {
          ok?: boolean;
          error?: string;
          fieldErrors?: Record<string, string>;
        };

        if (response.ok && data?.ok) {
          setIsSubmitted(true);
          window.open(targetWaUrl, '_blank');
          return;
        } else if (data?.fieldErrors) {
          setErrors((prev) => ({ ...prev, ...data.fieldErrors }));
          setServerError(
            data.error ||
              'Please correct the highlighted errors and try again.'
          );
          return;
        }
      } catch (apiErr) {
        console.warn('API submission failed, falling back to direct WhatsApp:', apiErr);
      }

      setIsSubmitted(true);
      window.open(targetWaUrl, '_blank');
    } catch {
      setServerError(
        'Network error while sending your enquiry. Please check your connection or enquire directly on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppEnquiryUrl(service, packageName, {
    name: name.trim() || undefined,
    businessName: isCrm && businessName.trim() ? businessName.trim() : undefined,
    phone: phone.trim() || undefined,
    email: email.trim() || undefined,
    billingPreference: isCrm ? billingPreference : undefined,
    setupFee: isCrm && crmMeta ? crmMeta.setupFee : undefined,
    subscriptionAmount: isCrm && crmMeta ? crmMeta.subscriptionAmount : undefined,
    usersCount: isCrm ? usersCount : undefined,
    message: message.trim() || undefined,
  });

  const handleResetAndClose = () => {
    setName('');
    setBusinessName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrors({});
    setServerError(null);
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div className="relative w-full max-w-xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden my-auto">
        {/* Top Accent Bar */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5 sm:px-8 text-white flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-100 mb-1">
              <BadgeCheck size={13} />
              <span>{isCrm ? 'CRM Plan Enquiry' : 'Service & Package Enquiry'}</span>
            </div>
            <h3 id="enquiry-modal-title" className="font-display font-bold text-xl sm:text-2xl">
              {isCrm ? 'Get Started with Skenetic CRM' : 'Get Started with Skenetic Digital'}
            </h3>
            {packageName && (
              <p className="text-xs sm:text-sm text-blue-100 mt-1">
                Selected: <span className="font-semibold text-white">{service}</span> — {packageName}
                {isCrm ? ` (${billingPreference})` : ''}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry form"
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer shrink-0"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 sm:p-8 max-h-[82vh] overflow-y-auto">
          {isSubmitted ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={36} />
              </div>
              <h4 className="font-display font-bold text-2xl text-slate-900">
                Enquiry Submitted Successfully!
              </h4>
              <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-slate-900">{name}</span>. Your enquiry for{' '}
                <span className="font-semibold text-blue-600">
                  {service} {packageName ? `(${packageName})` : ''}
                </span>{' '}
                has been delivered to <span className="font-medium">{COMPANY_DETAILS.email}</span>. Our team will reach out to you shortly.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1ebe5d] transition-colors"
                >
                  <WhatsAppIcon size={17} />
                  <span>Also Chat on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              {/* Honeypot field hidden from users */}
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              {/* CRM Live Pricing Summary Banner */}
              {isCrm && crmMeta && (
                <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 block">One-Time Setup Fee</span>
                    <span className="font-bold text-slate-900 text-sm">{crmMeta.setupFee}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Billing Preference</span>
                    <span className="font-bold text-blue-700 text-sm">{billingPreference}</span>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-slate-500 block">Subscription</span>
                    <span className="font-bold text-blue-700 text-sm">{crmMeta.subscriptionAmount}</span>
                  </div>
                </div>
              )}

              {serverError && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-start gap-2.5">
                  <AlertCircle size={17} className="shrink-0 mt-0.5 text-rose-600" />
                  <div className="flex-1">
                    <p className="font-medium">{serverError}</p>
                  </div>
                </div>
              )}

              {/* Name & Business Name (for CRM) */}
              <div className={isCrm ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : ''}>
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Customer Name <span className="text-blue-600">*</span>
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                    }}
                    placeholder="Enter your full name"
                    className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                      errors.name
                        ? 'border-rose-400 focus:ring-rose-200 bg-rose-50'
                        : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200 focus:bg-white'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle size={13} />
                      {errors.name}
                    </p>
                  )}
                </div>

                {isCrm && (
                  <div>
                    <label htmlFor="modal-business" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Business Name <span className="text-blue-600">*</span>
                    </label>
                    <input
                      id="modal-business"
                      type="text"
                      value={businessName}
                      onChange={(e) => {
                        setBusinessName(e.target.value);
                        if (errors.businessName) setErrors((p) => ({ ...p, businessName: '' }));
                      }}
                      placeholder="Your company / firm name"
                      className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.businessName
                          ? 'border-rose-400 focus:ring-rose-200 bg-rose-50'
                          : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200 focus:bg-white'
                      }`}
                    />
                    {errors.businessName && (
                      <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle size={13} />
                        {errors.businessName}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Phone Number <span className="text-blue-600">*</span>
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                    }}
                    placeholder="+91 98765 43210"
                    className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                      errors.phone
                        ? 'border-rose-400 focus:ring-rose-200 bg-rose-50'
                        : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200 focus:bg-white'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle size={13} />
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="modal-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Email Address <span className="text-blue-600">*</span>
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                    }}
                    placeholder="you@business.com"
                    className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                      errors.email
                        ? 'border-rose-400 focus:ring-rose-200 bg-rose-50'
                        : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200 focus:bg-white'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle size={13} />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Service & Package */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-service" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Selected Service <span className="text-blue-600">*</span>
                  </label>
                  <select
                    id="modal-service"
                    value={service}
                    onChange={(e) => handleServiceChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:bg-white transition-all cursor-pointer"
                  >
                    {SERVICE_NAMES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="modal-package" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    {isCrm ? 'Selected CRM Package' : 'Selected Package'}
                  </label>
                  <select
                    id="modal-package"
                    value={packageName}
                    onChange={(e) => handlePackageChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-blue-50/70 border border-blue-200 text-sm font-medium text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:bg-white transition-all cursor-pointer"
                  >
                    {hasCustomSelectedPackage && (
                      <option value={packageName}>{packageName}</option>
                    )}
                    {packageOptions.map((pkg) => (
                      <option key={pkg} value={pkg}>
                        {pkg}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* CRM-Specific: Billing Preference & Number of Users */}
              {isCrm && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="modal-billing" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Billing Preference
                    </label>
                    <select
                      id="modal-billing"
                      value={billingPreference}
                      onChange={(e) => setBillingPreference(e.target.value as 'Monthly' | 'Annual')}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="Monthly">Monthly Subscription</option>
                      <option value="Annual">Annual Subscription</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="modal-users" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Number of Users
                    </label>
                    <select
                      id="modal-users"
                      value={usersCount}
                      onChange={(e) => setUsersCount(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="Up to 3 Users">Up to 3 Users (Starter)</option>
                      <option value="Up to 10 Users">Up to 10 Users (Growth)</option>
                      <option value="Up to 25 Users">Up to 25 Users (Enterprise)</option>
                      <option value="25+ Users (Add-on Users)">25+ Users (Add-on at ₹500/user/mo)</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Message / Additional Requirements */}
              <div>
                <label htmlFor="modal-message" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  {isCrm ? 'Additional Requirements' : 'Message / Requirements'}{' '}
                  <span className="text-blue-600">*</span>
                </label>
                <textarea
                  id="modal-message"
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((p) => ({ ...p, message: '' }));
                  }}
                  placeholder={
                    isCrm
                      ? 'Share your workflow, lead sources, WhatsApp/email integration needs, or preferred demo slot...'
                      : 'Share your business type, goals, preferred timeline, or any specific features needed...'
                  }
                  className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all resize-y ${
                    errors.message
                      ? 'border-rose-400 focus:ring-rose-200 bg-rose-50'
                      : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200 focus:bg-white'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                    <AlertCircle size={13} />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit + WhatsApp Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed shadow-md shadow-blue-200 transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Sending Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Enquiry</span>
                      <Send size={15} />
                    </>
                  )}
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1ebe5d] shadow-md shadow-green-200 transition-all whitespace-nowrap"
                >
                  <WhatsAppIcon size={17} />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>

              <p className="text-[11px] text-center text-slate-400">
                Enquiries are sent directly to {COMPANY_DETAILS.email} · WhatsApp: +91 9080917850
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
