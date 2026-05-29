import { useScrollReveal } from "@/hooks/useScrollReveal";
import { MapPin } from "lucide-react";

const regions = [
  {
    name: "Chile",
    description: "Donde nacimos. Patagonia, Lagos, Atacama — cada ruta es una historia distinta.",
    flag: "🇨🇱",
    routes: "Carretera Austral · Cajón del Maipo · Valle de la Muerte",
  },
  {
    name: "Argentina",
    description: "El otro lado de los Andes. Ruta 40, estepa y asados post-pedaleada con el socio.",
    flag: "🇦🇷",
    routes: "Ruta 40 · San Martín de los Andes · Quebrada de Humahuaca",
  },
  {
    name: "Ireland",
    description: "Verdes infinitos y vientos atlánticos. El ciclismo irlandés tiene alma.",
    flag: "🇮🇪",
    routes: "Ring of Kerry · Wild Atlantic Way · Wicklow Mountains",
  },
  {
    name: "Manchester",
    description: "La cuna del ciclismo urbano británico. Lluvia, grit y comunidad.",
    flag: "🇬🇧",
    routes: "Peak District · Cheshire Plains · Snake Pass",
  },
];
const Regions = () => {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      id="regiones"
      ref={ref}
      className="scroll-reveal py-32 bg-background"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <p className="text-copper text-xs tracking-[0.35em] uppercase mb-3">
            Donde Pedaleamos
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight text-balance">
            Cuatro territorios, una marca
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {regions.map((region, i) => (
            <article
              key={i}
              className="group p-8 border border-border rounded-sm hover:border-copper/40 transition-all duration-300 hover:shadow-lg"
            >
              <span className="text-4xl mb-4 block">{region.flag}</span>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2 flex items-center gap-2">
                <MapPin size={14} className="text-copper" />
                {region.name}
              </h3>
              <p className="text-muted-foreground text-sm text-pretty leading-relaxed mb-4">
                {region.description}
              </p>
              <p className="text-xs text-copper/80 tracking-wide">
                {region.routes}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Regions;
