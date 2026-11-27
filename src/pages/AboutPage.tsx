import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Shield,
  BadgeCheck,
  Target,
  Compass,
  Zap,
  Phone,
  Mail,
  User,
  Crown,
  Sparkles,
} from 'lucide-react';
import {
  COMPANY_DETAILS,
  WHY_CHOOSE_ITEMS,
  CONSULTING_DIFFERENCE,
} from '../data/companyData';
import { DynamicIcon } from '../components/DynamicIcon';

interface AboutPageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenConsultation }) => {
  return (
    <div className="pt-24 lg:pt-32 pb-20 bg-white text-slate-900">
      {/* =========================================================================
          HERO BANNER
      ========================================================================= */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight">
            Leading the Way to Digital Growth &amp; Innovation
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal">
            Skenetic Digital is a dedicated digital solutions company empowering brands with cutting-edge web applications, Android mobile engineering, and strategic marketing.
          </p>
        </div>
      </section>

      {/* =========================================================================
          WHO WE ARE
      ========================================================================= */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                Who We Are
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-2">
                A Digital Agency with a Passion for Innovation &amp; Growth
              </h2>
              <p className="mt-5 text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                {COMPANY_DETAILS.aboutOverview}
              </p>
              <p className="mt-3 text-slate-500 text-sm leading-relaxed">
                Our approach is rooted in long-term client partnerships rather than just one-off project delivery. Backed by skilled professionals and customer-focused processes, Skenetic Digital continually evolves to bring our clients the most effective, reliable, and future-ready digital assets.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="/services/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-md shadow-blue-200 cursor-pointer"
                >
                  <span>Explore What We Build</span>
                  <ArrowRight size={16} />
                </a>
                <button
                  onClick={onOpenConsultation}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 hover:border-slate-400 transition-colors cursor-pointer shadow-sm"
                >
                  <span>Talk to Tech Team</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 shadow-lg">
                <img
                  src="/images/skenetic-team-office.jpg"
                  alt="Skenetic Digital Team & Workspace"
                  className="w-full h-auto object-cover aspect-[16/11]"
                  referrerPolicy="no-referrer"
                />
                <div className="p-6 bg-white border-t border-slate-200">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span>Collaborative Engineering</span>
                    <span>·</span>
                    <span>Modern Stacks</span>
                    <span>·</span>
                    <span>Client Centricity</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          MISSION & VISION
      ========================================================================= */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-blue-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 mb-6">
                  <Target size={28} />
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                  Our Mission
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight mt-2">
                  Delivering Result-Driven Solutions
                </h3>
                <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                  &ldquo;{COMPANY_DETAILS.mission}&rdquo;
                </p>
                <p className="mt-3 text-slate-500 text-sm leading-relaxed">
                  We aim to help every client unlock their true market potential through strategic digital solutions, innovative thinking, and seamless execution.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-700 mb-6">
                  <Compass size={28} />
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Our Vision
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight mt-2">
                  Empowering Sustainable Business Growth
                </h3>
                <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                  To be the trusted technology foundation for emerging and established enterprises, delivering robust architectures, measurable conversions, and seamless digital evolution.
                </p>
                <p className="mt-3 text-slate-500 text-sm leading-relaxed">
                  We envision a landscape where every company, regardless of size, commands the tools, platforms, and visibility needed to compete and thrive globally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR CORE VALUES section removed */}

      {/* =========================================================================
          WHY CHOOSE SKENETIC DIGITAL
      ========================================================================= */}
      <section className="py-20 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              The Strengths That Set Our Deliverables Apart
            </h2>
            <p className="mt-2 text-slate-500 text-sm sm:text-base">
              A comprehensive blend of technical depth, strategic clarity, and operational agility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all duration-200 shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-4">
                  <DynamicIcon name={item.iconName} size={22} />
                </div>
                <h3 className="font-display font-semibold text-lg text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          THE SKENETIC CONSULTING DIFFERENCE
      ========================================================================= */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              The Skenetic Consulting Difference
            </h2>
            <p className="mt-2 text-slate-500 text-sm sm:text-base">
              Structured frameworks that deliver reliable, scalable software solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONSULTING_DIFFERENCE.map((item) => (
              <div
                key={item.number}
                className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all duration-200 flex items-start gap-5 shadow-sm"
              >
                <span className="font-display font-bold text-2xl text-blue-600 shrink-0 tabular-nums">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          OUR TEAM
      ========================================================================= */}
      <section className="py-20 lg:py-28 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              OUR TEAM
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-2">
              The Experts Behind Your Success
            </h2>
            <p className="mt-3 text-slate-500 text-sm sm:text-base leading-relaxed">
              A passionate group of strategists, designers, and developers working together to build high-performing digital solutions that drive real results for your business.
            </p>
          </div>

          {/* Team Cards Grid: Exactly 4 profiles in reference card design */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6 lg:gap-7">
            
            {/* 1. Seenivasaperumal G - CEO & Founder */}
            <div className="group relative rounded-3xl overflow-hidden bg-slate-900 shadow-lg hover:shadow-2xl transition-all duration-300 aspect-[3/4] flex flex-col justify-end">
              <img
                src="/images/team-ceo.jpg"
                alt="Seenivasaperumal G - CEO & Founder"
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              <div className="relative z-10 p-5 sm:p-6 text-white text-left">
                <h3 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight leading-snug drop-shadow-sm">
                  Seenivasaperumal G
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-medium text-slate-300 drop-shadow-sm">
                  CEO &amp; Founder
                </p>
              </div>
            </div>

            {/* 2. Krish - Marketing */}
            <div className="group relative rounded-3xl overflow-hidden bg-slate-900 shadow-lg hover:shadow-2xl transition-all duration-300 aspect-[3/4] flex flex-col justify-end">
              <img
                src="/images/team-krish.jpg"
                alt="Krish - Marketing"
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              <div className="relative z-10 p-5 sm:p-6 text-white text-left">
                <h3 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight leading-snug drop-shadow-sm">
                  Krish
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-medium text-slate-300 drop-shadow-sm">
                  Marketing
                </p>
              </div>
            </div>

            {/* 3. Bharathi - Website Developer */}
            <div className="group relative rounded-3xl overflow-hidden bg-slate-900 shadow-lg hover:shadow-2xl transition-all duration-300 aspect-[3/4] flex flex-col justify-end">
              <img
                src="/images/team-bharathi.jpg"
                alt="Bharathi - Website Developer"
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              <div className="relative z-10 p-5 sm:p-6 text-white text-left">
                <h3 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight leading-snug drop-shadow-sm">
                  Bharathi
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-medium text-slate-300 drop-shadow-sm">
                  Website Developer
                </p>
              </div>
            </div>

            {/* 4. Sathya - Video Editor */}
            <div className="group relative rounded-3xl overflow-hidden bg-slate-900 shadow-lg hover:shadow-2xl transition-all duration-300 aspect-[3/4] flex flex-col justify-end">
              <img
                src="/images/team-sathya.jpg"
                alt="Sathya - Video Editor"
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              <div className="relative z-10 p-5 sm:p-6 text-white text-left">
                <h3 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight leading-snug drop-shadow-sm">
                  Sathya
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-medium text-slate-300 drop-shadow-sm">
                  Video Editor
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          CTA SECTION
      ========================================================================= */}
      <section className="py-20 bg-slate-50 border-t border-slate-200 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Ready to Build Your Next Digital Milestone?
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-normal">
            Start a conversation with our engineering and digital strategy specialists. We are here to help turn your ideas into high-performing digital realities.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/contact-us/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact-us');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all cursor-pointer"
            >
              <span>Get in Touch With Us</span>
              <ArrowRight size={16} />
            </a>
            <a
              href={`tel:${COMPANY_DETAILS.phones[0].raw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 hover:border-slate-400 transition-all shadow-sm"
            >
              <Phone size={15} className="text-blue-500" />
              <span>Call Us: {COMPANY_DETAILS.phones[0].display}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
