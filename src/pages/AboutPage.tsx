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
                <button
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-md shadow-blue-200 cursor-pointer"
                >
                  <span>Explore What We Build</span>
                  <ArrowRight size={16} />
                </button>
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
          MEET OUR TEAM
      ========================================================================= */}
      <section className="py-20 lg:py-28 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Leadership &amp; Talent
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-2">
              Meet Our Team
            </h2>
            <p className="mt-3 text-slate-500 text-sm sm:text-base leading-relaxed">
              The passionate professionals behind Skenetic Digital driving engineering excellence, digital innovation, and business growth.
            </p>
          </div>

          {/* 1. Founder & CEO Profile (Prominent Top Position) */}
          <div className="max-w-3xl mx-auto mb-16">
            <div className="relative rounded-3xl bg-white border-2 border-blue-500/30 p-8 sm:p-10 shadow-xl shadow-blue-500/5 hover:border-blue-500/60 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300">
              
              {/* Subtle Founder & Super Admin Badges */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">
                  <Crown size={14} className="text-blue-600" />
                  Leadership
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                  <Shield size={13} className="text-slate-500" />
                  Super Admin
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
                {/* Profile Avatar / Photo */}
                <div className="relative shrink-0">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-1 shadow-lg shadow-blue-500/20">
                    <div className="w-full h-full rounded-2xl bg-slate-900 flex flex-col items-center justify-center text-white overflow-hidden relative">
                      <span className="font-display font-bold text-3xl text-white tracking-wider">
                        SG
                      </span>
                      <span className="text-[10px] uppercase tracking-widest text-blue-300 font-semibold mt-1">
                        CEO
                      </span>
                    </div>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md border-2 border-white">
                    <Crown size={15} />
                  </div>
                </div>

                {/* Profile Details */}
                <div className="flex-1">
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                    Seenivasaperumal G
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <span className="text-base font-semibold text-blue-600">
                      Founder &amp; CEO
                    </span>
                    <span className="text-slate-300 hidden sm:inline">·</span>
                    <span className="text-sm text-slate-500">
                      Skenetic Digital
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed font-normal">
                    Guiding the strategic vision, technology roadmap, and client outcomes at Skenetic Digital. Dedicated to building reliable, high-performance software solutions and digital marketing frameworks for modern growing businesses.
                  </p>

                  <div className="mt-5 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-center sm:justify-start gap-5 text-xs sm:text-sm text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <BadgeCheck size={16} className="text-blue-600" />
                      Executive Leadership
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Zap size={15} className="text-blue-600" />
                      Tech Strategy &amp; Growth
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* 2. Team Members & Future Positions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            
            {/* Member 1: Krish */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm hover:border-blue-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-display font-bold text-xl flex items-center justify-center shadow-md shadow-blue-500/10 shrink-0 group-hover:scale-105 transition-transform">
                    K
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xl text-slate-900">
                      Krish
                    </h4>
                    <span className="inline-block mt-0.5 text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                      Marketing
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal mb-5">
                  Leading marketing campaigns, brand communication, and client lead generation strategies.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs sm:text-sm">
                <a
                  href="mailto:veni7232@gmail.com"
                  className="flex items-center gap-2.5 text-slate-600 hover:text-blue-600 transition-colors break-all"
                >
                  <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                    <Mail size={14} />
                  </div>
                  <span>veni7232@gmail.com</span>
                </a>
                <a
                  href="tel:9629097736"
                  className="flex items-center gap-2.5 text-slate-600 hover:text-blue-600 transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                    <Phone size={14} />
                  </div>
                  <span>9629097736</span>
                </a>
              </div>
            </div>

            {/* Member 2: Sathya */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm hover:border-blue-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-display font-bold text-xl flex items-center justify-center shadow-md shadow-indigo-500/10 shrink-0 group-hover:scale-105 transition-transform">
                    S
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xl text-slate-900">
                      Sathya
                    </h4>
                    <span className="inline-block mt-0.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                      Video Editor
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal mb-5">
                  Crafting high-impact video creatives, engaging motion visuals, and multimedia brand stories.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs sm:text-sm">
                <a
                  href="mailto:sathyamari719@gmail.com"
                  className="flex items-center gap-2.5 text-slate-600 hover:text-blue-600 transition-colors break-all"
                >
                  <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                    <Mail size={14} />
                  </div>
                  <span>sathyamari719@gmail.com</span>
                </a>
                <a
                  href="tel:+916380153608"
                  className="flex items-center gap-2.5 text-slate-600 hover:text-blue-600 transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                    <Phone size={14} />
                  </div>
                  <span>+91 63801 53608</span>
                </a>
              </div>
            </div>

            {/* Member 3: Bharathi */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm hover:border-blue-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-600 text-white font-display font-bold text-xl flex items-center justify-center shadow-md shadow-blue-500/10 shrink-0 group-hover:scale-105 transition-transform">
                    B
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xl text-slate-900">
                      Bharathi
                    </h4>
                    <span className="inline-block mt-0.5 text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                      Website Developer
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal mb-5">
                  Engineering modern, responsive web applications with clean architectures and blazing speeds.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs sm:text-sm">
                <a
                  href="mailto:pbharathi1814@gmail.com"
                  className="flex items-center gap-2.5 text-slate-600 hover:text-blue-600 transition-colors break-all"
                >
                  <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                    <Mail size={14} />
                  </div>
                  <span>pbharathi1814@gmail.com</span>
                </a>
                <a
                  href="tel:+917639686821"
                  className="flex items-center gap-2.5 text-slate-600 hover:text-blue-600 transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                    <Phone size={14} />
                  </div>
                  <span>+91 7639 686 821</span>
                </a>
              </div>
            </div>

            {/* Empty Profile Card 1 (Future Team Member) */}
            <div className="rounded-2xl bg-slate-50/70 border-2 border-dashed border-slate-200 p-6 sm:p-7 flex flex-col justify-between hover:border-slate-300 transition-colors">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-slate-200 text-slate-400 flex items-center justify-center shrink-0">
                    <User size={28} />
                  </div>
                  <div>
                    <div className="h-5 w-28 bg-slate-200 rounded-md animate-pulse"></div>
                    <div className="h-4 w-20 bg-slate-200/80 rounded-full mt-2"></div>
                  </div>
                </div>

                <div className="space-y-2 mb-5">
                  <div className="h-3 w-full bg-slate-200/60 rounded"></div>
                  <div className="h-3 w-3/4 bg-slate-200/60 rounded"></div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/60 flex items-center justify-center text-xs font-medium text-slate-400">
                <span>Position Opening Soon</span>
              </div>
            </div>

            {/* Empty Profile Card 2 (Future Team Member) */}
            <div className="rounded-2xl bg-slate-50/70 border-2 border-dashed border-slate-200 p-6 sm:p-7 flex flex-col justify-between hover:border-slate-300 transition-colors">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-slate-200 text-slate-400 flex items-center justify-center shrink-0">
                    <User size={28} />
                  </div>
                  <div>
                    <div className="h-5 w-28 bg-slate-200 rounded-md animate-pulse"></div>
                    <div className="h-4 w-20 bg-slate-200/80 rounded-full mt-2"></div>
                  </div>
                </div>

                <div className="space-y-2 mb-5">
                  <div className="h-3 w-full bg-slate-200/60 rounded"></div>
                  <div className="h-3 w-3/4 bg-slate-200/60 rounded"></div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/60 flex items-center justify-center text-xs font-medium text-slate-400">
                <span>Position Opening Soon</span>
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
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all cursor-pointer"
            >
              <span>Get in Touch With Us</span>
              <ArrowRight size={16} />
            </button>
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
