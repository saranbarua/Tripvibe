import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { ScrollProgressRail } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { TeamSection } from './components/TeamSection';
import { WorkPermitSection } from './components/WorkPermitSection';

export default function App() {
  const [inquiryService, setInquiryService] = useState<string | undefined>();
  const [inquiryDestination, setInquiryDestination] = useState<string | undefined>();

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceInquiry = (serviceValue: string) => {
    setInquiryService(serviceValue);
    scrollToContact();
  };

  const handleExploreCountry = (countryName: 'Poland' | 'Portugal') => {
    setInquiryService(`Work Permit Assistance — ${countryName}`);
    setInquiryDestination(countryName);
    scrollToContact();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#101D46] overflow-x-clip">
        <ScrollProgressRail />
        <Navbar />

        <main>
          <HeroSection />
          <ServicesSection onSelectServiceInquiry={handleSelectServiceInquiry} />
          <WorkPermitSection onExploreCountry={handleExploreCountry} />
          <AboutSection />
          <TeamSection />
          <GallerySection />
          <FaqSection />
          <ContactSection
            preselectedService={inquiryService}
            preselectedDestination={inquiryDestination}
          />
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
