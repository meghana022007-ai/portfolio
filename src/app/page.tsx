import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CharacterStage } from "@/components/character/CharacterStage";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const SITE_URL = "https://portfolio-beige-three-7gh9o4foe1.vercel.app";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${PORTFOLIO_DATA.identity.fullName} — Portfolio`,
      description:
        "Computer Science undergraduate exploring frontend development, UI/UX design and application security.",
      inLanguage: "en-IN",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PORTFOLIO_DATA.identity.fullName,
      url: SITE_URL,
      image: `${SITE_URL}/character-cutout-v6.webp`,
      description: PORTFOLIO_DATA.identity.heroDescription,
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: PORTFOLIO_DATA.education.institution,
      },
      sameAs: [PORTFOLIO_DATA.contact.linkedin, PORTFOLIO_DATA.contact.github],
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: `${PORTFOLIO_DATA.identity.fullName} — Developer, Designer & Security Enthusiast`,
      mainEntity: { "@id": `${SITE_URL}/#person` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};

export default function HomePage() {
  return (
    <SmoothScroll>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c"),
        }}
      />
      <GrainOverlay />
      <Navbar />
      <CharacterStage />
      <main id="main-content" className="relative">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
