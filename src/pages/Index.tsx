import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import PresentationSection from '@/components/PresentationSection';
import CoachsSection from '@/components/CoachsSection';
import GalerieSection from '@/components/GalerieSection';
import PlanningSection from '@/components/PlanningSection';
import TarifsSection from '@/components/TarifsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-apex-black">
      <Header />
      <main>
        <HeroSection />
        <PresentationSection />
        <CoachsSection />
        <GalerieSection />
        <PlanningSection />
        <TarifsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;