import React, { useState } from 'react';
import { NavTab, ServiceItem } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { ServicesView } from './components/ServicesView';
import { TechnologyView } from './components/TechnologyView';
import { TestimonialsView } from './components/TestimonialsView';
import { ContactView } from './components/ContactView';
import { BookAppointmentView } from './components/BookAppointmentView';
import { ServiceDetailModal } from './components/ServiceDetailModal';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('home');
  const [selectedServiceForModal, setSelectedServiceForModal] = useState<ServiceItem | null>(null);
  const [preselectedServiceForBooking, setPreselectedServiceForBooking] = useState<string>('General Checkup');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleSelectTab = (tab: NavTab) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookClick = () => {
    setPreselectedServiceForBooking('General Checkup');
    setCurrentTab('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookSpecificService = (serviceTitle: string) => {
    setPreselectedServiceForBooking(serviceTitle);
    setCurrentTab('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickBookSuccess = (details: { name: string; phone: string; service: string; date: string }) => {
    showToast(`Appointment requested for ${details.name}! Our Raipur team will contact you shortly.`);
  };

  // If in dedicated booking view (Image 1 style)
  if (currentTab === 'book') {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-[#f7faf9]">
        <BookAppointmentView
          initialService={preselectedServiceForBooking}
          onBackToHome={() => handleSelectTab('home')}
        />
        <Footer onSelectTab={handleSelectTab} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#f7faf9] text-[#181c1c] font-sans antialiased selection:bg-[#97e8e8] selection:text-[#005151]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#005151] text-white px-6 py-3.5 rounded-2xl shadow-xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4">
          <span className="material-symbols-outlined text-xl fill text-[#97e8e8]">check_circle</span>
          <span className="font-sans text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Main Navigation Bar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={handleSelectTab}
        onBookClick={handleBookClick}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {currentTab === 'home' && (
          <HomeView
            onSelectTab={handleSelectTab}
            onOpenServiceDetail={(srv) => setSelectedServiceForModal(srv)}
            onQuickBookSuccess={handleQuickBookSuccess}
          />
        )}

        {currentTab === 'about' && (
          <AboutView
            onSelectTab={handleSelectTab}
            onBookClick={handleBookClick}
          />
        )}

        {currentTab === 'services' && (
          <ServicesView
            onOpenServiceDetail={(srv) => setSelectedServiceForModal(srv)}
            onBookService={handleBookSpecificService}
          />
        )}

        {currentTab === 'technology' && (
          <TechnologyView
            onBookClick={handleBookClick}
          />
        )}

        {currentTab === 'testimonials' && (
          <TestimonialsView
            onBookClick={handleBookClick}
          />
        )}

        {currentTab === 'contact' && (
          <ContactView />
        )}
      </main>

      {/* Global Service Detail Modal */}
      <ServiceDetailModal
        service={selectedServiceForModal}
        onClose={() => setSelectedServiceForModal(null)}
        onBookService={(srvTitle) => handleBookSpecificService(srvTitle)}
      />

      {/* Global Footer */}
      <Footer onSelectTab={handleSelectTab} />
    </div>
  );
}
