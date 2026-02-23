import doctor1 from "@/assets/doctor-4.jpg";
import doctor2 from "@/assets/doctor-3.jpg";
import doctor3 from "@/assets/doctor-5.png";
import { motion } from "framer-motion";
import { Award, Heart, Microscope, GraduationCap } from "lucide-react";

const doctors = [
  {
    name: "Dra. Katherine Morales",
    title: "Encargada del Área de Rehabilitación Oral",
    specialty: "Odontología Rehabilitación Oral",
    image: doctor1,
    credentials: "Egresada de la Facultad de Odontología de la Universidad Privada Antenor Orrego de Trujillo",
    experience: "5 años",
  },
  {
    name: "Dra. Claudia Rabanal",
    title: "Encargada del Área de Odontopediatría",
    specialty: "Odontopediatría",
    image: doctor2,
    credentials: "Egresada de la Facultad de Odontología de la Universidad Privada Antenor Orrego de Trujillo",
    experience: "5 años",
  },
  {
    name: "Dra. Maria Hetzel Jara",
    title: "Encargada del Área de Rehabilitación Oral",
    specialty: "Rehabilitación Oral",
    image: doctor3,
    credentials: "Egresada de la Facultad de Odontología de la Universidad Privada Antenor Orrego de Trujillo",
    experience: "3 años",
  },
];

const values = [
  {
    icon: Heart,
    title: "Atención al Paciente en Primer Lugar",
    description: "Cada decisión que tomamos pone tu comodidad y bienestar en primer lugar.",
  },
  {
    icon: Microscope,
    title: "Tecnología de Vanguardia",
    description: "Rayos X digitales, escaneos 3D y tratamientos láser para un cuidado preciso.",
  },
  {
    icon: Award,
    title: "Premio-Ganador de la Práctica",
    description: "Reconocido como la mejor práctica dental por el Consejo Regional de Odontología.",
  },
  {
    icon: GraduationCap,
    title: "Educación Continua",
    description: "Nuestro equipo se mantiene al día con las últimas técnicas y investigaciones.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="section-badge">Sobre Nosotros</div>
          <h2 className="section-title text-4xl lg:text-5xl mt-3 mb-4">
            Conoce al Equipo que Transformará tu Sonrisa
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Por más de 5 años, Aesthetic Dent ha sido la elección confiable
            para familias que buscan un cuidado dental excepcional en un ambiente cálido y acogedor.
            Combinamos excelencia clínica con auténtica compasión.
          </p>
        </motion.div>

        {/* Values grid 
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="service-icon-wrap mx-auto mb-4">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            );
          })}
        </div>*/}

        {/* Doctors */}
        <div className="text-center mb-12">
          <h3 className="section-title text-3xl">Conozca a nuestros especialistas</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="dental-card p-8 text-center group"
            >
              {/* Photo */}
              <div className="relative inline-block mb-6">
                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto ring-4 ring-secondary ring-offset-4 ring-offset-card group-hover:ring-primary transition-all duration-300">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-soft">
                  <Award className="w-4 h-4 text-primary-foreground" />
                </div>
              </div>

              {/* Info */}
              <h4 className="font-display text-xl font-semibold text-foreground mb-1">
                {doctor.name}
              </h4>
              <p className="text-primary font-medium text-sm mb-1">{doctor.title}</p>
              <p className="text-muted-foreground text-sm mb-4">{doctor.specialty}</p>

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <GraduationCap className="w-3.5 h-3.5" />
                  {doctor.credentials}
                </div>
                <div className="text-xs text-foreground/70">
                  <span className="font-semibold text-primary">{doctor.experience}</span> de experiencia
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
