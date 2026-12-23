import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { CustomCursor } from "@/components/CustomCursor";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { NfacSection } from "@/components/NfacSection";
import { JourneySection } from "@/components/JourneySection";
import { BeyondSection } from "@/components/BeyondSection";
import { PhilosophySection } from "@/components/PhilosophySection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-void text-ice">
      <LoadingScreen />
      <CustomCursor />
      <AmbientBackdrop />
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <NfacSection />
        <JourneySection />
        <BeyondSection />
        <PhilosophySection />
      </main>

      <ContactSection />
    </div>
  );
}
