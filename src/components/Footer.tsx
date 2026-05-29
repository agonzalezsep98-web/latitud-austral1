import { Instagram, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contacto" className="bg-deep-black text-mountain-white py-16 border-t border-mountain-white/10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 items-start">
          {/* Brand */}
          <div>
            <h3 className="font-display text-lg tracking-[0.25em] uppercase mb-3">
              Latitud Austral
            </h3>
            <p className="text-mountain-white/50 text-sm leading-relaxed max-w-xs">
              Ropa de ciclismo diseñada en la Patagonia. Envíos a Chile, Argentina, Irlanda y Manchester.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-2">
            <span className="text-xs tracking-[0.2em] uppercase text-mountain-white/30 mb-2">Navegación</span>
            {["Productos", "Historia", "Regiones"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-mountain-white/60 hover:text-copper text-sm transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <span className="text-xs tracking-[0.2em] uppercase text-mountain-white/30 mb-2">Contacto</span>
            <a href="mailto:hola@latitudaustral.cl" className="flex items-center gap-2 text-mountain-white/60 hover:text-copper text-sm transition-colors">
              <Mail size={14} />
              hola@latitudaustral.cl
            </a>
            <a href="https://instagram.com/latitudaustral" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-mountain-white/60 hover:text-copper text-sm transition-colors">
              <Instagram size={14} />
              @latitudaustral
            </a>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-mountain-white/10 text-center">
          <p className="text-mountain-white/30 text-xs tracking-wide">
            © 2026 Latitud Austral. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
