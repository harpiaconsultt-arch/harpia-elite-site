import Header from "@/components/Header";
import HeroSection from "@/components/sections/HeroSection";
import TechnologySection from "@/components/sections/TechnologySection";
import ServicesSection from "@/components/sections/ServicesSection";
import ReportTypesSection from "@/components/sections/ReportTypesSection";
import MethodologySection from "@/components/sections/MethodologySection";
import FAQSection from "@/components/sections/FAQSection";
import TeamSection from "@/components/sections/TeamSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ResourcesSection from "@/components/sections/ResourcesSection";
import LocationSection from "@/components/sections/LocationSection";
import Footer from "@/components/sections/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnimatedSection from "@/components/AnimatedSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only fixed top-4 left-4 z-[100] bg-primary text-primary-foreground p-3 rounded-md shadow-lg outline-none ring-2 ring-ring ring-offset-2 transition-all"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <WhatsAppButton />
      
      <main id="main-content" tabIndex={-1} className="outline-none scroll-mt-24">
        <HeroSection />
        
        <AnimatedSection>
          <div id="tecnologia">
            <TechnologySection />
          </div>
        </AnimatedSection>
        
        <AnimatedSection>
          <div id="servicos">
            <ServicesSection />
          </div>
        </AnimatedSection>
        
        <AnimatedSection>
          <div id="tipos-laudos">
            <ReportTypesSection />
          </div>
        </AnimatedSection>
        
        <AnimatedSection>
          <div id="metodologia">
            <MethodologySection />
          </div>
        </AnimatedSection>
        
        <AnimatedSection>
          <div id="faq">
            <FAQSection />
          </div>
        </AnimatedSection>
        
        <AnimatedSection>
          <div id="equipe">
            <TeamSection />
          </div>
        </AnimatedSection>
        
        <AnimatedSection>
          <div id="depoimentos">
            <TestimonialsSection />
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div id="recursos">
            <ResourcesSection />
          </div>
        </AnimatedSection>
        
        <AnimatedSection>
          <div id="contato">
            <LocationSection />
          </div>
        </AnimatedSection>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
