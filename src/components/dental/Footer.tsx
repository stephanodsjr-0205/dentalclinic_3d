import { Activity, Facebook, Instagram, Linkedin, ArrowRight } from "lucide-react";

const socialLinks = [
  { icon: Facebook, href: "https://www.tiktok.com/@aestheticdenttrujillo", label: "TikTok" },
  { icon: Instagram, href: "https://www.instagram.com/aestheticdenttrujillo", label: "Instagram" },
  /*{ icon: Tiktok, href: "", label: "Tiktok" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },*/
];

const quickLinks = [
  { label: "Inicio", href: "#home" },
  { label: "Servicios", href: "#services" },
  { label: "Sobre Nosotros", href: "#about" },
  { label: "Citas", href: "#appointment" },
];

const services = [
  "Odontología Integral en niños y adultos",
  "Estética Dental",
  "Profilaxis  y Destartaje",
  "Fluorización",
  "Blanqueamiento Dental",
  "Endodoncia",
  "Rehabilitación Oral",
];

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      {/* Main footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <img src="/logo_adt.png" alt="Aesthetic Dent" className="h-14 w-auto object-contain" />
              {/*
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <div className="font-display font-bold text-base text-primary-foreground">Aesthetic Dent</div>
                <div className="text-xs opacity-60 -mt-0.5">Clinica Dental</div>
              </div>*/}
            </div>
            <p className="text-sm opacity-60 leading-relaxed mb-6">
              Cuidado dental avanzado con un toque personal. Tu sonrisa es nuestra pasión — y nuestra promesa.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-base mb-5">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm opacity-60 hover:opacity-100 hover:text-primary transition-all duration-200 flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 group-hover:ml-0" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-base mb-5">Servicios</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm opacity-60 hover:opacity-100 hover:text-primary transition-all duration-200 flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 group-hover:ml-0" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-base mb-5">Contáctenos</h4>
            <ul className="space-y-4 text-sm">
              <li className="opacity-60">
                <div className="font-medium mb-0.5 opacity-100 text-primary-foreground">Dirección</div>
                Isabel Bobadilla 310. Urb. El Recreo - Trujillo, Perú
              </li>
              <li className="opacity-60">
                <div className="font-medium mb-0.5 opacity-100 text-primary-foreground">Teléfono</div>
                +51 912 724 677
              </li>
              <li className="opacity-60">
                <div className="font-medium mb-0.5 opacity-100 text-primary-foreground">Correo Electrónico</div>
                aestheticdenttrujillo@gmail.com
              </li>
              <li className="opacity-60">
                <div className="font-medium mb-0.5 opacity-100 text-primary-foreground">Horarios</div>
                Atención únicamente con cita previa.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs opacity-50">
          <span>© 2026 Aesthetic Dent. Todos los derechos reservados.</span>
          <div className="flex gap-5">
            <a href="#" className="hover:opacity-80 transition-opacity">Política de Privacidad</a>
            <a href="#" className="hover:opacity-80 transition-opacity">Términos y Condiciones</a>
            <a href="#" className="hover:opacity-80 transition-opacity">Política de Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
