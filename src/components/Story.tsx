import { useScrollReveal } from "@/hooks/useScrollReveal";

const Story = () => {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      id="historia"
      ref={ref}
      className="scroll-reveal py-32 bg-deep-black text-mountain-white"
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
          {/* Left - text */}
          <div>
            <p className="text-copper text-xs tracking-[0.35em] uppercase mb-3">
              Nuestra Historia
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight leading-[1.05] text-balance mb-6">
              Del sur del mundo al corazón de Europa
            </h2>
            <div className="space-y-4 text-mountain-white/70 text-pretty leading-relaxed">
              <p>
                Latitud Austral nació de los caminos de ripio patagónicos, donde cada pedaleada es un diálogo con la montaña. Diseñamos en Chile, pero nuestros jerseys recorren las rutas de Irlanda y las calles de Manchester.
              </p>
              <p>
                Cada prenda lleva la geometría de las cumbres australes: ángulos que cortan el viento, líneas que evocan glaciares, y el huemul — símbolo de resistencia — como marca de identidad.
              </p>
            </div>
          </div>

          {/* Right - stats */}
          <div className="grid grid-cols-2 gap-8">
            {[
              { number: "4", label: "Regiones" },
              { number: "53°S", label: "Latitud de origen" },
              { number: "2", label: "Colecciones" },
              { number: "∞", label: "Kilómetros por recorrer" },
            ].map((stat, i) => (
              <div key={i} className="text-center p-6 border border-mountain-white/10 rounded-sm">
                <span className="font-display text-3xl md:text-4xl font-bold text-copper block mb-2 tabular-nums">
                  {stat.number}
                </span>
                <span className="text-mountain-white/50 text-xs tracking-[0.2em] uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
