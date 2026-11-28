import React, { useEffect, useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from '../components/BrandIcons';
import { COMPANY_DETAILS } from '../data/companyData';
import {
  SERVICE_PACKAGE_OPTIONS,
  buildWhatsAppEnquiryUrl,
} from '../data/pricingData';

interface ContactPageProps {
  initialSubject?: string;
  onNavigate: (page: string) => void;
}

const SERVICE_LIST = Object.keys(SERVICE_PACKAGE_OPTIONS);

export const ContactPage: React.FC<ContactPageProps> = ({ initialSubject }) => {
  const defaultService =
    initialSubject && SERVICE_LIST.includes(initialSubject)
      ? initialSubject
      : 'Website Development';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: defaultService,
    packageName: SERVICE_PACKAGE_OPTIONS[defaultService]?.[0] || '',
    message: '',
    website: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (initialSubject && SERVICE_LIST.includes(initialSubject)) {
      setFormData((prev) => ({
        ...prev,
        service: initialSubject,
        packageName: SERVICE_PACKAGE_OPTIONS[initialSubject]?.[0] || '',
      }));
    }
  }, [initialSubject]);

  const availablePackages = SERVICE_PACKAGE_OPTIONS[formData.service] || [];

  const validate = () => {
    const errs: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      errs.fullName = 'Please enter your full name.';
    } else if (formData.fullName.trim().length < 2) {
      errs.fullName = 'Full name must be at least 2 characters.';
    }

    if (!formData.email.trim()) {
      errs.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email address.';
    }

    const digits = formData.phone.trim().replace(/\D/g, '');
    if (!formData.phone.trim()) {
      errs.phone = 'Please enter your phone number.';
    } else if (digits.length < 8 || digits.length > 15) {
      errs.phone = 'Please enter a valid phone number (8 to 15 digits).';
    }

    if (!formData.message.trim()) {
      errs.message = 'Please provide project details or your query.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Please share at least a short 10-character description.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const waUrl = buildWhatsAppEnquiryUrl(formData.service, formData.packageName, {
        name: formData.fullName.trim() || undefined,
        phone: formData.phone.trim() || undefined,
        email: formData.email.trim() || undefined,
        message: formData.message.trim() || undefined,
      });

      try {
        const response = await fetch('/api/enquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.fullName.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            service: formData.service,
            packageName: formData.packageName,
            message: formData.message.trim(),
            source: 'Contact Us Page',
            website: formData.website,
          }),
        });

        const data = (await response.json().catch(() => ({}))) as {
          ok?: boolean;
          error?: string;
          fieldErrors?: Record<string, string>;
        };

        if (response.ok && data?.ok) {
          setIsSubmitted(true);
          window.open(waUrl, '_blank');
          return;
        } else if (data?.fieldErrors) {
          setErrors((prev) => ({
            ...prev,
            fullName: data.fieldErrors?.name || prev.fullName,
            email: data.fieldErrors?.email || prev.email,
            phone: data.fieldErrors?.phone || prev.phone,
            message: data.fieldErrors?.message || prev.message,
          }));
          setServerError(data.error || 'Please correct the highlighted errors and try again.');
          return;
        }
      } catch (apiErr) {
        console.warn('API submission failed, falling back to direct WhatsApp:', apiErr);
      }

      setIsSubmitted(true);
      window.open(waUrl, '_blank');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        service: 'Website Development',
        packageName: SERVICE_PACKAGE_OPTIONS['Website Development']?.[0] || '',
        message: '',
        website: '',
      });
    } catch {
      setServerError(
        'Network error while sending your message. Please check your connection or enquire directly via WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === 'service') {
      const nextPackages = SERVICE_PACKAGE_OPTIONS[value] || [];
      setFormData((prev) => ({
        ...prev,
        service: value,
        packageName: nextPackages[0] || '',
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const whatsappUrl = buildWhatsAppEnquiryUrl(formData.service, formData.packageName, {
    name: formData.fullName.trim() || undefined,
    phone: formData.phone.trim() || undefined,
    email: formData.email.trim() || undefined,
    message: formData.message.trim() || undefined,
  });

  return (
    <div className="pt-24 lg:pt-32 pb-20 bg-white text-slate-900">
      {/* HERO BANNER */}
      <section className="relative py-16 lg:py-20 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight">
            Level Up Your Business — Talk to Our Tech Team Today
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal">
            Start the conversation — together, we build the future. Reach out for website packages, AMC plans, SEO, digital marketing, mobile apps, or Retail POS demos.
          </p>
        </div>
      </section>

      {/* CONTACT INFORMATION & FORM GRID */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Contact Info */}
            <div className="lg:col-span-5 flex flex-col gap-6 contact-info">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                  Direct Inquiries
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mt-1">
                  Get in Touch with Our Engineers
                </h2>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed font-normal">
                  We respond promptly to all business queries and technical discussions.
                </p>
              </div>

              {/* Phone Card */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 transition-colors shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-slate-900 text-base">
                      Direct Phone Support
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">Mon–Sat, 9:00 AM – 7:00 PM IST</p>
                    <div className="mt-3 flex flex-col gap-1.5">
                      {COMPANY_DETAILS.phones.map((phone, idx) => (
                        <a
                          key={idx}
                          href={`tel:${phone.raw}`}
                          className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 transition-colors shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-slate-900 text-base">
                      Official Email
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">General &amp; Package Enquiries</p>
                    <div className="mt-3">
                      <a
                        href={`mailto:${COMPANY_DETAILS.email}`}
                        className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors break-all"
                      >
                        {COMPANY_DETAILS.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Location Card */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 transition-colors shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-slate-900 text-base">
                      Office Location
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">Corporate Office</p>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2 font-normal">
                      137/24 Bhagavathi Bhavanam,
                      <br />
                      SBI Opposite,
                      <br />
                      Srivilliputtur – 626125.
                    </p>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <h3 className="font-display font-semibold text-slate-900 text-sm mb-3">
                  Connect on Social Media
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={COMPANY_DETAILS.socials.facebook}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 hover:text-white hover:bg-[#1877F2] hover:border-[#1877F2] transition-all shadow-sm"
                  >
                    <FacebookIcon size={15} />
                    <span>Facebook</span>
                  </a>
                  <a
                    href={COMPANY_DETAILS.socials.instagram}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 hover:text-white hover:bg-[#E1306C] hover:border-[#E1306C] transition-all shadow-sm"
                  >
                    <InstagramIcon size={15} />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={COMPANY_DETAILS.socials.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 hover:text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] transition-all shadow-sm"
                  >
                    <LinkedInIcon size={15} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-7">
              <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm">
                <div className="mb-6">
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
                    Send Us a Message
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Fill out the form below — enquiries are delivered directly to{' '}
                    <span className="font-medium text-slate-700">{COMPANY_DETAILS.email}</span>.
                  </p>
                </div>

                {isSubmitted ? (
                  <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                      <CheckCircle2 size={32} />
                    </div>
                    <h4 className="font-display font-bold text-xl text-slate-900">
                      Message Sent Successfully!
                    </h4>
                    <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto leading-relaxed">
                      Thank you for contacting Skenetic Digital. Your enquiry has been sent to{' '}
                      {COMPANY_DETAILS.email}, and our team will reach out to you shortly.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-6 px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                    {/* Honeypot field */}
                    <input
                      type="text"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                    />

                    {serverError && (
                      <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-start gap-2.5">
                        <AlertCircle size={18} className="shrink-0 mt-0.5 text-rose-600" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Customer Name <span className="text-blue-600">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Anand Kumar"
                        className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                          errors.fullName
                            ? 'border-rose-400 focus:ring-rose-300 bg-rose-50'
                            : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200 focus:bg-white'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle size={13} />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                        >
                          Phone Number <span className="text-blue-600">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                            errors.phone
                              ? 'border-rose-400 focus:ring-rose-300 bg-rose-50'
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
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                        >
                          Email Address <span className="text-blue-600">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@company.com"
                          className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                            errors.email
                              ? 'border-rose-400 focus:ring-rose-300 bg-rose-50'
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

                    {/* Selected Service & Package */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="service"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                        >
                          Selected Service
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:bg-white transition-all cursor-pointer"
                        >
                          {SERVICE_LIST.map((serviceName) => (
                            <option key={serviceName} value={serviceName}>
                              {serviceName}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="packageName"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                        >
                          Selected Package
                        </label>
                        <select
                          id="packageName"
                          name="packageName"
                          value={formData.packageName}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:bg-white transition-all cursor-pointer"
                        >
                          {availablePackages.map((pkg) => (
                            <option key={pkg} value={pkg}>
                              {pkg}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Message / Requirements <span className="text-blue-600">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your requirements, project timeline, or existing business challenges..."
                        className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all resize-y ${
                          errors.message
                            ? 'border-rose-400 focus:ring-rose-300 bg-rose-50'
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

                    {/* Submit & WhatsApp */}
                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed shadow-md shadow-blue-200 transition-all cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            <span>Submitting Inquiry...</span>
                          </>
                        ) : (
                          <span>Submit Enquiry</span>
                        )}
                      </button>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1ebe5d] shadow-md shadow-green-200 transition-all whitespace-nowrap"
                      >
                        <WhatsAppIcon size={18} />
                        <span>WhatsApp Enquiry</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GOOGLE MAPS LOCATION */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
              Visit Skenetic Digital in Srivilliputtur
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              137/24 Bhagavathi Bhavanam, SBI Opposite, Srivilliputtur – 626125.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg relative bg-slate-50 aspect-[16/8] sm:aspect-[21/9]">
            <iframe
              title="Skenetic Digital Srivilliputtur Location"
              src="https://maps.google.com/maps?q=Skenetic+digital,+Bhagavathi+bhavanam,+137%2F24,+Mangapuram,+Srivilliputhur,+Tamil+Nadu+626125&t=&z=17&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
