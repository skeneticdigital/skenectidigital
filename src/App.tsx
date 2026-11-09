import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { RetailPosPage } from './pages/RetailPosPage';
import { ServiceModal } from './components/ServiceModal';
import { ServiceItem, SERVICES_DATA } from './data/companyData';
import { FloatingContact } from './components/FloatingContact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [contactSubject, setContactSubject] = useState<string>('Website Development');

  // Sync state with URL hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (['home', 'about', 'services', 'contact', 'retail-pos'].includes(hash)) {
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

  const handleEnquireService = (serviceTitle: string) => {
    setContactSubject(serviceTitle);
    handleNavigate('contact');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Universal Header (Tech Vaseegrah inspired) */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenConsultation={handleOpenConsultation}
      />

      {/* Main Content Area */}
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
          />
        )}

        {currentPage === 'retail-pos' && (
          <RetailPosPage
            onSelectService={setSelectedService}
            onOpenConsultation={handleOpenConsultation}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            initialSubject={contactSubject}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Universal Footer (Tech Vaseegrah inspired, unique for Skenetic Digital) */}
      <Footer
        onNavigate={handleNavigate}
        onSelectService={handleSelectServiceById}
      />

      {/* Floating right-side contact icons */}
      <FloatingContact />

      {/* Interactive Service Detail Modal */}
      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onEnquire={handleEnquireService}
        />
      )}
    </div>
  );
}
