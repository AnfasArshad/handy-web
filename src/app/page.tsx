import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import SecuritySection from '@/components/sections/SecuritySection';
import ProcessSection from '@/components/sections/ProcessSection';
import TechnologySection from '@/components/sections/TechnologySection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ContactSection from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SecuritySection />
      <ProcessSection />
      <TechnologySection />
      <ServicesSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}
