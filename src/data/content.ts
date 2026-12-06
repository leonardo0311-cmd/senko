/**
 * Contenido de RINDE: entrevistas con artistas, videos de shows en vivo y fotografía.
 *
 * Para sumar una pieza, agregá un objeto a `contentItems`:
 *  - Subí la portada o la foto a /public/content/ (jpg o webp, ~1600 px de ancho).
 *  - Si el video es propio, subí un mp4 liviano y ponelo en `video` (se reproduce en la web).
 *  - Si está en YouTube, Instagram o TikTok, poné el link en `url` (se abre en una pestaña nueva).
 * Mostrar sólo material publicado o con el OK del artista. Las entrevistas no implican que el artista sea cliente.
 */

export type ContentKind = "entrevista" | "en-vivo" | "foto" | "campana" | "testimonio";

/** A quién está dirigido el contenido: artistas (música) o empresas y comercios. */
export type ContentSection = "artistas" | "empresas";

export type ContentItem = {
  id: string;
  kind: ContentKind;
  /** Apartado donde se muestra. */
  section: ContentSection;
  /** Nombre del artista, la banda o el comercio. Si todavía no está confirmado, se deja vacío y se muestra el título. */
  artist?: string;
  /** Título corto, ej: "Antes del show en Niceto". Obligatorio si no hay artista. */
  title?: string;
  /** Descripción breve del lugar o del artista (una o dos oraciones). */
  description?: string;
  /** Fecha legible, ej: "Octubre 2026". */
  date?: string;
  /** Portada del video o la foto. */
  image: string;
  alt: string;
  video?: string;
  url?: string;
  /** Video o foto vertical (celular, 9:16). */
  vertical?: boolean;
};

export const contentKinds: Record<ContentKind, { label: string; plural: string; text: string }> = {
  entrevista: {
    label: "Entrevista",
    plural: "Entrevistas",
    text: "Conversaciones con artistas sobre su música, sus lanzamientos y lo que pasa antes de subir al escenario.",
  },
  "en-vivo": {
    label: "En vivo",
    plural: "En vivo",
    text: "Videos de músicos en pleno show: la energía del escenario y del público, en piezas pensadas para redes.",
  },
  foto: {
    label: "Foto",
    plural: "Fotos",
    text: "Fotografía de shows y backstage para prensa, redes y campañas de lanzamiento.",
  },
  campana: {
    label: "Campaña",
    plural: "Campañas",
    text: "Piezas para redes de comercios y marcas: el lugar, el producto y la gente, contados para que den ganas de ir.",
  },
  testimonio: {
    label: "Testimonio",
    plural: "Testimonios",
    text: "Clientes reales contando su experiencia, con subtítulos y listos para redes.",
  },
};

export const contentSections: Record<ContentSection, { label: string; path: string; title: [string, string]; text: string; cta: { label: string; to: string } }> = {
  artistas: {
    label: "Artistas",
    path: "/contenido/artistas",
    title: ["El escenario,", "de cerca."],
    text: "Entrevistas con artistas, videos de shows en vivo y fotos de músicos arriba del escenario. Contenido que muestra al artista como es, para que el público quiera ir a verlo.",
    cta: { label: "Hablemos de tu artista", to: "/contacto?tipo=artista" },
  },
  empresas: {
    label: "Empresas y comercios",
    path: "/contenido/empresas",
    title: ["Comercios de Buenos Aires,", "en movimiento."],
    text: "Bares, gastronomía, belleza, moda, iluminación y turismo. Campañas para redes que muestran el lugar, el producto y a su gente, pensados para que la gente vaya.",
    cta: { label: "Hablemos de tu comercio", to: "/contacto?tipo=marca" },
  },
};

export const contentItems: ContentItem[] = [
  // ——— Empresas y comercios ———
  {
    id: "un-panchito",
    kind: "campana",
    section: "empresas",
    artist: "Un Panchito",
    title: "Panchería al paso, abierta 24 horas",
    description: "Panchería al paso abierta las 24 horas. Panchos, gaseosa y helado para la salida y el after, con fila en la vereda toda la noche.",
    image: "/content/un-panchito.jpg",
    video: "/content/un-panchito.mp4",
    alt: "Cartel iluminado de Un Panchito de noche, con la gente haciendo fila en el local",
    vertical: true,
  },
  {
    id: "cherry-store",
    kind: "campana",
    section: "empresas",
    artist: "Cherry Store",
    title: "Todos tus productos favoritos en una sola bolsa",
    description: "Tienda de carteras importadas en Canning, con atención personalizada y envíos.",
    image: "/content/cherry-store.jpg",
    video: "/content/cherry-store.mp4",
    alt: "Chica caminando por la calle con una bolsa gigante de Cherry Store",
    vertical: true,
  },
  {
    id: "hotlook-campana",
    kind: "campana",
    section: "empresas",
    artist: "Hotlook",
    title: "Campaña del salón",
    description: "Beauty club de uñas y pestañas en Monte Grande (Dorrego 118), con una estética roja, de cine y de diner americano.",
    image: "/content/hotlook-campana.jpg",
    video: "/content/hotlook-campana.mp4",
    alt: "Clienta sentada en el sillón rojo bajo el cartel luminoso de Hotlook Beauty Club",
    vertical: true,
  },
  {
    id: "maly-reservas",
    kind: "campana",
    section: "empresas",
    artist: "Maly Music & Bar",
    title: "Reservá tu mesa",
    description: "Bar con música en vivo, cena show y tragos de autor. Las noches se viven por mesa, con reserva previa.",
    image: "/content/maly-reservas.jpg",
    video: "/content/maly-reservas.mp4",
    alt: "Chica hablando a cámara frente al cartel de neón violeta de Maly Music & Bar",
    vertical: true,
  },
  {
    id: "del-sol-iluminacion",
    kind: "campana",
    section: "empresas",
    artist: "Del Sol Iluminación",
    title: "Recorrido por el showroom",
    description: "Showroom de iluminación con arañas, lámparas y apliques de diseño para la casa y el comercio.",
    image: "/content/del-sol-iluminacion.jpg",
    video: "/content/del-sol-iluminacion.mp4",
    alt: "Presentadora mostrando lámparas y arañas en el showroom de Del Sol Iluminación",
    vertical: true,
  },
  {
    id: "hotlook-apertura",
    kind: "campana",
    section: "empresas",
    artist: "Hotlook",
    title: "Una noche en el salón",
    description: "El salón de uñas y pestañas de Monte Grande por dentro: el equipo, las clientas y el ambiente de una noche en el local.",
    image: "/content/hotlook-apertura.jpg",
    video: "/content/hotlook-apertura.mp4",
    alt: "Auto ploteado con el logo de Hotlook estacionado de noche",
    vertical: true,
  },
  {
    id: "alk-travel",
    kind: "campana",
    section: "empresas",
    artist: "ALK Travel",
    title: "¿A dónde te vas este verano?",
    description: "Agencia de viajes de Canning: vuelos, cruceros y paquetes turísticos, con cotización a medida para cada destino.",
    image: "/content/alk-travel.jpg",
    video: "/content/alk-travel.mp4",
    alt: "Asesora de ALK Travel hablando a cámara sobre paquetes de viaje",
    vertical: true,
  },
  // ——— Artistas ———
  {
    id: "sasha-belen-maly",
    section: "artistas",
    kind: "en-vivo",
    artist: "Sasha Belén",
    title: "Resumen de la noche en Maly Bar",
    image: "/content/sasha-belen-noche-maly.webp",
    video: "/content/sasha-belen-noche-maly.mp4",
    alt: "Sasha Belén cantando en el escenario de Maly Bar, con los logos de Sasha B y Maly sobre la imagen",
    vertical: true,
  },
  {
    id: "el-polaco-maly",
    section: "artistas",
    kind: "en-vivo",
    artist: "El Polaco",
    title: "Resumen de la noche en Maly Bar",
    image: "/content/el-polaco-maly.webp",
    video: "/content/el-polaco-maly.mp4",
    alt: "El Polaco cantando con el brazo en alto en el escenario de Maly Bar",
    vertical: true,
  },
  {
    id: "maly-entrevista-show",
    section: "artistas",
    kind: "entrevista",
    artist: "La T y La M",
    title: "Entrevista y show en Maly Bar",
    image: "/content/la-t-y-la-m-maly.webp",
    video: "/content/la-t-y-la-m-maly.mp4",
    alt: "La T y La M entrevistados antes de su show en Maly Bar",
    vertical: true,
  },
  {
    id: "maly-en-vivo",
    section: "artistas",
    kind: "en-vivo",
    artist: "Valen Vargas",
    title: "Resumen del show en Maly Bar",
    image: "/content/maly-en-vivo.webp",
    video: "/content/maly-en-vivo.mp4",
    alt: "Valen Vargas cantando en el escenario de Maly Bar entre humo y luces cálidas",
    vertical: true,
  },
];

/**
 * Video a reproducir: en celular se usa la versión liviana (`-m.mp4`, 540p, ~1 Mbps) para que no se trabe con datos móviles.
 * Cada mp4 propio de /public/content tiene que tener su par `-m.mp4`.
 */
export const videoSrc = (i: ContentItem, light: boolean) =>
  i.video && light && i.video.startsWith("/content/") ? i.video.replace(/\.mp4$/, "-m.mp4") : i.video;

/** Celulares y pantallas chicas reciben la versión liviana. */
export const lightVideoQuery = "(max-width: 767px), (hover: none)";

/** Piezas de un apartado. */
export const itemsBySection = (section: ContentSection) => contentItems.filter((i) => i.section === section);

/** Nombre que se muestra en la tarjeta: el artista o, si falta, el título. */
export const contentHeading = (i: ContentItem) => i.artist ?? i.title ?? contentKinds[i.kind].label;
