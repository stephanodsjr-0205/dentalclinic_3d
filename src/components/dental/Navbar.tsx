import { useState, useEffect } from "react";
import { Menu, X, Activity } from "lucide-react";

const navItems = [
  { label: "Inicio", href: "#home" },
  { label: "Servicios", href: "#services" },
  { label: "Sobre Nosotros", href: "#about" },
  { label: "Citas", href: "#appointment" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-card border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
          <img src="/logo_adt.png" alt="Aesthetic Dent" className="h-14 w-auto object-contain" />
          {/*
            <div className="service-icon-wrap !p-2 !rounded-xl group-hover:scale-105 transition-transform">
              <Activity className="w-5 h-5 text-primary-foreground" />
            </div>
          
            <div>
              <span className="font-display font-bold text-lg text-foreground">Aesthetic Dent</span>
              <span className="block text-xs text-muted-foreground -mt-0.5 font-sans">Clinica Dental</span>
            </div>*/}
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#appointment" className="btn-primary text-sm py-2.5 px-6">
              Reserva tu cita
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-foreground hover:bg-secondary transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-card/98 backdrop-blur-md border-t border-border px-6 py-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-link text-base py-1"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#appointment"
            className="btn-primary text-sm py-3 text-center mt-2"
            onClick={() => setIsOpen(false)}
          >
            Reserva tu cita
          </a>
        </div>
      </div>
    </nav>
  );
}
