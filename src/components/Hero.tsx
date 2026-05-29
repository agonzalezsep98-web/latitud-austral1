import heroImage from "@/assets/hero-patagonia.png";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Ciclista en la Patagonia con jersey Latitud Austral frente a Torres del Paine"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pb-24 pt-32">
        <div className="max-w-2xl">
          <p
            className="text-copper text-xs tracking-[0.35em] uppercase mb-4 opacity-0 animate-fade-up"
            style={{ animationDelay: "200ms" }}
          >
            Cycling Apparel · Chile · Ireland · Manchester
          </p>
          <h1
            className="text-mountain-white font-display text-5xl md:text-7xl font-bold leading-[0.9] tracking-tight text-balance mb-6 opacity-0 animate-fade-up"
            style={{ animationDelay: "400ms" }}
          >
            Nacida en el
            <br />
            fin del mundo
          </h1>
          <p
            className="text-mountain-white/70 text-lg md:text-xl max-w-md text-pretty leading-relaxed mb-10 opacity-0 animate-fade-up"
            style={{ animationDelay: "600ms" }}
          >
            Ropa de ciclismo diseñada en la Patagonia, usada en tres continentes. Donde la montaña se encuentra con el asfalto.
          </p>
          <div
            className="flex flex-wrap gap-4 opacity-0 animate-fade-up"
            style={{ animationDelay: "800ms" }}
          >
            <Button variant="hero" size="lg">
              Ver Colección
            </Button>
            <Button variant="heroOutline" size="lg">
              Nuestra Historia
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
