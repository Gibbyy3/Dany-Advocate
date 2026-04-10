import AboutSection from "@/components/AboutSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import FloatingConsultButton from "@/components/FloatingConsultButton";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import JourneySection from "@/components/JourneySection";
import ManifestoSection from "@/components/ManifestoSection";
import Navbar from "@/components/Navbar";
import PracticeAreasSection from "@/components/PracticeAreasSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import TrustSection from "@/components/TrustSection";
import ValuesSection from "@/components/ValuesSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ValuesSection />
        <PracticeAreasSection />
        <TrustSection />
        <ManifestoSection />
        <JourneySection />
        <TestimonialsSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingConsultButton />
    </div>
  );
}
