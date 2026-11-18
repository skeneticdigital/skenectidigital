import React from 'react';
import { Smartphone, Code2, Layers, Palette, Bug, Wrench, Shield, Rocket, Users, Zap, Heart, CheckCircle2, ArrowRight } from 'lucide-react';

interface AndroidAppDevPageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
}

export const AndroidAppDevPage: React.FC<AndroidAppDevPageProps> = ({ onNavigate, onOpenConsultation }) => {
  const services = [
    { icon: Smartphone, title: 'Native And Hybrid Android App Development', desc: 'Our first-rate native and hybrid mobile app development services ensure optimal performance and faultless user experiences. We develop scalable, dependable apps that meet the needs of your business for long-term success.', bullets: ['Solutions specifically created to fulfil your company\'s goals', 'Cutting-edge technology for future-ready and scalable applications'] },
    { icon: Users, title: 'Android App Development Consultation', desc: 'To help you realise your ideas clearly and precisely, we provide professional Android app development consultation. Our experts offer specialised advice and calculated planning to guarantee the success of your app.', bullets: ['Individualised fixes to improve the functionality of apps', 'Professional advice for an easy-to-use interface'] },
    { icon: Layers, title: 'Cross-Platform App Development', desc: 'Our excellent cross-platform app development services guarantee that your app runs smoothly on both the iOS and Android operating systems. Our solutions offer faster deployment, reliable functionality, and business impact.', bullets: ['Uniform user experience on all platforms', 'Time- and money-efficient development solutions'] },
    { icon: Palette, title: 'UI/UX Design & Improvement', desc: 'We provide excellent UI/UX design and optimisation to make your Android app visually appealing, easy to use, and intuitive. Creating captivating experiences that entice users to return is our aim.', bullets: ['Constructing entertaining and user-friendly user interfaces', 'Enhancing usability and the overall user experience'] },
    { icon: Bug, title: 'Android App Testing And Ensuring Quality', desc: 'You can make sure that your mobile application functions flawlessly across all platforms and offers ideal user experiences by using our meticulous app testing and quality assurance services.', bullets: ['Detailed bug identification and fixing', 'Thorough assessment of usability and performance'] },
    { icon: Wrench, title: 'Android Mobile Application Maintenance And Support', desc: 'Our experience guarantees smooth updates, prompt bug fixes, and ongoing development to maintain the stability and functionality of your app. Reliability and long-term performance are our main priorities.', bullets: ['To enhance the user experience, performance must be continuously improved', 'Complete assistance that ensures the application\'s stability'] },
  ];

  const whyChoose = [
    { icon: Zap, title: 'Your Android App, Our Expertise', desc: 'With accuracy and creativity, we transform your concepts into powerful Android apps. Our knowledgeable staff guarantees a smooth and scalable app experience from design to deployment. To produce tangible results, we prioritise dependable performance and user-friendly interfaces.' },
    { icon: Shield, title: 'Trusted Android App Developers', desc: 'Our speciality is creating safe, excellent Android apps that meet your company\'s requirements. To create apps that are unique, our team blends technical know-how with imaginative design. We make sure your app gains user trust and provides long-term value by putting an emphasis on performance and dependability.' },
    { icon: Rocket, title: 'Build Smarter with Skeneticdigital', desc: 'At Skeneticdigital, we create intelligent Android apps by fusing technical accuracy with creative thinking. Our products are made to be effective, scalable, and easy to use. We assist you in saving time, cutting expenses, and confidently launching more quickly.' },
    { icon: Heart, title: 'User-Centric Design', desc: 'By creating user-friendly and captivating interfaces that increase user satisfaction, we put your users first. Each component is designed to guarantee smooth interaction and navigation. Our objective is to create applications that are easy to use and have a beautiful appearance.' },
    { icon: Wrench, title: 'Post-Launch Support', desc: "Our dedication doesn't stop when your app launches; we offer ongoing support to keep it functioning properly. We guarantee long-term performance and stability with bug fixes and feature upgrades. Your app remains updated and optimised with our dependable support staff." },
    { icon: Code2, title: 'Powerful Android Apps', desc: 'We develop high-performing Android apps that are scalable, dependable, and fast. Our applications are made to provide a smooth user experience while addressing real-world problems. We propel your company forward with state-of-the-art technology and clean code.' },
  ];

  const processSteps = [
    { step: '01', title: 'Designing Phase', desc: 'We turn concepts into aesthetically pleasing and useful interfaces during the design stage. Our staff makes sure each component complements your brand and improves user interaction. For a compelling user experience, we place a high value on creativity, consistency, and clarity. Every design choice is supported by a plan that advances the overall objectives of your app.' },
    { step: '02', title: 'Launching Phase', desc: 'We painstakingly get your app ready for a seamless and successful launch. Our tactics guarantee instant visibility and audience engagement. With a launch strategy built for long-term success, get off to a strong start. Every element has been carefully considered to optimise the initial impression of your app. To increase reach and relevance, we time your launch to market trends.' },
    { step: '03', title: 'Development & Testing Phase', desc: 'We transform your concepts into scalable, high-performing apps. Robust architecture and clean code are the main goals of our development process. Every feature is designed with functionality and user experience in mind. Thorough testing guarantees that your app is free of bugs and prepared for everyday use. Quality and performance are our top priorities at every level.' },
  ];

  return (
    <div className="pt-28 lg:pt-32">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-teal-50 via-cyan-50 to-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-72 h-72 bg-teal-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Smartphone className="w-4 h-4" /> Android App Development
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Best Mobile Application <span className="text-teal-600">Development</span> Company
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              We are a top supplier of Android app development services, with a focus on creating powerful Android mobile apps. From handling online sales to producing reports with little assistance from humans, our solutions streamline difficult procedures. We create intelligent, effective apps that lower operating expenses and free up clients to concentrate on their main business objectives. Our apps are designed to expand with your company thanks to their scalable architecture and user-centric design.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={onOpenConsultation} className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-teal-600/25">
                Get Started <ArrowRight className="w-5 h-5" />
              </button>
              <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 border-2 border-slate-300 hover:border-teal-600 text-slate-700 hover:text-teal-600 px-8 py-3.5 rounded-xl font-semibold transition-all">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">Android App Development Services We Offer</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:border-teal-200 transition-all group">
                <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-600 transition-colors">
                  <s.icon className="w-7 h-7 text-teal-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-4">{s.desc}</p>
                <ul className="space-y-2">
                  {s.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-slate-700 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Elevate Section */}
      <section className="py-16 bg-teal-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Elevate with Expert Android App Development</h2>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            {['Custom-built apps tailored to fit your unique business goals.', 'End-to-end development with clear, ongoing communication.', 'Perfect for businesses of any size looking to scale efficiently.'].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-white rounded-xl p-5 border border-teal-100 text-left">
                <CheckCircle2 className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">Why Choose skeneticdigital for Android App Development Services</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChoose.map((w, i) => (
              <div key={i} className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-5">
                  <w.icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{w.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Process</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-3">Our Android App Development Process At skeneticdigital</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {processSteps.map((p, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg transition-all">
                <div className="w-14 h-14 bg-teal-600 text-white rounded-2xl flex items-center justify-center mb-5 text-xl font-bold">{p.step}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{p.title}</h3>
                <p className="text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Rocket className="w-10 h-10 text-teal-200 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Ready To Grow Your Business?</h2>
          <p className="text-teal-100 text-lg mb-8">Let our expert team build a powerful Android app tailored to your needs.</p>
          <button onClick={onOpenConsultation} className="inline-flex items-center gap-2 bg-white text-teal-600 hover:bg-teal-50 px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg">
            Get Free Consultation <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
};
