import { Navbar } from "@/components/dental/Navbar";
import { HeroSection } from "@/components/dental/HeroSection";
import { ServicesSection } from "@/components/dental/ServicesSection";
import { AboutSection } from "@/components/dental/AboutSection";
import { AppointmentSection } from "@/components/dental/AppointmentSection";
import { Footer } from "@/components/dental/Footer";
import { WhatsAppFloat } from "@/components/dental/WhatsAppFloat";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <AppointmentSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Index;
