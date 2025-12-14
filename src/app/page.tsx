import Header from '@/components/header';
import Footer from '@/components/footer';
import HomeSection from '@/components/sections/home-section';
import AboutSection from '@/components/sections/about-section';
import ServicesSection from '@/components/sections/services-section';
import CollectionsSection from '@/components/sections/collections-section';
import PartnersSection from '@/components/sections/partners-section';
import PricingSection from '@/components/sections/pricing-section';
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
        <PartnersSection />
        <PricingSection />
        <FaqSection />
        <CareersSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
