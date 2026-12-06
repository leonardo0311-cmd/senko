import ContentShowcase from "../components/sections/ContentShowcase";
import Closing from "../components/sections/Closing";
import { contentSections, type ContentSection } from "../data/content";
import { useSeo } from "../lib/seo";

const seo: Record<ContentSection | "todo", { path: string; title: string; description: string }> = {
  todo: {
    path: "/contenido",
    title: "Contenido — Artistas, empresas y comercios | RINDE",
    description:
      "Entrevistas y shows en vivo de artistas, y campañas para empresas y comercios de Buenos Aires, producidos por RINDE.",
  },
  artistas: {
    path: "/contenido/artistas",
    title: "Contenido para artistas — Entrevistas y shows en vivo | RINDE",
    description: "Entrevistas con artistas, videos de shows en vivo y fotografía de músicos en escena, producidos por RINDE.",
  },
  empresas: {
    path: "/contenido/empresas",
    title: "Contenido para empresas y comercios de Buenos Aires | RINDE",
    description:
      "Campañas y testimonios para redes de bares, gastronomía, belleza, iluminación y turismo en Buenos Aires, producidos por RINDE.",
  },
};

/** /contenido muestra los dos apartados; /contenido/artistas y /contenido/empresas, uno solo. */
export default function ContentPage({ section }: { section?: ContentSection }) {
  useSeo(seo[section ?? "todo"]);
  if (section) {
    const info = contentSections[section];
    return (
      <>
        <ContentShowcase section={section} asPage />
        <Closing title="¿Querés contenido así" accent={section === "artistas" ? "para tu artista?" : "para tu comercio?"} cta={info.cta} />
      </>
    );
  }
  return (
    <>
      <ContentShowcase section="artistas" asPage />
      <ContentShowcase section="empresas" headingLevel="h2" />
      <Closing title="¿Querés contenido así" accent="para tu proyecto?" cta={{ label: "Hablemos", to: "/contacto" }} />
    </>
  );
}
