import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import BlogSection from "@/components/BlogSection";
import ResumeSection from "@/components/ResumeSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import HackingBox from "@/components/HackingBox";
import FloatingWords from "@/components/FloatingWords";
import ParticleBackground from "@/components/ParticleBackground";
import ScrollToTop from "@/components/ScrollToTop";
import DeviceIndicator from "@/components/DeviceIndicator";
import OnlineWidget from "@/components/OnlineWidget";
import ChatBot from "@/components/ChatBot";
import LogoShowcase from "@/components/LogoShowcase";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <ParticleBackground />
      <ScrollToTop />
      <DeviceIndicator />
      <OnlineWidget />
      <FloatingWords />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <BlogSection />
        <HackingBox />
        <ResumeSection />
        <ContactSection />
      </main>
      <LogoShowcase />
      <Footer />
      <ChatBot />
    </div>
  );
};

export default Index;
