import React from 'react';
import {
  Share2,
  Users,
  Video,
  Calendar,
  Target,
  BarChart3,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  BadgeCheck,
  MessageCircle,
} from 'lucide-react';
import {
  FacebookIcon,
  YouTubeIcon,
  InstagramIcon,
  LinkedInIcon,
} from '../components/BrandIcons';
import { DigitalMarketingPackagesSection } from '../components/DigitalMarketingPackagesSection';
import { SOCIAL_MEDIA_MANAGEMENT_PACKAGES } from '../data/pricingData';

interface SocialMediaManagementPageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
  onEnquirePackage: (service: string, packageName?: string) => void;
}

export const SocialMediaManagementPage: React.FC<SocialMediaManagementPageProps> = ({
  onNavigate,
  onOpenConsultation,
  onEnquirePackage,
}) => {
  const solutions = [
    {
      icon: Users,
      title: 'Social Media Profile Management',
      desc: "Our social media marketing experts build and manage your brand's social media profiles with professionalism. We optimize your presence and create promotional content to share across various platforms. We ensure consistent engagement and brand visibility on all channels.",
    },
    {
      icon: MessageCircle,
      title: 'Social Media Content Creation',
      desc: 'Our social media content creation services are essential for effective advertising strategies. We create content that reflects your brand and represents your business well. From engaging visuals to shareable microcontent, we make sure your message connects with audiences across various platforms.',
    },
    {
      icon: Video,
      title: 'Social Media Video Marketing',
      desc: 'As a top social media marketing agency, we offer skilled social media video marketing services to promote your products or services. Our approach focuses on important factors such as user engagement, content relevance, and brand authority. This helps improve video performance on platforms like YouTube and others.',
    },
    {
      icon: Calendar,
      title: 'Campaign Management',
      desc: 'Our experience in planning and running effective social media campaigns can create real growth for your business. We take care of every step of the campaign, from planning and executing to tracking performance and improving results.',
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Brand Study',
      desc: 'We reach the target market, unique selling proposition, and brand values to make sure social media campaigns match the brand for the best engagement.',
    },
    {
      step: '02',
      title: 'Marketing Strategy',
      desc: 'To improve engagement and effectiveness in social media marketing, we start by closely examining the demographics and behavior of our audience.',
    },
    {
      step: '03',
      title: 'Market Analysis',
      desc: 'We study the market to understand audience preferences and behaviors. This helps us create focused and effective social media marketing strategies.',
    },
    {
      step: '04',
      title: 'Building Online Audience',
      desc: 'Businesses can encourage growth and engagement by creating genuine connections. This helps build a loyal online following.',
    },
    {
      step: '05',
      title: 'Identify Target Audience',
      desc: 'Market research helps identify the target audience. This allows us to create social media strategies that truly connect with them.',
    },
    {
      step: '06',
      title: 'Tracking the Results',
      desc: 'Track key performance metrics and improve campaigns with data-driven insights. Work with experts for successful social media results.',
    },
  ];

  const smmServices = [
    {
      icon: Lightbulb,
      title: 'Enlighten',
      desc: 'Our social media marketing services help your brand by providing smart strategies and valuable content. This builds trust, increases engagement, and supports business growth.',
    },
    {
      icon: Target,
      title: 'Reach',
      desc: "Through targeted efforts and engaging content, our social media marketing services increase your brand's reach and create meaningful connections with your audience. We help you stay memorable.",
    },
    {
      icon: BarChart3,
      title: 'Engage',
      desc: 'Our content strategies grab attention, promote interaction, and create strong connections with the audience. Each interaction leads to measurable results and supports ongoing business growth.',
    },
  ];

  const platforms = [
    {
      icon: FacebookIcon,
      title: 'Facebook',
      desc: 'Facebook is a platform for our targeted advertising, community interaction through Pages and Groups, quick customer service, and building brand visibility and relationships.',
    },
    {
      icon: YouTubeIcon,
      title: 'YouTube',
      desc: 'We build high-engagement video presence and Shorts strategies on YouTube to grow brand authority, reach new audiences, and convert viewers into customers.',
    },
    {
      icon: InstagramIcon,
      title: 'Instagram',
      desc: 'Instagram powers social media marketing with engaging visual content such as Reels, Stories, and posts. It boosts brand awareness and conversions through smart creative storytelling.',
    },
    {
      icon: LinkedInIcon,
      title: 'LinkedIn',
      desc: 'By posting regularly, we increase brand awareness and build a loyal professional following. We do this by sharing helpful and valuable content on LinkedIn.',
    },
  ];

  const importanceHighlights = [
    'Enhanced Brand Visibility',
    'Increased Website Traffic',
    'Targeted Advertising',
    'Brand Reputation Management',
  ];

  const scrollToPackages = () => {
    document.getElementById('digital-marketing-packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-28 lg:pt-32">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-50 via-violet-50 to-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-72 h-72 bg-purple-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-56 h-56 bg-violet-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Share2 className="w-4 h-4" /> Social Media Management
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Expert <span className="text-purple-600">Social Media Management</span> for Your Brand
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Working with a top social media marketing agency provides businesses with many advantages. These include personalized strategies, expert advice, and clear results. Our team of experienced professionals offers complete social media solutions that fit your business goals and audience.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={scrollToPackages}
                className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-purple-600/25 cursor-pointer"
              >
                View Packages <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href="/contact-us/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact-us');
                }}
                className="inline-flex items-center gap-2 border-2 border-slate-300 hover:border-purple-600 text-slate-700 hover:text-purple-600 px-8 py-3.5 rounded-xl font-semibold transition-all cursor-pointer"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Management Packages */}
      <DigitalMarketingPackagesSection
        serviceName="Social Media Management"
        accent="purple"
        onEnquirePackage={onEnquirePackage}
        packages={SOCIAL_MEDIA_MANAGEMENT_PACKAGES}
        eyebrow="Social Media Management Packages"
        heading="Professional Social Media Management Plans"
        description="Consistent, creative, and engaging social media presence — from content planning and post design to publishing, engagement, and monthly reporting."
        showAdNotice={false}
      />

      {/* Agency Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
            Most Experienced Social Media Marketing Agency
          </h2>
          <div className="space-y-5 text-slate-600 text-lg leading-relaxed">
            <p>
              Social media marketing helps businesses connect with their audience in real time through posts, comments, and direct interactions. This quick response allows brands to reply to feedback, participate in ongoing conversations, and build a strong sense of community and trust.
            </p>
            <p>
              Social media marketing improves retargeting strategies by using user data to connect with people who have already interacted with your brand. By focusing on specific actions like website visits or abandoned carts, businesses can reach potential customers again and greatly increase conversion rates.
            </p>
            <p>
              Social media marketing supports the buying funnel by delivering targeted content, engaging users with personalized interactions, and converting leads through timely and relevant offers. This consistent engagement strengthens brand visibility, builds trust, and ultimately drives higher conversion rates.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">
              Solutions
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">
              Boost your Business with Social Media Marketing
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((s, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-purple-200 transition-all group"
              >
                <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors">
                  <s.icon className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">
              Our Process
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">How do We Work?</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, i) => (
              <div key={i} className="bg-purple-50 rounded-2xl p-8 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-purple-600 text-white rounded-xl flex items-center justify-center mb-5 text-lg font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SMM Services */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">
              Our SMM Services Enable You To
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {smmServices.map((s, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 p-8 text-center hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <s.icon className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">
              Platform
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">
              Social Media Marketing Platforms We Expertise!
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {platforms.map((p, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 p-8 text-center hover:shadow-lg hover:border-purple-200 transition-all group"
              >
                <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-600 transition-colors">
                  <p.icon
                    size={28}
                    className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors"
                  />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{p.title}</h3>
                <p className="text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Importance */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            Importance of Social Media Marketing
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-10">
            Social media marketing is important for increasing brand visibility. It uses different platforms to highlight your products or services. With the right social media marketing services, companies can take advantage of social media to improve brand awareness, build customer loyalty, and stay ahead of the competition.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {importanceHighlights.map((item, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-5 py-2.5 rounded-full text-sm font-medium"
              >
                <CheckCircle2 className="w-4 h-4" /> {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BadgeCheck className="w-10 h-10 text-purple-200 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Grow Your Business?
          </h2>
          <p className="text-purple-100 text-lg mb-8">
            Let our expert team manage your social media presence and drive real results.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 bg-white text-purple-600 hover:bg-purple-50 px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg cursor-pointer"
            >
              Get Free Consultation <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
