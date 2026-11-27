import React from 'react';
import {
  TrendingUp,
  Target,
  DollarSign,
  Eye,
  Megaphone,
  CheckCircle2,
  ArrowRight,
  BadgeCheck,
} from 'lucide-react';
import {
  FacebookIcon,
  YouTubeIcon,
  InstagramIcon,
  LinkedInIcon,
} from '../components/BrandIcons';
import { DigitalMarketingPackagesSection } from '../components/DigitalMarketingPackagesSection';

interface SocialMediaAdsPageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
  onEnquirePackage: (service: string, packageName?: string) => void;
}

export const SocialMediaAdsPage: React.FC<SocialMediaAdsPageProps> = ({
  onNavigate,
  onOpenConsultation,
  onEnquirePackage,
}) => {
  const services = [
    {
      icon: FacebookIcon,
      title: 'Facebook Ads',
      desc: "Unlock your brand's full potential with our Facebook ad services. We create campaigns based on data that connect with your ideal audience, improve brand awareness, and drive measurable growth. Our smart ad management makes sure every rupee works harder for you.",
      bullets: [
        'Hyper-Targeted Campaigns for Superior ROI',
        'Compelling Creatives that Inspire Action',
      ],
    },
    {
      icon: YouTubeIcon,
      title: 'YouTube Ads',
      desc: 'Reach and influence your audience with our professional YouTube ad services. We create video campaigns based on data that capture attention, build brand authority, and produce quality conversions. Our strategic ad management ensures your message reaches the right viewers at the right time.',
      bullets: [
        'Targeted Campaigns for Maximum Viewer Impact',
        'Engaging Video Creatives that Drive Action',
      ],
    },
    {
      icon: InstagramIcon,
      title: 'Instagram Ads',
      desc: 'Harness the power of Instagram with our expert ad services. We create visually appealing, data-driven campaigns that engage your audience, build a genuine brand presence, and deliver real results. Our focused ad management helps you get the most out of your investment.',
      bullets: [
        'Precision targeting reaches your ideal audience',
        'Eye-catching creatives spark engagement',
      ],
    },
    {
      icon: LinkedInIcon,
      title: 'LinkedIn Ads',
      desc: 'Elevate your brand with our expert LinkedIn ad services. We create data-driven campaigns that connect you with decision-makers, increase professional awareness, and generate quality leads. Our strategic ad management maximizes your impact in the B2B space. Every campaign aims for measurable growth.',
      bullets: [
        'Precision Targeting to Reach Industry Professionals',
        'Professional Creatives that Build Trust and Authority',
      ],
    },
  ];

  const benefits = [
    {
      icon: Eye,
      title: 'Build Brand Awareness and Leadership',
      desc: 'Boost your brand visibility and establish market leadership with social media advertising. With targeted campaigns, you can connect with the right audience, share your brand message, and position your business as a leader in the industry.',
    },
    {
      icon: TrendingUp,
      title: 'Proven ROI',
      desc: 'Social media advertising provides a reliable return on investment through measurable results and clear performance metrics. Its targeting abilities allow businesses to easily reach the right audience, maximizing impact and value.',
    },
    {
      icon: DollarSign,
      title: 'Cost-Effective Strategy',
      desc: 'Social media advertising provides an affordable way to reach your marketing goals without going over budget. It offers measurable results, precise targeting, and flexible pricing models. Because of these benefits, it is more effective and valuable than traditional advertising.',
    },
    {
      icon: Target,
      title: 'Focused Targeting',
      desc: 'Social media advertising allows you to run targeted campaigns. You can focus on users based on their demographics, interests, and behaviors. This precision helps your message reach the right audience. As a result, you see higher engagement and improved conversion rates.',
    },
  ];

  const scrollToPackages = () => {
    document.getElementById('digital-marketing-packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-28 lg:pt-32">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-72 h-72 bg-blue-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-56 h-56 bg-indigo-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Megaphone className="w-4 h-4" /> Social Media Advertising
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Strategic Social Media <span className="text-blue-600">Advertising</span> That Delivers Results
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Empower your brand with strategic and expert-driven social media advertising that delivers real results. From compelling creatives to laser-focused audience targeting, we help your brand stand out in a crowded digital space. Our data-backed campaigns are designed to increase engagement, drive conversions, and build lasting connections with your audience.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={scrollToPackages}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 cursor-pointer"
              >
                View Packages <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href="/contact-us/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact-us');
                }}
                className="inline-flex items-center gap-2 border-2 border-slate-300 hover:border-blue-600 text-slate-700 hover:text-blue-600 px-8 py-3.5 rounded-xl font-semibold transition-all cursor-pointer"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Expert Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Expert Team
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3 mb-6">
              Why Partner With Us?
            </h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              Partnering with our social media advertising team means working with dedicated professionals focused on delivering great results. With years of experience and a proven track record, we create customized strategies that fit your brand goals and audience needs. Our approach, which includes precise audience targeting and strong creative designs, ensures campaigns that are engaging, effective, and set up for success.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Marketing Packages (Official Brochure Pricing) */}
      <DigitalMarketingPackagesSection
        serviceName="Social Media Ads"
        accent="blue"
        onEnquirePackage={onEnquirePackage}
      />

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Our Services
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3 mb-4">
              Maximize your visibility, and save time, effort, and money
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-blue-200 transition-all group"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                  <service.icon
                    size={28}
                    className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors"
                  />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-5">{service.desc}</p>
                <ul className="space-y-2">
                  {service.bullets.map((bullet, j) => (
                    <li key={j} className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Benefits
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">
              Benefits of Social Media Marketing
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-5">
                  <benefit.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BadgeCheck className="w-10 h-10 text-blue-200 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Grow Your Business?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Let our expert team craft a winning social media advertising strategy tailored to your brand.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg cursor-pointer"
            >
              Get Free Consultation <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="/contact-us/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact-us');
              }}
              className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-white text-white px-8 py-3.5 rounded-xl font-semibold transition-all cursor-pointer"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
