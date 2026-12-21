import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PricingSection from './components/PricingSection';
import ServicesSection from './components/ServicesSection';
import HowItWorksSection from './components/HowItWorksSection';
import BookingFormSection from './components/BookingFormSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#08090D] text-white selection:bg-[#D90416] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <PricingSection />
        <ServicesSection />
        <HowItWorksSection />
        <BookingFormSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
