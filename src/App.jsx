import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Footer from './components/Footer';

import Hero from './sections/Hero';
import BookingPreview from './sections/BookingPreview';
import TrustIndicators from './sections/TrustIndicators';
import About from './sections/About';
import Services from './sections/Services';
import OneWaySpotlight from './sections/OneWaySpotlight';
import Fleet from './sections/Fleet';
import FareInformation from './sections/FareInformation';
import PopularRoutes from './sections/PopularRoutes';
import ServiceCoverage from './sections/ServiceCoverage';
import WhyChooseUs from './sections/WhyChooseUs';
import SafetyComfort from './sections/SafetyComfort';
import DriverProfiles from './sections/DriverProfiles';
import HowItWorks from './sections/HowItWorks';
import TravelOccasions from './sections/TravelOccasions';
import CorporateTravel from './sections/CorporateTravel';
import Gallery from './sections/Gallery';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import FinalCTA from './sections/FinalCTA';
import Contact from './sections/Contact';

export default function App() {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
      duration: 800,
      once: true,
      offset: 70,
      easing: 'ease-out-cubic',
      mirror: false,
      disable: prefersReducedMotion,
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#52615B]">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <AnnouncementBar />
      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <BookingPreview />
        <TrustIndicators />
        <About />
        <Services />
        <OneWaySpotlight />
        <Fleet />
        <FareInformation />
        <PopularRoutes />
        <ServiceCoverage />
        <WhyChooseUs />
        <SafetyComfort />
        <DriverProfiles />
        <HowItWorks />
        <TravelOccasions />
        <CorporateTravel />
        <Gallery />
        <Testimonials />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
