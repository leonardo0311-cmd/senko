import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Mic, Store, X } from "lucide-react";
import { useIntroDone } from "../../lib/intro";

const KEY = "rinde-eleccion";

type Path = { label: string; to: string };
type Option = {
  id: string;
  icon: typeof Mic;
  eyebrow: string;
  title: string;
  text: string;
  main: Path;
  more: Path[];
};

const options: Option[] = [
  {
    id: "entretenimiento",
    icon: Mic,
    eyebrow: "Entretenimiento",
    title: "Artistas, eventos y venues",
    text: "Para artistas, managers, productoras, festivales, boliches y bares con shows.",
    main: { label: "Ver artistas", to: "/contenido/artistas" },
    more: [
      { label: "Artist Marketing", to: "/artist-marketing" },
      { label: "Eventos", to: "/event-marketing" },
      { label: "Venues", to: "/venue-marketing" },
    ],
  },
  {
    id: "comercial",
    icon: Store,
    eyebrow: "Comercial",
    title: "Empresas y comercios",
    text: "Para gastronomía, belleza, locales y marcas de Buenos Aires que quieren vender más en redes.",
    main: { label: "Ver empresas y comercios", to: "/contenido/empresas" },
    more: [{ label: "Marcas y sponsors", to: "/marcas" }],
  },
];

function alreadyChose() {
  try {
    return !!localStorage.getItem(KEY);
  } catch {
    return true;
  }
}

function remember(choice: string) {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    /* sin almacenamiento: se vuelve a mostrar en la próxima visita */
  }
}

/**
 * Bienvenida para quien entra por primera vez a la home: elige si viene por el lado del entretenimiento
 * (artistas, eventos, venues) o por el comercial (empresas y comercios). Se muestra una sola vez por navegador.
 */
export default function WelcomeChooser() {
  const introDone = useIntroDone();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const firstRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (introDone && pathname === "/" && !alreadyChose()) setOpen(true);
    // Sólo se evalúa al entrar: navegar después no la vuelve a abrir.
  }, [introDone]);

  const close = useCallback((choice: string) => {
    remember(choice);
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => firstRef.current?.focus(), 350);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close("cerrado");
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  const go = (choice: string, to: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    close(choice);
    navigate(to);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bienvenida-titulo"
          className="theme-dark fixed inset-0 z-[75] overflow-y-auto bg-canvas/97 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgb(142_34_48/0.6),transparent_70%)]" aria-hidden="true" />
          <button
            type="button"
            onClick={() => close("cerrado")}
            aria-label="Cerrar y ver la web completa"
            className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-fg/25 text-fg transition-colors hover:bg-fg hover:text-canvas"
          >
            <X size={20} />
          </button>

          <div className="container-x relative flex min-h-full flex-col justify-center pb-12 pt-16 sm:py-20">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
              <p className="label text-fg/70">Bienvenido a Rinde</p>
              <h2 id="bienvenida-titulo" className="display mt-4 text-[clamp(2.4rem,6.5vw,5.2rem)] leading-[0.95]">
                ¿Qué venís <span className="accent">a buscar?</span>
              </h2>
            </motion.div>

            <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2">
              {options.map((o, i) => {
                const Icon = o.icon;
                return (
                  <motion.div
                    key={o.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col rounded-2xl border border-fg/20 bg-surface/70 p-6 sm:p-8"
                  >
                    <div className="flex items-center gap-3 text-fg/75">
                      <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                      <span className="label">{o.eyebrow}</span>
                    </div>
                    <h3 className="display mt-5 text-[clamp(1.9rem,3.4vw,2.8rem)] leading-none sm:mt-8">{o.title}</h3>
                    <p className="mt-3 text-fg/80">{o.text}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {o.more.map((m) => (
                        <a
                          key={m.to}
                          href={m.to}
                          onClick={go(o.id, m.to)}
                          className="rounded-full border border-fg/25 px-4 py-2 text-sm text-fg/85 transition-colors hover:border-fg"
                        >
                          {m.label}
                        </a>
                      ))}
                    </div>
                    <div className="min-h-6 flex-1" aria-hidden="true" />
                    <a
                      ref={i === 0 ? firstRef : undefined}
                      href={o.main.to}
                      onClick={go(o.id, o.main.to)}
                      className="group mt-auto inline-flex items-center justify-between gap-3 rounded-full bg-fg px-6 py-4 font-semibold text-canvas transition-transform hover:-translate-y-0.5"
                    >
                      {o.main.label}
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </a>
                  </motion.div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => close("cerrado")}
              className="mt-8 self-start text-sm text-fg/70 underline underline-offset-4 hover:text-fg"
            >
              Prefiero ver la web completa
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
