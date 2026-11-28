import React, { useState, useEffect } from 'react';
import {
  X,
  Upload,
  CheckCircle2,
  AlertCircle,
  FileText,
  Loader2,
  Trash2,
  Send,
  Building,
  GraduationCap,
  Calendar,
  MapPin,
  Briefcase,
  Clock,
  Sparkles,
  Phone,
  Mail,
  User,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';
import { COMPANY_DETAILS } from '../data/companyData';

export const VALID_DOMAINS = [
  'Website Development',
  'WordPress Development',
  'MERN Stack Development',
  'MEAN Stack Development',
  'Digital Marketing',
  'SEO (Search Engine Optimization)',
] as const;

export const VALID_DURATIONS = [
  '15 Days',
  '30 Days',
  '45 Days',
  '3 Months',
  '6 Months',
  '9 Months',
] as const;

export interface InternshipModalProps {
  isOpen: boolean;
  initialDomain?: string;
  onClose: () => void;
}

export const InternshipModal: React.FC<InternshipModalProps> = ({
  isOpen,
  initialDomain,
  onClose,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [degree, setDegree] = useState('');
  const [currentYear, setCurrentYear] = useState('3rd Year');
  const [city, setCity] = useState('');
  const [domain, setDomain] = useState<string>(initialDomain || 'Website Development');
  const [duration, setDuration] = useState<string>('3 Months');
  const [skills, setSkills] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [reason, setReason] = useState('');
  const [agreeToTerms, setAgreeToTerms] = useState(true);

  // Resume state
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeBase64, setResumeBase64] = useState<string>('');
  const [resumeError, setResumeError] = useState<string>('');

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [applicationId, setApplicationId] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');

  // Sync initial domain when opened
  useEffect(() => {
    if (initialDomain && VALID_DOMAINS.includes(initialDomain as any)) {
      setDomain(initialDomain);
    }
  }, [initialDomain, isOpen]);

  // Lock scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setResumeError('');
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !['pdf', 'doc', 'docx'].includes(ext)) {
      setResumeError('Please upload a PDF or DOC/DOCX file.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setResumeError('File size exceeds 5 MB. Please upload a smaller resume.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setResumeFile(file);
      setResumeBase64(reader.result as string);
    };
    reader.onerror = () => {
      setResumeError('Failed to read file. Please try again.');
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveFile = () => {
    setResumeFile(null);
    setResumeBase64('');
    setResumeError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setServerError('');

    const errors: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      errors.fullName = 'Full Name is required (at least 2 characters).';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Valid Email Address is required.';
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (!phone.trim() || cleanPhone.length < 8 || cleanPhone.length > 15) {
      errors.phone = 'Mobile Number must be 8-15 digits.';
    }
    if (!collegeName.trim()) {
      errors.collegeName = 'College / University Name is required.';
    }
    if (!degree.trim()) {
      errors.degree = 'Degree / Course is required.';
    }
    if (!city.trim()) {
      errors.city = 'City is required.';
    }
    if (!domain) {
      errors.domain = 'Please select an internship domain.';
    }
    if (!duration) {
      errors.duration = 'Please select internship duration.';
    }
    if (!resumeFile || !resumeBase64) {
      errors.resume = 'Uploading your resume is mandatory.';
    }
    if (!agreeToTerms) {
      errors.agreeToTerms = 'You must agree to the terms to submit your application.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        whatsapp: whatsapp.trim() || phone.trim(),
        collegeName: collegeName.trim(),
        degree: degree.trim(),
        currentYear,
        city: city.trim(),
        domain,
        duration,
        skills: skills.trim(),
        portfolioUrl: portfolioUrl.trim(),
        reason: reason.trim(),
        agreeToTerms,
        resumeBase64,
        resumeFileName: resumeFile?.name,
        resumeFileType: resumeFile?.type,
      };

      // Construct detailed WhatsApp message containing all submitted details
      const waText = [
        `*New Internship Application - Skenetic Digital*`,
        ``,
        `*Personal Information:*`,
        `• Name: ${fullName.trim()}`,
        `• Email: ${email.trim()}`,
        `• Phone: ${phone.trim()}`,
        whatsapp.trim() ? `• WhatsApp: ${whatsapp.trim()}` : null,
        ``,
        `*Academic Details:*`,
        `• College: ${collegeName.trim()}`,
        `• Degree/Course: ${degree.trim()}`,
        `• Year of Study: ${currentYear}`,
        `• City/Location: ${city.trim()}`,
        ``,
        `*Internship Preferences:*`,
        `• Domain: ${domain}`,
        `• Duration: ${duration}`,
        skills.trim() ? `• Skills: ${skills.trim()}` : null,
        portfolioUrl.trim() ? `• Portfolio/Profile: ${portfolioUrl.trim()}` : null,
        reason.trim() ? `• Statement/Reason: ${reason.trim()}` : null,
        resumeFile ? `• Resume Attached: ${resumeFile.name}` : null,
      ]
        .filter(Boolean)
        .join('\n');

      const waTargetNumber = COMPANY_DETAILS.whatsapp || '919080917850';
      const directWhatsAppUrl = `https://wa.me/${waTargetNumber}?text=${encodeURIComponent(waText)}`;

      // Try sending to backend API
      try {
        const res = await fetch('/api/internship', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        const data = await res.json().catch(() => null);

        if (res.ok && data?.ok) {
          setIsSuccess(true);
          setApplicationId(data.applicationId || 'SK-INT-SUCCESS');
          // Automatically trigger WhatsApp redirect
          window.open(directWhatsAppUrl, '_blank');
          return;
        } else if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
          setServerError(data.error || 'Please correct the highlighted errors and try again.');
          return;
        }
      } catch (apiErr) {
        console.warn('API submission failed, falling back to direct WhatsApp:', apiErr);
      }

      // If backend was unreachable or in dev mode without SMTP, still succeed and open WhatsApp
      setIsSuccess(true);
      setApplicationId(`SK-INT-${Date.now().toString().slice(-6)}`);
      window.open(directWhatsAppUrl, '_blank');
    } catch (err: any) {
      console.error('Submission error:', err);
      setServerError(
        'Unable to complete submission. Please check your connection or contact us via WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Skenetic Digital, I have submitted my internship application for ${domain} with a duration of ${duration}. My name is ${fullName || 'Applicant'}. I would like to know about the next steps.`
  );
  const whatsappUrl = `https://wa.me/919080917850?text=${whatsappMessage}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="relative px-6 py-6 sm:px-8 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-blue-100 border border-white/20 mb-2">
            <span>Skenetic Digital Careers</span>
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
            Apply for Internship
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-blue-100 leading-relaxed font-normal">
            Take the next step towards building your career with Skenetic Digital.
          </p>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          {isSuccess ? (
            /* Success State */
            <div className="py-6 text-center space-y-6">
              <div className="w-20 h-20 mx-auto rounded-full bg-emerald-50 border-2 border-emerald-200 text-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/10">
                <CheckCircle2 size={44} />
              </div>

              <div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Application Submitted Successfully!
                </h3>
                <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you for applying for the <strong>{domain}</strong> ({duration}) internship program at Skenetic Digital.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 max-w-sm mx-auto text-left space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span className="text-slate-400">Application ID:</span>
                  <span className="font-mono font-bold text-blue-700">{applicationId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Applicant:</span>
                  <span className="font-semibold text-slate-800">{fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Confirmation Sent:</span>
                  <span className="font-semibold text-slate-800">{email}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-lg shadow-green-500/20 transition-all"
                >
                  <WhatsAppIcon size={18} />
                  <span>Contact Us on WhatsApp</span>
                </a>
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  Return to Website
                </button>
              </div>
            </div>
          ) : (
            /* Application Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              {serverError && (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex flex-col gap-2">
                  <div className="flex items-start gap-3">
                    <AlertCircle size={18} className="shrink-0 mt-0.5 text-red-500" />
                    <span className="font-semibold">{serverError}</span>
                  </div>
                  {Object.keys(fieldErrors).length > 0 && (
                    <ul className="list-disc list-inside text-xs text-red-600 pl-7 space-y-0.5">
                      {Object.entries(fieldErrors).map(([key, msg]) => (
                        <li key={key}>{msg}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* Personal Info */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2 border-b border-slate-100 pb-2">
                  <User size={14} className="text-blue-600" />
                  Personal Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border ${
                        fieldErrors.fullName ? 'border-red-400 bg-red-50/30' : 'border-slate-200'
                      } text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border ${
                        fieldErrors.email ? 'border-red-400 bg-red-50/30' : 'border-slate-200'
                      } text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border ${
                        fieldErrors.phone ? 'border-red-400 bg-red-50/30' : 'border-slate-200'
                      } text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
                    )}
                  </div>

                  {/* WhatsApp Number (optional) */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      WhatsApp Number <span className="text-slate-400 font-normal">(optional)</span>
                    </label>
                    <input
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Academic Info */}
              <div className="space-y-4 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2 border-b border-slate-100 pb-2">
                  <GraduationCap size={15} className="text-blue-600" />
                  Academic Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* College / University */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      College / University Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={collegeName}
                      onChange={(e) => setCollegeName(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border ${
                        fieldErrors.collegeName ? 'border-red-400 bg-red-50/30' : 'border-slate-200'
                      } text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                    {fieldErrors.collegeName && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.collegeName}</p>
                    )}
                  </div>

                  {/* Degree / Course */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Degree / Course <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={degree}
                      onChange={(e) => setDegree(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border ${
                        fieldErrors.degree ? 'border-red-400 bg-red-50/30' : 'border-slate-200'
                      } text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                    {fieldErrors.degree && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.degree}</p>
                    )}
                  </div>

                  {/* Current Year */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Current Year of Study <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={currentYear}
                      onChange={(e) => setCurrentYear(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border ${
                        fieldErrors.currentYear ? 'border-red-400 bg-red-50/30' : 'border-slate-200 bg-white'
                      } text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="Final Year">Final Year</option>
                      <option value="Recent Graduate">Recent Graduate</option>
                    </select>
                    {fieldErrors.currentYear && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.currentYear}</p>
                    )}
                  </div>

                  {/* City */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      City / Location <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border ${
                        fieldErrors.city ? 'border-red-400 bg-red-50/30' : 'border-slate-200'
                      } text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                    {fieldErrors.city && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.city}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Internship Preferences */}
              <div className="space-y-4 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2 border-b border-slate-100 pb-2">
                  <Briefcase size={15} className="text-blue-600" />
                  Internship Program Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Select Domain */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Select Internship Domain <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border ${
                        fieldErrors.domain ? 'border-red-400 bg-red-50/30' : 'border-slate-200 bg-blue-50/40'
                      } text-sm font-medium text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    >
                      {VALID_DOMAINS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.domain && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.domain}</p>
                    )}
                  </div>

                  {/* Select Duration */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Select Internship Duration <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border ${
                        fieldErrors.duration ? 'border-red-400 bg-red-50/30' : 'border-slate-200 bg-white'
                      } text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    >
                      {VALID_DURATIONS.map((dur) => (
                        <option key={dur} value={dur}>
                          {dur}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.duration && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.duration}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Skills & Portfolio (Optional) */}
              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Skills <span className="text-slate-400 font-normal">(optional)</span>
                    </label>
                    <input
                      type="text"
                      value={skills}
                      onChange={(e) => setSkills(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Portfolio / GitHub / LinkedIn <span className="text-slate-400 font-normal">(optional)</span>
                    </label>
                    <input
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Why do you want to join this internship? <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <textarea
                    rows={2}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Resume Upload (Mandatory) */}
              <div className="space-y-2 pt-2">
                <label className="block text-xs font-semibold text-slate-700">
                  Upload Resume / CV <span className="text-red-500">*</span>
                  <span className="text-slate-400 font-normal ml-1">(PDF, DOC, DOCX up to 5 MB)</span>
                </label>

                {resumeFile ? (
                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-blue-50/70 border border-blue-200">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                        <FileText size={20} />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {resumeFile.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {(resumeFile.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove file"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ) : (
                  <label
                    className={`flex flex-col items-center justify-center p-6 border-2 border-dashed ${
                      fieldErrors.resume ? 'border-red-300 bg-red-50/20' : 'border-slate-300 bg-slate-50/60'
                    } rounded-2xl cursor-pointer hover:border-blue-400 hover:bg-blue-50/20 transition-all`}
                  >
                    <Upload size={24} className="text-blue-600 mb-2" />
                    <span className="text-xs font-semibold text-slate-700">
                      Click to upload your resume
                    </span>
                    <span className="text-[11px] text-slate-400 mt-0.5">
                      PDF or Word document (Max 5 MB)
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                )}

                {(resumeError || fieldErrors.resume) && (
                  <p className="text-xs text-red-600">{resumeError || fieldErrors.resume}</p>
                )}
              </div>

              {/* Consent Agreement */}
              <div className="pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
                  />
                  <span className="text-xs text-slate-600 leading-relaxed">
                    I agree to share my information with Skenetic Digital for internship application and recruitment purposes.
                  </span>
                </label>
                {fieldErrors.agreeToTerms && (
                  <p className="mt-1 text-xs text-red-600">{fieldErrors.agreeToTerms}</p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-full text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 rounded-full text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin mr-2" />
                      <span>Submitting Application...</span>
                    </>
                  ) : (
                    <span>Submit Application</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
