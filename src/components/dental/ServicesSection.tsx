import { useState } from "react";
import { Stethoscope, Smile, Sparkles, Heart, Shield, ShieldCheck, BadgeCheck, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Stethoscope,
    title: "Odontología Integral en niños y adultos",
    description:
      "Atención preventiva, diagnóstica y terapéutica completa para mantener y restaurar la salud bucal en todas las etapas de la vida.",
    /*features: ["Annual check-ups", "Professional cleaning", "Cavity fillings", "X-Ray diagnostics"],*/
    color: "hsl(199, 80%, 42%)",
    bg: "hsl(200, 70%, 94%)",
  },
  {
    icon: Smile,
    title: "Estética Dental",
    description:
      "Conjunto de tratamientos diseñados para mejorar la apariencia de la sonrisa, optimizando forma, color y armonía de los dientes.",
    /*features: ["Clear aligners", "Traditional braces", "Retainers", "Bite correction"],*/
    color: "hsl(175, 70%, 38%)",
    bg: "hsl(175, 60%, 93%)",
  },
  {
    icon: Sparkles,
    title: "Profilaxis  y Destartaje",
    description:
      "Procedimientos preventivos que eliminan placa bacteriana y cálculo dental para mantener encías sanas y prevenir enfermedades periodontales.",
    /*features: ["In-office whitening", "Take-home kits", "Laser whitening", "Stain removal"],*/
    color: "hsl(220, 75%, 50%)",
    bg: "hsl(220, 65%, 94%)",
  },
  {
    icon: Shield,
    title: "Fluorización",
    description:
      "Tratamiento preventivo que fortalece el esmalte dental mediante la aplicación de flúor para reducir el riesgo de caries.",
    /*features: ["Single implants", "Full-arch restoration", "Bone grafting", "Crown placement"],*/
    color: "hsl(270, 60%, 50%)",
    bg: "hsl(270, 55%, 94%)",
  },
  {
    icon: ShieldCheck,
    title: "Blanqueamiento Dental",
    description:
      "Procedimiento estético que aclara el tono de los dientes eliminando manchas y devolviendo luminosidad a la sonrisa.",
    /*features: ["Annual check-ups", "Professional cleaning", "Cavity fillings", "X-Ray diagnostics"],*/
    color: "hsl(199, 80%, 42%)",
    bg: "hsl(200, 70%, 94%)",
  },
  {
    icon: BadgeCheck,
    title: "Endodoncia",
    description:
      "Tratamiento que elimina la infección del interior del diente, limpia el conducto radicular y lo sella para conservar la pieza dental.",
    /*features: ["Clear aligners", "Traditional braces", "Retainers", "Bite correction"],*/
    color: "hsl(175, 70%, 38%)",
    bg: "hsl(175, 60%, 93%)",
  },
  {
    icon: Heart,
    title: "Rehabilitación Oral",
    description:
      "Conjunto de tratamientos restauradores que recuperan la función, estética y estabilidad de la dentición mediante prótesis, coronas o implantes.",
    /*features: ["In-office whitening", "Take-home kits", "Laser whitening", "Stain removal"],*/
    color: "hsl(220, 75%, 50%)",
    bg: "hsl(220, 65%, 94%)",
  },
  {
    icon: ArrowRight,
    title: "Ortodoncia",
    description:
      "Especialidad que corrige la posición de los dientes y maxilares mediante aparatos para mejorar la función y estética de la sonrisa.",
    /*features: ["Single implants", "Full-arch restoration", "Bone grafting", "Crown placement"],*/ 
    color: "hsl(270, 60%, 50%)",
    bg: "hsl(270, 55%, 94%)",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="dental-card p-8 cursor-pointer group"
      style={{
        transform: hovered
          ? "translateY(-8px) rotateX(2deg) rotateY(-1deg)"
          : "translateY(0) rotateX(0) rotateY(0)",
        transition: "transform 0.35s ease, box-shadow 0.35s ease",
        transformStyle: "preserve-3d",
        perspective: "800px",
      }}
    >
      {/* Icon */}
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
        style={{ background: service.bg }}
      >
        <Icon className="w-7 h-7" style={{ color: service.color }} />
      </div>

      {/* Title */}
      <h3 className="font-display text-xl font-semibold text-foreground mb-3">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-muted-foreground text-sm leading-relaxed mb-5">
        {service.description}
      </p>
{/*
      {/* Features 
      <ul className="space-y-2 mb-6">
        {service.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-foreground/70">
            <div
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: service.color }}
            />
            {feature}
          </li>
        ))}
      </ul>

      {/* Learn more 
      <div
        className="flex items-center gap-2 text-sm font-medium transition-all duration-200 group-hover:gap-3"
        style={{ color: service.color }}
      >
        Más información
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
*/}
    </motion.div>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="section-badge">Nuestros Servicios</div>
          <h2 className="section-title text-4xl lg:text-5xl mt-3 mb-4">
          Soluciones Dentales para Verte y Sentirte Mejor
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Desde limpiezas hasta implantes y diseño de sonrisa. 
            Todo en un solo lugar para que recuperes tu confianza.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
