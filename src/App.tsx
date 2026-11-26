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
import { ServiceModal } from './components/ServiceModal';
import { EnquiryModal, EnquiryContext } from './components/EnquiryModal';
import { ServiceItem, SERVICES_DATA } from './data/companyData';
import { FloatingContact } from './components/FloatingContact';

const SERVICE_PAGE_ROUTES = [
  'retail-pos',
  'social-media-ads',
  'seo',
  'social-media-management',
  'website-development',
  'android-app-development',
  'software-development',
  'crm-services',
  'website-maintenance',
  'careers',
  'careers/internship',
  'internship',
];

const VALID_ROUTES = ['home', 'about', 'services', 'contact', ...SERVICE_PAGE_ROUTES];

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [contactSubject, setContactSubject] = useState<string>('Website Development');
  const [activeEnquiry, setActiveEnquiry] = useState<EnquiryContext | null>(null);

  // Sync state with URL hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (VALID_ROUTES.includes(hash)) {
        setCurrentPage(hash);
      } else if (!hash) {
        setCurrentPage('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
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
    handleNavigate('contact');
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

        {currentPage === 'about' && (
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

        {currentPage === 'contact' && (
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
