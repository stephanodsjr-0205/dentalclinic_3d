import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Phone, Mail, MapPin, Clock } from "lucide-react";

const CLINIC_EMAIL = "aestheticdenttrujillo@gmail.com";

const contactInfo = [
  {
    icon: Phone,
    label: "Celular 1",
    value: "+51 912 724 677",
    href: "tel:+51912724677",
  },
  {
    icon: Phone,
    label: "Celular 2",
    value: "+51 963 306 991",
    href: "tel:+51963306991",
  },
  {
    icon: Mail,
    label: "Correo Electrónico",
    value: CLINIC_EMAIL,
    href: `mailto:${CLINIC_EMAIL}`,
  },
  {
    icon: MapPin,
    label: "Dirección 1",
    value: "Isabel Bobadilla 310. Urb. El Recreo",
    href: "https://maps.app.goo.gl/9MhCbSqCsxxb79Nx5",
  },
  {
    icon: MapPin,
    label: "Dirección 2",
    value: "Av. Jaime Blanco 1684. El Porvenir",
    href: "https://maps.app.goo.gl/rRuFBbGPMZhbLAs57",
  },
  {
    icon: Clock,
    label: "Horarios",
    value: "Atención únicamente con cita previa.",
    href: "#",
  },
];

export function AppointmentSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Solicitud de cita - ${form.name}`);
    const body = encodeURIComponent(
      `Nombre: ${form.name}\nTeléfono: ${form.phone}\nCorreo: ${form.email}\n\nMensaje / Motivo de visita:\n${form.message || "(Sin mensaje)"}`
    );
    window.location.href = `mailto:${CLINIC_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <section id="appointment" className="py-24 dental-gradient-bg relative overflow-hidden">
      {/* Background orb */}
      <div
        className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(199,80%,60%), transparent)" }}
      />

      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto mb-16"
        >
          <div className="section-badge">Contáctenos</div>
          <h2 className="section-title text-4xl lg:text-5xl mt-3 mb-4">
            Reserva tu cita
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Listo para comenzar tu viaje hacia una sonrisa más saludable? Llena el formulario a continuación
            o llámanos — nos encantaría escuchar de ti.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <h3 className="font-display text-2xl font-semibold text-foreground">
              Información de Contacto
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Nuestro equipo amigable está listo para ayudarte a programar tu visita. Nos esforzamos por
              responder a todas las consultas.
            </p>

            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors duration-300">
                    <Icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-0.5">
                      {label}
                    </div>
                    <div className="text-foreground text-sm font-medium group-hover:text-primary transition-colors">
                      {value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Mini map placeholder */}
            <div className="rounded-2xl overflow-hidden border border-border h-40 mt-2 relative">
              <div className="absolute inset-0 dental-gradient-bg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                  <span className="text-muted-foreground text-sm">Isabel Bobadilla 310. Urb. El Recreo</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="dental-card p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[360px] text-center gap-4">
                  <div className="service-icon-wrap">
                    <Send className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    Solicitud recibida!
                  </h3>
                  <p className="text-muted-foreground">
                    Gracias! Nos pondremos en contacto contigo dentro de un día hábil para confirmar
                    tu cita.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Nombre Completo *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Smith"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Número de Teléfono *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="+51 987 654 321"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Mensaje / Motivo de la Visita
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Cuéntanos sobre tus preocupaciones dentales o el servicio que estás interesado..."
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Solicitar Cita
                  </button>

                  <p className="text-xs text-muted-foreground text-center">
                    Al enviar, aceptas nuestra política de privacidad. Nunca compartiremos tus datos.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
