import React, { useState } from 'react';
import {
  Code,
  Globe,
  Layers,
  Database,
  TrendingUp,
  Search,
  CheckCircle2,
  Calendar,
  Clock,
  Award,
  Users,
  Briefcase,
  ChevronDown,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Target,
  Rocket,
  Compass,
  FileCheck,
  Send,
  MessageSquare,
  HelpCircle,
  ExternalLink,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/BrandIcons';
import { InternshipModal } from '../components/InternshipModal';
import { COMPANY_DETAILS } from '../data/companyData';

interface InternshipPageProps {
  onNavigate: (page: string) => void;
}

export const InternshipPage: React.FC<InternshipPageProps> = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState<string>('Website Development');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleOpenApply = (domainName?: string) => {
    if (domainName) {
      setSelectedDomain(domainName);
    }
    setModalOpen(true);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  // 1. Domains Data (Exact Six Cards)
  const DOMAINS = [
    {
      id: 'web-dev',
      title: 'Website Development',
      badge: 'Core Track',
      icon: <Globe size={26} className="text-blue-500" />,
      gradient: 'from-blue-600/15 via-blue-500/5 to-transparent',
      borderColor: 'border-blue-200 hover:border-blue-500',
      description:
        'Learn to design and develop modern, responsive websites using HTML, CSS, JavaScript, and modern web technologies.',
      learningAreas: [
        'HTML & CSS',
        'JavaScript',
        'Responsive Web Design',
        'Website Deployment',
      ],
    },
    {
      id: 'wordpress',
      title: 'WordPress Development',
      badge: 'Popular',
      icon: <Layers size={26} className="text-indigo-500" />,
      gradient: 'from-indigo-600/15 via-indigo-500/5 to-transparent',
      borderColor: 'border-indigo-200 hover:border-indigo-500',
      description:
        'Learn to build professional business websites and manage websites using WordPress.',
      learningAreas: [
        'WordPress Installation',
        'Themes & Plugins',
        'Elementor',
        'WooCommerce',
        'Website Management',
      ],
    },
    {
      id: 'mern',
      title: 'MERN Stack Development',
      badge: 'High Demand',
      icon: <Code size={26} className="text-cyan-500" />,
      gradient: 'from-cyan-600/15 via-cyan-500/5 to-transparent',
      borderColor: 'border-cyan-200 hover:border-cyan-500',
      description:
        'Learn full-stack application development using MongoDB, Express.js, React.js, and Node.js.',
      learningAreas: [
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'REST API Development',
      ],
    },
    {
      id: 'mean',
      title: 'MEAN Stack Development',
      badge: 'Enterprise',
      icon: <Database size={26} className="text-violet-500" />,
      gradient: 'from-violet-600/15 via-violet-500/5 to-transparent',
      borderColor: 'border-violet-200 hover:border-violet-500',
      description:
        'Develop full-stack web applications using MongoDB, Express.js, Angular, and Node.js.',
      learningAreas: [
        'Angular',
        'Node.js',
        'Express.js',
        'MongoDB',
        'API Integration',
      ],
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      badge: 'Growth Track',
      icon: <TrendingUp size={26} className="text-emerald-500" />,
      gradient: 'from-emerald-600/15 via-emerald-500/5 to-transparent',
      borderColor: 'border-emerald-200 hover:border-emerald-500',
      description:
        'Learn practical digital marketing strategies to improve brand visibility and business growth.',
      learningAreas: [
        'Social Media Marketing',
        'Social Media Ads',
        'Content Marketing',
        'Google Ads',
        'Marketing Analytics',
      ],
    },
    {
      id: 'seo',
      title: 'SEO (Search Engine Optimization)',
      badge: 'Organic Growth',
      icon: <Search size={26} className="text-amber-500" />,
      gradient: 'from-amber-600/15 via-amber-500/5 to-transparent',
      borderColor: 'border-amber-200 hover:border-amber-500',
      description:
        'Learn how to improve website rankings, increase organic traffic, and optimize websites for search engines.',
      learningAreas: [
        'Keyword Research',
        'On-Page SEO',
        'Off-Page SEO',
        'Technical SEO',
        'Google Search Console',
      ],
    },
  ];

  // 2. Benefits Data
  const BENEFITS = [
    {
      icon: <Briefcase className="text-blue-600" size={24} />,
      title: 'Real-World Project Experience',
      desc: 'Work on practical projects and understand real industry workflows.',
    },
    {
      icon: <Code className="text-indigo-600" size={24} />,
      title: 'Industry-Relevant Skills',
      desc: 'Develop skills using modern tools and technologies.',
    },
    {
      icon: <Users className="text-cyan-600" size={24} />,
      title: 'Expert Guidance',
      desc: 'Learn with guidance and feedback throughout your internship.',
    },
    {
      icon: <Rocket className="text-violet-600" size={24} />,
      title: 'Practical Learning',
      desc: 'Improve your technical and professional abilities through hands-on tasks.',
    },
    {
      icon: <Award className="text-emerald-600" size={24} />,
      title: 'Internship Certificate',
      desc: 'Receive a certificate upon successful completion, subject to company requirements.',
    },
    {
      icon: <TrendingUp className="text-amber-600" size={24} />,
      title: 'Career Development',
      desc: 'Build your portfolio and improve your career opportunities.',
    },
  ];

  // 3. Durations Data
  const DURATIONS = [
    {
      duration: '15 Days',
      badge: 'Short-Term',
      desc: 'Fast-track introduction to core concepts and hands-on mini-assignments.',
      bestFor: 'College Winter/Summer Breaks',
    },
    {
      duration: '30 Days',
      badge: 'Foundational',
      desc: 'Comprehensive fundamentals with guided project implementation.',
      bestFor: 'Semester Mini-Projects',
    },
    {
      duration: '45 Days',
      badge: 'Intensive',
      desc: 'Intermediate practical learning with end-to-end task reviews.',
      bestFor: 'Skill Specialization',
    },
    {
      duration: '3 Months',
      badge: 'Most Popular',
      highlighted: true,
      desc: 'Full project lifecycle exposure with direct team mentorship and milestone reviews.',
      bestFor: 'In-Depth Portfolio Building',
    },
    {
      duration: '6 Months',
      badge: 'Comprehensive',
      desc: 'Advanced full-cycle development experience matching real industrial standards.',
      bestFor: 'Final Year Major Projects',
    },
    {
      duration: '9 Months',
      badge: 'Extended Track',
      desc: 'Deep multi-technology mastery with comprehensive practical involvement.',
      bestFor: 'Career Transition & Mastery',
    },
  ];

  // 4. How To Apply Steps
  const STEPS = [
    {
      step: '01',
      title: 'Choose Your Domain',
      desc: 'Explore the six internship domains and select your preferred field.',
      icon: <Compass size={22} className="text-blue-600" />,
    },
    {
      step: '02',
      title: 'Fill Application',
      desc: 'Enter your personal, academic, and internship details.',
      icon: <FileCheck size={22} className="text-indigo-600" />,
    },
    {
      step: '03',
      title: 'Upload Resume',
      desc: 'Attach your latest resume and submit the application.',
      icon: <Award size={22} className="text-cyan-600" />,
    },
    {
      step: '04',
      title: 'Application Review',
      desc: 'Our team reviews the submitted application.',
      icon: <Search size={22} className="text-violet-600" />,
    },
    {
      step: '05',
      title: 'Communication',
      desc: 'Shortlisted applicants are contacted through their registered email or WhatsApp.',
      icon: <MessageSquare size={22} className="text-emerald-600" />,
    },
    {
      step: '06',
      title: 'Internship Onboarding',
      desc: 'Selected candidates receive further instructions about the internship.',
      icon: <Rocket size={22} className="text-amber-600" />,
    },
  ];

  // 5. FAQs Data
  const FAQS = [
    {
      q: 'Who can apply for the internship?',
      a: 'College students from any year (1st, 2nd, 3rd, Final Year) pursuing Engineering, Computer Science, IT, BCA, MCA, or related disciplines, as well as recent graduates looking to gain practical industry skills, can apply.',
    },
    {
      q: 'Can freshers apply?',
      a: 'Yes, absolutely. Our internship programs are designed to accommodate beginners and freshers who have the drive to learn and build real-world practical skills.',
    },
    {
      q: 'Is prior experience required?',
      a: 'Prior industry experience is not required. Basic familiarity with computer programming, internet fundamentals, or the basics of your chosen domain is beneficial.',
    },
    {
      q: 'Can I apply for multiple domains?',
      a: 'We recommend focusing on one primary domain that aligns best with your career aspirations so that you can dedicate quality effort to the practical curriculum.',
    },
    {
      q: 'What internship durations are available?',
      a: 'We offer six flexible durations: 15 Days, 30 Days, 45 Days, 3 Months, 6 Months, and 9 Months. You can choose the duration that best suits your academic schedule.',
    },
    {
      q: 'Is uploading a resume mandatory?',
      a: 'Yes, uploading your resume (in PDF or DOC/DOCX format, up to 5 MB) is mandatory so our team can review your educational background, relevant coursework, and skills.',
    },
    {
      q: 'How will I know whether my application is selected?',
      a: 'Once your application is submitted, our team reviews it within 2–4 business days. Shortlisted candidates are notified via their registered email address and WhatsApp number with the next steps.',
    },
    {
      q: 'Will I receive an internship certificate?',
      a: 'Yes, upon successful completion of your internship tasks and meeting company project requirements, you will receive an official Internship Certificate from Skenetic Digital.',
    },
    {
      q: 'How can I contact Skenetic Digital?',
      a: 'You can email us at skeneticdigital@gmail.com, reach us on WhatsApp/Phone at +91 9080917850, or visit our office at 137/24 Bhagavathi Bhavanam, SBI Opposite, Srivilliputtur – 626125.',
    },
  ];

  const whatsappInquiryUrl = `https://wa.me/919080917850?text=${encodeURIComponent(
    'Hello Skenetic Digital, I am interested in your Internship Program. Could you please share more details about the available domains and upcoming batches?'
  )}`;

  return (
    <div className="pt-24 lg:pt-28 pb-20 bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* =========================================================================
          1. HERO SECTION
      ========================================================================= */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-slate-950 via-[#0B1528] to-slate-950 text-white border-b border-slate-800">
        {/* Tech grid & glow backdrop */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-600/25 via-indigo-600/20 to-purple-600/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-white/10 text-blue-200 border border-white/15 backdrop-blur-md mb-6 shadow-sm">
            <Sparkles size={14} className="text-cyan-400" />
            <span>Skenetic Digital Internship Program</span>
          </div>

          {/* Headings */}
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight max-w-4xl mx-auto leading-tight">
            Start Your Career Journey with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300">
              Skenetic Digital
            </span>
          </h1>

          <p className="mt-4 font-display font-semibold text-lg sm:text-xl text-blue-200 tracking-wide">
            Learn. Build. Innovate. Grow.
          </p>

          <p className="mt-5 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            Turn your passion into practical skills. Join our internship program, work on real-world projects, develop industry-relevant skills, and take your first step towards a successful career.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#internship-domains"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 transition-all shadow-lg hover:shadow-xl cursor-pointer"
            >
              <span>Explore Internship Domains</span>
              <ArrowRight size={16} />
            </a>

            <button
              onClick={() => handleOpenApply()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
            >
              <span>Apply Now</span>
              <Rocket size={16} />
            </button>
          </div>

          {/* Highlights strip */}
          <div className="mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto text-left text-xs sm:text-sm text-slate-300">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="text-cyan-400 shrink-0" />
              <span>6 Industry Domains</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="text-cyan-400 shrink-0" />
              <span>Flexible Durations</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="text-cyan-400 shrink-0" />
              <span>Practical Workflows</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="text-cyan-400 shrink-0" />
              <span>Internship Certificate</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. INTERNSHIP DOMAINS (SIX CARDS)
      ========================================================================= */}
      <section id="internship-domains" className="py-20 lg:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Specialized Tracks
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-2">
              Explore Our Internship Domains
            </h2>
            <p className="mt-3 text-slate-500 text-sm sm:text-base leading-relaxed">
              Choose from our six specialized domains designed to provide hands-on experience in modern technology and digital ecosystems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {DOMAINS.map((domain) => (
              <div
                key={domain.id}
                className={`relative rounded-3xl bg-white border ${domain.borderColor} p-7 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden`}
              >
                {/* Subtle card top gradient */}
                <div
                  className={`absolute top-0 left-0 right-0 h-28 bg-gradient-to-b ${domain.gradient} pointer-events-none`}
                />

                <div className="relative z-10">
                  {/* Top Bar: Icon & Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform">
                      {domain.icon}
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 bg-slate-100 px-3 py-1 rounded-full border border-slate-200/60">
                      {domain.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display font-bold text-xl text-slate-900 tracking-tight">
                    {domain.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {domain.description}
                  </p>

                  {/* Key Learning Areas */}
                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                      Key Learning Areas:
                    </p>
                    <ul className="space-y-2">
                      {domain.learningAreas.map((area, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 size={15} className="text-blue-500 shrink-0" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Register Now Button */}
                <div className="relative z-10 mt-8 pt-5 border-t border-slate-100">
                  <button
                    onClick={() => handleOpenApply(domain.title)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/15 group-hover:shadow-lg group-hover:shadow-blue-500/25 transition-all cursor-pointer"
                  >
                    <span>Register Now</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          3. INTERNSHIP DURATION OPTIONS
      ========================================================================= */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Flexible Schedules
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-2">
              Choose Your Internship Duration
            </h2>
            <p className="mt-3 text-slate-500 text-sm sm:text-base leading-relaxed">
              Select a duration that aligns with your college break, semester project, or long-term career specialization goals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DURATIONS.map((dur, idx) => (
              <div
                key={idx}
                className={`p-7 rounded-3xl border transition-all duration-200 flex flex-col justify-between ${
                  dur.highlighted
                    ? 'bg-gradient-to-b from-blue-50/70 via-white to-white border-blue-400 shadow-md ring-2 ring-blue-500/10'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                      {dur.badge}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Clock size={16} />
                    </div>
                  </div>

                  <h3 className="font-display font-extrabold text-2xl text-slate-900">
                    {dur.duration}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {dur.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-medium text-slate-700">{dur.bestFor}</span>
                  <button
                    onClick={() => handleOpenApply()}
                    className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Apply</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          4. BENEFITS SECTION: WHY CHOOSE SKENETIC DIGITAL?
      ========================================================================= */}
      <section className="py-20 lg:py-28 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              The Value You Gain
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-2">
              Why Choose Skenetic Digital?
            </h2>
            <p className="mt-3 text-slate-500 text-sm sm:text-base leading-relaxed">
              A structured, mentor-backed internship program designed to bridge the gap between classroom theory and real corporate delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {BENEFITS.map((b, idx) => (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 flex flex-col justify-start"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-5 shrink-0">
                  {b.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900">
                  {b.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          5. HOW TO APPLY (STEP-BY-STEP PROCESS)
      ========================================================================= */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Simple Application Flow
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-2">
              How to Apply
            </h2>
            <p className="mt-3 text-slate-500 text-sm sm:text-base leading-relaxed">
              Six simple steps from exploring your domain to getting started with your internship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {STEPS.map((s, idx) => (
              <div
                key={idx}
                className="relative p-7 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-white hover:border-blue-300 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display font-extrabold text-2xl text-blue-600/80">
                    Step {s.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-xs">
                    {s.icon}
                  </div>
                </div>

                <h3 className="font-display font-bold text-lg text-slate-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => handleOpenApply()}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
            >
              <span>Begin Your Application Now</span>
              <ArrowRight size={16} />
            </button>
          </div>

        </div>
      </section>

      {/* =========================================================================
          6. FREQUENTLY ASKED QUESTIONS
      ========================================================================= */}
      <section className="py-20 lg:py-28 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Got Questions?
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-2">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-slate-500 text-sm sm:text-base leading-relaxed">
              Find clear answers about our internship application process, eligibility, and curriculum.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-semibold text-slate-900 hover:text-blue-600 transition-colors cursor-pointer"
                >
                  <span className="pr-4">{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-slate-400 transition-transform duration-200 shrink-0 ${
                      openFaq === idx ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>

                {openFaq === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    <p className="font-normal">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          7. WHATSAPP & DIRECT CONTACT BANNER
      ========================================================================= */}
      <section className="py-16 bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
            Need Help With Your Internship Application?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed">
            Have questions regarding domain choices or start dates? Connect directly with our career advisory team on WhatsApp or phone.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-lg shadow-green-500/25 transition-all"
            >
              <WhatsAppIcon size={18} />
              <span>Chat With Us on WhatsApp</span>
            </a>

            <button
              onClick={() => handleOpenApply()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 shadow-md transition-all cursor-pointer"
            >
              <span>Apply for Internship</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* Modal */}
      <InternshipModal
        isOpen={modalOpen}
        initialDomain={selectedDomain}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
};
