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
  Award,
  Lightbulb,
  BookOpen,
  TrendingUp,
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
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            About Skenetic Digital
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight mt-3">
            Turning Ideas Into Digital Success
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal">
            Technology • Creativity • Strategy • Growth — Your Trusted Digital Partner for Business Growth.
          </p>
        </div>
      </section>

      {/* =========================================================================
          OUR STORY & STATS CARD (WITH ZOOM-IN EFFECT)
      ========================================================================= */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Story text */}
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                Our Story &amp; Growth
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-2">
                Empowering Businesses &amp; Nurturing Careers
              </h2>
              <div className="mt-5 space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                <p>
                  Founded in January 2025 by <strong>Seenivasaperumal G</strong>, Founder &amp; CEO of Skenetic Digital, our journey began with a clear vision: to empower businesses through technology and help individuals build successful careers in the digital world.
                </p>
                <p>
                  What started as a focused initiative quickly expanded into a thriving mission. Today, we have successfully mentored over <strong>2,000+ students</strong>, equipping them with hands-on technical knowledge and industry-ready skills.
                </p>
                <p>
                  From custom website development and digital marketing to SEO, social media management, mobile apps, bespoke business software, and AI-powered automation, we deliver reliable solutions that drive measurable business outcomes.
                </p>
              </div>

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

            {/* Interactive Stats Card with Zoom-in Effect */}
            <div className="lg:col-span-5">
              <div className="relative group overflow-hidden rounded-3xl p-8 sm:p-10 bg-white border border-slate-200/90 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="grid grid-cols-2 gap-8 text-left">
                  {/* 2025 Founded */}
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    <p className="font-display font-extrabold text-3xl sm:text-4xl text-blue-600 tracking-tight">
                      2025
                    </p>
                    <p className="mt-2 text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      Founded
                    </p>
                  </div>

                  {/* 2,000+ Students Trained */}
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    <p className="font-display font-extrabold text-3xl sm:text-4xl text-blue-600 tracking-tight">
                      2,000+
                    </p>
                    <p className="mt-2 text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      Students Trained
                    </p>
                  </div>

                  {/* 50+ Happy Clients */}
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    <p className="font-display font-extrabold text-3xl sm:text-4xl text-blue-600 tracking-tight">
                      50+
                    </p>
                    <p className="mt-2 text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      Happy Clients
                    </p>
                  </div>

                  {/* 15+ Team */}
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    <p className="font-display font-extrabold text-3xl sm:text-4xl text-blue-600 tracking-tight">
                      15+
                    </p>
                    <p className="mt-2 text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      Team
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span>Innovation</span>
                  <span>·</span>
                  <span>Quality</span>
                  <span>·</span>
                  <span>Growth</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          FOUNDER PROFILE & MESSAGE SECTION
          Left Side: Photo | Right Side: Concise Founder Message
      ========================================================================= */}
      <section className="py-20 lg:py-24 bg-gradient-to-b from-slate-50 via-slate-50/80 to-white border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left: Founder Photo */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="group relative w-full max-w-sm sm:max-w-md aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-900">
                <img
                  src="/images/team-ceo.jpg"
                  alt="Seenivasaperumal G - Founder & CEO"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white text-left">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight drop-shadow-sm">
                    Seenivasaperumal G
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-blue-300 mt-0.5">
                    Founder &amp; CEO · Skenetic Digital
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Founder Message & Vision */}
            <div className="lg:col-span-7 flex flex-col justify-center text-left">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                Leadership
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-2">
                A Message From Our Founder
              </h2>

              <blockquote className="mt-6 p-6 rounded-2xl bg-white border-l-4 border-blue-600 border-slate-200 shadow-sm">
                <p className="text-sm sm:text-base text-slate-700 italic leading-relaxed">
                  &ldquo;Every successful journey begins with a vision. When I founded Skenetic Digital in January 2025, my goal was to build a company that creates real growth opportunities for businesses while helping individuals innovate, upskill, and thrive in the modern digital era.&rdquo;
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed font-normal">
                  Starting with a close-knit initiative and reaching 2,000+ students trained alongside dozens of satisfied clients is just our beginning. We are driven by continuous learning, meaningful innovation, and long-term impact.
                </p>
              </blockquote>

              <div className="mt-6 pt-6 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <p className="font-display font-bold text-lg text-slate-900">
                    Seenivasaperumal G
                  </p>
                  <p className="text-xs text-slate-500 font-medium">
                    Founder &amp; CEO, Skenetic Digital
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                    Est. Jan 2025
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          MISSION, VISION & CORE VALUES
      ========================================================================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Mission */}
            <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 mb-6">
                  <Target size={28} />
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                  Our Mission
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight mt-2">
                  Empowering Growth
                </h3>
                <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                  To empower businesses with innovative digital solutions and provide individuals with practical, industry-relevant skills to succeed in the digital era.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 mb-6">
                  <Compass size={28} />
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                  Our Vision
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight mt-2">
                  Inspiring Innovation
                </h3>
                <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                  To become a trusted technology and digital education company, transforming businesses, inspiring innovation, and creating opportunities for the next generation.
                </p>
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                Guiding Principles
              </span>
              <h2 className="font-display font-bold text-3xl text-slate-900 tracking-tight mt-2">
                Our Core Values
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {[
                { title: 'Innovation', desc: 'Embracing new technologies and creative ideas.', icon: <Lightbulb size={20} /> },
                { title: 'Quality', desc: 'Delivering reliable, scalable, and effective solutions.', icon: <BadgeCheck size={20} /> },
                { title: 'Learning', desc: 'Encouraging continuous growth and development.', icon: <BookOpen size={20} /> },
                { title: 'Commitment', desc: 'Building lasting relationships through trust.', icon: <HeartHandshake size={20} /> },
                { title: 'Growth', desc: 'Helping businesses and individuals achieve more.', icon: <TrendingUp size={20} /> },
              ].map((val, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all shadow-xs text-left">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                    {val.icon}
                  </div>
                  <h3 className="font-display font-bold text-base text-slate-900">{val.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-500 leading-relaxed font-normal">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          OUR TEAM (Krish, Sathya, Bharathi with modern 3D icon illustration cards)
      ========================================================================= */}
      <section className="py-20 lg:py-28 bg-slate-50/60 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              OUR TEAM
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mt-2">
              The Dedicated Core Team
            </h2>
            <p className="mt-3 text-slate-500 text-sm sm:text-base leading-relaxed">
              Meet our skilled professionals driving client projects, marketing, development, and digital production.
            </p>
          </div>

          {/* 3 Team Cards Matching Visual Style */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto items-stretch">
            
            {/* 1. Krish - Marketing */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden group">
              {/* Background gradient wave accent */}
              <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-purple-50/60 to-transparent pointer-events-none" />
              
              {/* 3D Icon Container */}
              <div className="w-36 h-36 rounded-full overflow-hidden flex items-center justify-center p-2 mb-6 group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/images/team-icon-krish.png"
                  alt="Krish - Marketing"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Name */}
              <h3 className="font-display font-bold text-2xl text-slate-900 tracking-tight">
                Krish
              </h3>

              {/* Designation Badge */}
              <div className="mt-3">
                <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold text-purple-700 bg-purple-100/70 border border-purple-200/50 shadow-xs">
                  Marketing
                </span>
              </div>
            </div>

            {/* 2. Sathya - Video Editor */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden group">
              {/* Background gradient wave accent */}
              <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-orange-50/60 to-transparent pointer-events-none" />

              {/* 3D Icon Container */}
              <div className="w-36 h-36 rounded-full overflow-hidden flex items-center justify-center p-2 mb-6 group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/images/team-icon-sathya.png"
                  alt="Sathya - Video Editor"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Name */}
              <h3 className="font-display font-bold text-2xl text-slate-900 tracking-tight">
                Sathya
              </h3>

              {/* Designation Badge */}
              <div className="mt-3">
                <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold text-orange-700 bg-orange-100/70 border border-orange-200/50 shadow-xs">
                  Video Editor
                </span>
              </div>
            </div>

            {/* 3. Bharathi - Website Developer */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden group sm:col-span-2 lg:col-span-1">
              {/* Background gradient wave accent */}
              <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-emerald-50/60 to-transparent pointer-events-none" />

              {/* 3D Icon Container */}
              <div className="w-36 h-36 rounded-full overflow-hidden flex items-center justify-center p-2 mb-6 group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/images/team-icon-bharathi.png"
                  alt="Bharathi - Website Developer"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Name */}
              <h3 className="font-display font-bold text-2xl text-slate-900 tracking-tight">
                Bharathi
              </h3>

              {/* Designation Badge */}
              <div className="mt-3">
                <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold text-emerald-700 bg-emerald-100/70 border border-emerald-200/50 shadow-xs">
                  Website Developer
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          CTA SECTION
      ========================================================================= */}
      <section className="py-20 bg-white border-t border-slate-200 text-center">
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
