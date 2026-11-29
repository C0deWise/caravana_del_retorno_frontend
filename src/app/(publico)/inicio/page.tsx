import type { Metadata } from "next";
import LandingHero from "@/features/home/landing/components/LandingHero";
import ValuesTicker from "@/features/home/landing/components/ValuesTicker";
import AboutSection from "@/features/home/landing/components/AboutSection";
import CommunitySection from "@/features/home/landing/components/CommunitySection";
import JourneySection from "@/features/home/landing/components/JourneySection";
import JoinSection, { FooterGap, SongSection } from "@/features/home/landing/components/JoinSection";
import PhotoWall from "@/features/home/landing/components/PhotoWall";
import { NEXT_RETURN_YEAR } from "@/features/home/landing/config/landing.config";

export const metadata: Metadata = {
  title: "Caravana del Retorno | Florencia, Cauca",
  description: `Florencianos organizados en colonias que retornan juntos a Florencia, Cauca. Próximo Retorno: ${NEXT_RETURN_YEAR}.`,
};

/**
 * Datos estructurados (Schema.org) para buscadores y motores de IA:
 * la organización. Solo datos publicados en la página.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Caravana del Retorno",
      description:
        "Organización de florencianos que viven lejos de Florencia, Cauca, y se unen en colonias para retornar juntos a su tierra.",
      areaServed: { "@type": "Place", name: "Florencia, Cauca, Colombia" },
    }
  ],
};

/**
 * Página de Inicio (landing pública), versión dinámica:
 * portada → valores (se anclan abajo) → quiénes somos → pilares → el recorrido
 * del Retorno → muro de fotos → comunidad
 * (datos del backend) → canción → cómo ser parte.
 */
export default function Inicio() {
  return (
    <div className="w-full bg-bg">
      <script
        type="application/ld+json"
        // Contenido propio y estático (no proviene del usuario).
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LandingHero />
      <ValuesTicker />
      <AboutSection />
      <JourneySection />
      <PhotoWall />
      <CommunitySection />
      <JoinSection />
      <SongSection />
      <FooterGap />
    </div>
  );
}
