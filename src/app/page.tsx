import Header from '@/components/header';
import Footer from '@/components/footer';
import HomeSection from '@/components/sections/home-section';
import AboutSection from '@/components/sections/about-section';
import ServicesSection from '@/components/sections/services-section';
import CollectionsSection from '@/components/sections/collections-section';
import AssetSuggesterSection from '@/components/sections/asset-suggester-section';
import PricingSection from '@/components/sections/pricing-section';
import TestimonialsSection from '@/components/sections/testimonials-section';
import PartnersSection from '@/components/sections/partners-section';
import EventsSection from '@/components/sections/events-section';
import FaqSection from '@/components/sections/faq-section';
import CareersSection from '@/components/sections/careers-section';
import ContactSection from '@/components/sections/contact-section';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HomeSection />
        <AboutSection />
        <ServicesSection />
        <CollectionsSection />
        <AssetSuggesterSection />
        <PricingSection />
        <TestimonialsSection />
        <PartnersSection />
        <EventsSection />
        <FaqSection />
        <CareersSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
