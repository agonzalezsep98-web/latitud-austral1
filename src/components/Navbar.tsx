import { useState } from "react";
import { Menu, X } from "lucide-react";
import { CartDrawer } from "@/components/CartDrawer";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-deep-black/80 backdrop-blur-md border-b border-mountain-white/10">
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <a href="/" className="font-display text-lg tracking-[0.25em] uppercase text-mountain-white">
          Latitud Austral
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <a href="/#productos" className="text-mountain-white/70 hover:text-copper text-xs tracking-[0.2em] uppercase transition-colors duration-200">
            Productos
          </a>
          <a href="/#historia" className="text-mountain-white/70 hover:text-copper text-xs tracking-[0.2em] uppercase transition-colors duration-200">
            Historia
          </a>
          <a href="/#regiones" className="text-mountain-white/70 hover:text-copper text-xs tracking-[0.2em] uppercase transition-colors duration-200">
            Regiones
          </a>
          <a href="/#contacto" className="text-mountain-white/70 hover:text-copper text-xs tracking-[0.2em] uppercase transition-colors duration-200">
            Contacto
          </a>
          <CartDrawer />
        </div>

        {/* Mobile */}
        <div className="flex md:hidden items-center gap-4">
          <CartDrawer />
          <button
            onClick={() => setOpen(!open)}
            className="text-mountain-white active:scale-95 transition-transform"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-deep-black/95 backdrop-blur-md border-t border-mountain-white/10 animate-fade-in">
          <div className="flex flex-col px-6 py-6 gap-4">
            {["Productos", "Historia", "Regiones", "Contacto"].map((item) => (
              <a
                key={item}
                href={`/#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-mountain-white/70 hover:text-copper text-sm tracking-[0.2em] uppercase transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
