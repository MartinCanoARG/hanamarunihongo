import { AboutSection } from "@/components/landing/about-section";
import { BackgroundLayer } from "@/components/landing/background-layer";
import { BenefitsSection } from "@/components/landing/benefits-section";
import { ContactForm } from "@/components/landing/contact-form";
import { CoursesSection } from "@/components/landing/courses-section";
import { FaqAccordion } from "@/components/landing/faq-accordion";
import { HeroSection } from "@/components/landing/hero-section";
import { MusicToggle } from "@/components/landing/music-toggle";
import { PetalsLayer } from "@/components/landing/petals-layer";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { TeacherSection } from "@/components/landing/teacher-section";

export default function HomePage() {
  return (
    <>
      <BackgroundLayer />
      <PetalsLayer />
      <SiteHeader />
      <main className="relative z-10 pb-10 pt-20 sm:pb-12 sm:pt-24 lg:pt-28">
        <HeroSection />
        <AboutSection />
        <TeacherSection />
        <CoursesSection />
        <BenefitsSection />
        <FaqAccordion />
        <ContactForm />
      </main>
      <SiteFooter />
      <MusicToggle />
    </>
  );
}
