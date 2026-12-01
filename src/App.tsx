import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { RetailPosPage } from './pages/RetailPosPage';
import { SocialMediaAdsPage } from './pages/SocialMediaAdsPage';
import { SeoPage } from './pages/SeoPage';
import { SocialMediaManagementPage } from './pages/SocialMediaManagementPage';
import { WebsiteDevelopmentPage } from './pages/WebsiteDevelopmentPage';
import { AndroidAppDevPage } from './pages/AndroidAppDevPage';
import { SoftwareDevPage } from './pages/SoftwareDevPage';
import { CrmServicesPage } from './pages/CrmServicesPage';
import { WebsiteMaintenancePage } from './pages/WebsiteMaintenancePage';
import { InternshipPage } from './pages/InternshipPage';
import { BlogsPage } from './pages/BlogsPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { AdminBlogsPage } from './pages/AdminBlogsPage';
import { AdminBlogEditorPage } from './pages/AdminBlogEditorPage';
import { ServiceModal } from './components/ServiceModal';
import { EnquiryModal, EnquiryContext } from './components/EnquiryModal';
import { ServiceItem, SERVICES_DATA } from './data/companyData';
import { FloatingContact } from './components/FloatingContact';

// Canonical exact route keys as requested:
// 1. Contact Us -> /contact-us/
// 2. SEO -> /seo/
// 3. About Us -> /about-us-3/
// 4. Software Development -> /software-development/
// 5. Website Development -> /website-development/
// 6. Social Media Management -> /social-media-management/

export const PAGE_ROUTES = {
  HOME: '/',
  ABOUT: '/about-us-3/',
  SERVICES: '/services/',
  CONTACT: '/contact-us/',
  SEO: '/seo/',
  SOFTWARE_DEVELOPMENT: '/software-development/',
  WEBSITE_DEVELOPMENT: '/website-development/',
  SOCIAL_MEDIA_MANAGEMENT: '/social-media-management/',
  ANDROID_APP_DEVELOPMENT: '/android-app-development/',
  CRM_SERVICES: '/crm-services/',
  WEBSITE_MAINTENANCE: '/website-maintenance/',
  RETAIL_POS: '/retail-pos/',
  SOCIAL_MEDIA_ADS: '/social-media-ads/',
  CAREERS: '/careers/',
  INTERNSHIP: '/careers/internship/',
} as const;

export type RouteKey =
  | 'home'
  | 'about'
  | 'about-us-3'
  | 'services'
  | 'contact'
  | 'contact-us'
  | 'seo'
  | 'software-development'
  | 'website-development'
  | 'social-media-management'
  | 'android-app-development'
  | 'crm-services'
  | 'website-maintenance'
  | 'retail-pos'
  | 'social-media-ads'
  | 'careers'
  | 'careers/internship'
  | 'internship'
  | 'blogs'
  | `blogs/${string}`
  | 'admin/blogs'
  | 'admin/blogs/create'
  | `admin/blogs/edit/${string}`;

/** Normalizes any incoming pathname or hash string into our internal page identifier */
export const normalizeRoute = (rawInput: string): RouteKey => {
  let cleaned = rawInput.trim();
  // Strip hash prefix if present
  if (cleaned.startsWith('#')) {
    cleaned = cleaned.slice(1);
  }
  // Strip leading and trailing slashes for clean matching
  cleaned = cleaned.replace(/^\/+|\/+$/g, '').toLowerCase();

  switch (cleaned) {
    case '':
    case 'home':
      return 'home';
    case 'about':
    case 'about-us':
    case 'about-us-3':
      return 'about-us-3';
    case 'contact':
    case 'contact-us':
      return 'contact-us';
    case 'seo':
      return 'seo';
    case 'software-development':
      return 'software-development';
    case 'website-development':
      return 'website-development';
    case 'social-media-management':
      return 'social-media-management';
    case 'services':
      return 'services';
    case 'android-app-development':
      return 'android-app-development';
    case 'crm-services':
    case 'crm':
      return 'crm-services';
    case 'website-maintenance':
      return 'website-maintenance';
    case 'retail-pos':
    case 'retail-pos-software':
      return 'retail-pos';
    case 'social-media-ads':
      return 'social-media-ads';
    case 'careers':
      return 'careers';
    case 'careers/internship':
    case 'internship':
      return 'careers/internship';
    case 'billing-software':
    case 'billing':
    case 'pos':
      return 'retail-pos';
    case 'blogs':
    case 'blog':
      return 'blogs';
    case 'admin':
    case 'admin/blogs':
    case 'admin/login':
      return 'admin/blogs';
    case 'admin/blogs/create':
      return 'admin/blogs/create';
    default:
      if (cleaned.startsWith('blogs/') && cleaned.length > 6) {
        return `blogs/${cleaned.slice(6)}` as RouteKey;
      }
      if (cleaned.startsWith('admin/blogs/edit/') && cleaned.length > 17) {
        return `admin/blogs/edit/${cleaned.slice(17)}` as RouteKey;
      }
      return 'home';
  }
};

/** Maps our normalized RouteKey to canonical browser path with trailing slash */
export const routeToPath = (route: RouteKey): string => {
  if (route === 'blogs') return '/blogs/';
  if (route.startsWith('blogs/')) return `/${route}/`;
  if (route === 'admin/blogs') return '/admin/blogs';
  if (route === 'admin/blogs/create') return '/admin/blogs/create';
  if (route.startsWith('admin/blogs/edit/')) return `/${route}`;

  switch (route) {
    case 'home':
      return '/';
    case 'about':
    case 'about-us-3':
      return '/about-us-3/';
    case 'contact':
    case 'contact-us':
      return '/contact-us/';
    case 'seo':
      return '/seo/';
    case 'software-development':
      return '/software-development/';
    case 'website-development':
      return '/website-development/';
    case 'social-media-management':
      return '/social-media-management/';
    case 'services':
      return '/services/';
    case 'android-app-development':
      return '/android-app-development/';
    case 'crm-services':
      return '/crm-services/';
    case 'website-maintenance':
      return '/website-maintenance/';
    case 'retail-pos':
      return '/retail-pos/';
    case 'social-media-ads':
      return '/social-media-ads/';
    case 'careers':
      return '/careers/';
    case 'careers/internship':
    case 'internship':
      return '/careers/internship/';
    default:
      return '/';
  }
};

// SEO metadata dictionary for every page
interface PageSeo {
  title: string;
  description: string;
  canonical: string;
  h1: string;
}

export const PAGE_SEO_CONFIG: Record<RouteKey, PageSeo> = {
  home: {
    title: 'Skenetic Digital – Web, Mobile & Software Solutions | Srivilliputtur, Tamil Nadu',
    description: 'Premier digital technology agency specializing in custom website development, Android mobile apps, CRM systems, software engineering, and strategic digital marketing in Srivilliputtur, Tamil Nadu.',
    canonical: 'https://skeneticdigital.com/',
    h1: 'Next-Gen Software & Digital Solutions',
  },
  'about-us-3': {
    title: 'About Us | Skenetic Digital – Digital Transformation & Tech Solutions',
    description: 'Learn about Skenetic Digital, our journey, our leadership team led by CEO & Founder Seenivasaperumal G, our core values, and our mission to deliver transformative software.',
    canonical: 'https://skeneticdigital.com/about-us-3/',
    h1: 'About Skenetic Digital',
  },
  about: {
    title: 'About Us | Skenetic Digital – Digital Transformation & Tech Solutions',
    description: 'Learn about Skenetic Digital, our journey, our leadership team, our core values, and our mission to deliver transformative software.',
    canonical: 'https://skeneticdigital.com/about-us-3/',
    h1: 'About Skenetic Digital',
  },
  'contact-us': {
    title: 'Contact Us | Skenetic Digital – Get Free Project Consultation & Quote',
    description: 'Contact Skenetic Digital in Srivilliputtur, Tamil Nadu. Reach out for custom software, web development, Android apps, or digital marketing consultation.',
    canonical: 'https://skeneticdigital.com/contact-us/',
    h1: 'Contact Us',
  },
  contact: {
    title: 'Contact Us | Skenetic Digital – Get Free Project Consultation & Quote',
    description: 'Contact Skenetic Digital in Srivilliputtur, Tamil Nadu. Reach out for custom software, web development, Android apps, or digital marketing consultation.',
    canonical: 'https://skeneticdigital.com/contact-us/',
    h1: 'Contact Us',
  },
  seo: {
    title: 'SEO Services | Skenetic Digital – Search Engine Optimization & Traffic Growth',
    description: 'Professional SEO services to dominate Google rankings. Technical SEO audits, keyword research, on-page optimization, and high-authority link building.',
    canonical: 'https://skeneticdigital.com/seo/',
    h1: 'Search Engine Optimization (SEO)',
  },
  'software-development': {
    title: 'Software Development | Skenetic Digital – Custom Cloud & Enterprise Software',
    description: 'Scalable custom software development, enterprise ERPs, cloud SaaS applications, and robust API architectures built for performance and security.',
    canonical: 'https://skeneticdigital.com/software-development/',
    h1: 'Custom Software Development',
  },
  'website-development': {
    title: 'Website Development Services | Skenetic Digital – Custom & High-Converting Websites',
    description: 'Modern, mobile-responsive, lightning-fast website development. Business websites, eCommerce platforms, and custom web apps built with modern tech stacks.',
    canonical: 'https://skeneticdigital.com/website-development/',
    h1: 'Website Development Services',
  },
  'social-media-management': {
    title: 'Social Media Management | Skenetic Digital – Brand Growth & Social Engagement',
    description: 'End-to-end social media management across Instagram, Facebook, and LinkedIn. Content strategy, graphic design, audience engagement, and community building.',
    canonical: 'https://skeneticdigital.com/social-media-management/',
    h1: 'Social Media Management',
  },
  services: {
    title: 'Our Services | Skenetic Digital – IT & Digital Marketing Solutions',
    description: 'Explore full-spectrum technology services: Website Development, Mobile Apps, Custom Software, CRM Solutions, SEO, and Performance Marketing.',
    canonical: 'https://skeneticdigital.com/services/',
    h1: 'Comprehensive Digital Solutions',
  },
  'android-app-development': {
    title: 'Android App Development | Skenetic Digital – Native & Hybrid Mobile Apps',
    description: 'High-performance Android app development with intuitive UX, Google Play Store compliance, and real-time backend integration.',
    canonical: 'https://skeneticdigital.com/android-app-development/',
    h1: 'Android App Development',
  },
  'crm-services': {
    title: 'CRM Software Solutions | Skenetic Digital – Lead & Sales Automation',
    description: 'Custom CRM software designed to automate sales pipelines, customer interactions, lead tracking, and omnichannel communications.',
    canonical: 'https://skeneticdigital.com/crm-services/',
    h1: 'Custom CRM Software Solutions',
  },
  'website-maintenance': {
    title: 'Website Maintenance & Support | Skenetic Digital – Security & Speed',
    description: 'Proactive website maintenance, 24/7 security monitoring, routine backups, performance tuning, and technical support.',
    canonical: 'https://skeneticdigital.com/website-maintenance/',
    h1: 'Website Maintenance & Support',
  },
  'retail-pos': {
    title: 'Retail POS Software | Skenetic Digital – Point of Sale & Inventory',
    description: 'Fast, reliable retail POS software with barcode scanning, billing, inventory control, GST invoicing, and real-time sales reporting.',
    canonical: 'https://skeneticdigital.com/retail-pos/',
    h1: 'Retail POS Software',
  },
  'social-media-ads': {
    title: 'Social Media Ads | Skenetic Digital – Meta & Google Ads That Convert',
    description: 'Data-driven paid advertising campaigns on Meta (Facebook & Instagram) and Google. High ROI targeting, ad creatives, and conversion tracking.',
    canonical: 'https://skeneticdigital.com/social-media-ads/',
    h1: 'Social Media Advertising',
  },
  careers: {
    title: 'Careers & Internship Program | Skenetic Digital',
    description: 'Explore internship and career opportunities at Skenetic Digital across web development, software engineering, MERN, MEAN, SEO, and digital marketing.',
    canonical: 'https://skeneticdigital.com/careers/internship/',
    h1: 'Start Your Career Journey with Skenetic Digital',
  },
  'careers/internship': {
    title: 'Careers & Internship Program | Skenetic Digital',
    description: 'Explore internship and career opportunities at Skenetic Digital across web development, software engineering, MERN, MEAN, SEO, and digital marketing.',
    canonical: 'https://skeneticdigital.com/careers/internship/',
    h1: 'Start Your Career Journey with Skenetic Digital',
  },
  internship: {
    title: 'Careers & Internship Program | Skenetic Digital',
    description: 'Explore internship and career opportunities at Skenetic Digital across web development, software engineering, MERN, MEAN, SEO, and digital marketing.',
    canonical: 'https://skeneticdigital.com/careers/internship/',
    h1: 'Start Your Career Journey with Skenetic Digital',
  },
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<RouteKey>('home');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [contactSubject, setContactSubject] = useState<string>('Website Development');
  const [activeEnquiry, setActiveEnquiry] = useState<EnquiryContext | null>(null);

  // Synchronize state with both standard pathname and legacy hash routing
  useEffect(() => {
    const syncRouteFromBrowser = () => {
      const hash = window.location.hash.replace('#', '').trim();
      const pathname = window.location.pathname;

      // Prefer path-based routing if pathname is not '/'
      const activeInput = pathname !== '/' ? pathname : hash || '/';
      const resolved = normalizeRoute(activeInput);
      setCurrentPage(resolved);

      // If user landed on hash, upgrade URL cleanly to pathname without hash
      const targetPath = routeToPath(resolved);
      if (window.location.hash && window.location.pathname !== targetPath) {
        window.history.replaceState({ route: resolved }, '', targetPath);
      }
    };

    syncRouteFromBrowser();
    window.addEventListener('popstate', syncRouteFromBrowser);
    window.addEventListener('hashchange', syncRouteFromBrowser);

    return () => {
      window.removeEventListener('popstate', syncRouteFromBrowser);
      window.removeEventListener('hashchange', syncRouteFromBrowser);
    };
  }, []);

  // Update document title, meta description, and canonical link whenever page changes
  useEffect(() => {
    const seo = PAGE_SEO_CONFIG[currentPage] || PAGE_SEO_CONFIG.home;
    document.title = seo.title;

    // Update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', seo.description);

    // Update OG title & description
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', seo.canonical);

    // Update Twitter title & description
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', seo.title);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', seo.description);

    // Update canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', seo.canonical);

    // Dynamically update BreadcrumbList Schema
    let breadcrumbScript = document.getElementById('schema-breadcrumb') as HTMLScriptElement | null;
    if (!breadcrumbScript) {
      breadcrumbScript = document.createElement('script');
      breadcrumbScript.id = 'schema-breadcrumb';
      breadcrumbScript.type = 'application/ld+json';
      document.head.appendChild(breadcrumbScript);
    }

    if (currentPage === 'home') {
      breadcrumbScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://skeneticdigital.com/',
          },
        ],
      });
    } else {
      breadcrumbScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://skeneticdigital.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: seo.h1,
            item: seo.canonical,
          },
        ],
      });
    }
  }, [currentPage]);

  const handleNavigate = (destination: string) => {
    const resolved = normalizeRoute(destination);
    setCurrentPage(resolved);
    const targetPath = routeToPath(resolved);

    // Clean browser history push
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ route: resolved }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectServiceById = (serviceId: string) => {
    const found = SERVICES_DATA.find((s) => s.id === serviceId);
    if (found) {
      setSelectedService(found);
    }
  };

  const handleOpenConsultation = () => {
    setContactSubject('General Consultation');
    handleNavigate('contact-us');
  };

  const handleEnquirePackage = (
    service: string,
    packageName?: string,
    extra?: Partial<EnquiryContext>
  ) => {
    setActiveEnquiry({ service, packageName, ...extra });
  };

  const handleEnquireService = (serviceTitle: string) => {
    setActiveEnquiry({ service: serviceTitle });
  };

  const isAdminRoute =
    currentPage === 'admin/blogs' ||
    currentPage === 'admin/blogs/create' ||
    currentPage.startsWith('admin/blogs/edit/');

  const blogSlug = currentPage.startsWith('blogs/') ? currentPage.slice(6) : null;
  const editBlogId = currentPage.startsWith('admin/blogs/edit/')
    ? Number(currentPage.slice(17))
    : null;

  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        {currentPage === 'admin/blogs' && <AdminBlogsPage onNavigate={handleNavigate} />}
        {currentPage === 'admin/blogs/create' && (
          <AdminBlogEditorPage onNavigate={handleNavigate} />
        )}
        {editBlogId !== null && (
          <AdminBlogEditorPage editId={editBlogId} onNavigate={handleNavigate} />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenConsultation={handleOpenConsultation}
      />

      <main className="flex-grow">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectService={setSelectedService}
            onOpenConsultation={handleOpenConsultation}
          />
        )}

        {(currentPage === 'about' || currentPage === 'about-us-3') && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={handleNavigate}
            onSelectService={setSelectedService}
            onOpenConsultation={handleOpenConsultation}
            onEnquirePackage={handleEnquirePackage}
          />
        )}

        {currentPage === 'retail-pos' && (
          <RetailPosPage
            onNavigate={handleNavigate}
            onOpenConsultation={() => handleEnquirePackage('Retail POS Software', 'POS Demo Request')}
          />
        )}

        {currentPage === 'social-media-ads' && (
          <SocialMediaAdsPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onEnquirePackage={handleEnquirePackage}
          />
        )}

        {currentPage === 'seo' && (
          <SeoPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onEnquirePackage={handleEnquirePackage}
          />
        )}

        {currentPage === 'social-media-management' && (
          <SocialMediaManagementPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onEnquirePackage={handleEnquirePackage}
          />
        )}

        {currentPage === 'website-development' && (
          <WebsiteDevelopmentPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onEnquirePackage={handleEnquirePackage}
          />
        )}

        {currentPage === 'android-app-development' && (
          <AndroidAppDevPage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onEnquirePackage={handleEnquirePackage}
          />
        )}

        {currentPage === 'software-development' && (
          <SoftwareDevPage
            onNavigate={handleNavigate}
            onOpenConsultation={() => handleEnquirePackage('Software Development', 'Custom Software Development')}
          />
        )}

        {currentPage === 'crm-services' && (
          <CrmServicesPage
            onNavigate={handleNavigate}
            onOpenConsultation={() =>
              handleEnquirePackage('CRM Software', 'CRM Live Demo Request', {
                billingPreference: 'Monthly',
                setupFee: '₹15,000',
              })
            }
            onEnquirePackage={handleEnquirePackage}
          />
        )}

        {currentPage === 'website-maintenance' && (
          <WebsiteMaintenancePage
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onEnquirePackage={handleEnquirePackage}
          />
        )}

        {(currentPage === 'careers' ||
          currentPage === 'careers/internship' ||
          currentPage === 'internship') && (
          <InternshipPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'blogs' && <BlogsPage onNavigate={handleNavigate} />}

        {blogSlug && <BlogDetailPage slug={blogSlug} onNavigate={handleNavigate} />}

        {(currentPage === 'contact' || currentPage === 'contact-us') && (
          <ContactPage
            initialSubject={contactSubject}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectService={handleSelectServiceById}
      />

      <FloatingContact />

      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onEnquire={handleEnquireService}
        />
      )}

      <EnquiryModal
        enquiry={activeEnquiry}
        onClose={() => setActiveEnquiry(null)}
      />
    </div>
  );
}
