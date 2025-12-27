import { Navbar, HeroSection, FeaturesSection } from "@/components/landing/HeroSection";
import { BookingSection } from "@/components/landing/BookingSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { EventsSection } from "@/components/landing/EventsSection";
import { ContactSection, Footer } from "@/components/landing/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <BookingSection />
      <PricingSection />
      <EventsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
