import PointerEffects from "@/components/PointerEffects";
import CertificationSection from "@/components/certifications/certificationSection";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import InitialBanner from "@/components/initialBanner";
import ProjectsSection from "@/components/projectSection/projectsSection";
import type { Metadata } from "next";
import PageWrapper from "@/components/pageWrapper";

export const metadata: Metadata = {
  title: "Evandro Machado - Engenheiro de Software",
  description:
    "Conheça o portfólio de Evandro Machado, engenheiro de software com foco em aplicações web, APIs e bancos de dados.",
  openGraph: {
    title: "Evandro Machado - Engenheiro de Software",
    description:
      "Conheça o portfólio de Evandro Machado, engenheiro de software com foco em aplicações web, APIs e bancos de dados.",
  },
  keywords: [
    "Desenvolvimento Web",
    "Criação de sites",
    "Criação de landing page",
    "Full Stack",
    "React",
    "Next.js",
  ],
};

export default function Home() {
  return (
    <PageWrapper>
      <InitialBanner />
      <ProjectsSection />
      <CertificationSection />
      <div className="closing">
        <PointerEffects />
        <Contact />
        <Footer />
      </div>
    </PageWrapper>
  );
}
