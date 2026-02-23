import { Suspense } from "react";
import { ChevronDown, Shield, Star, Users } from "lucide-react";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { ToothScene } from "./ToothScene";

function StatsBar() {
  const stats = [
    { icon: Users, value: "10,000+", label: "Happy Patients" },
    { icon: Star, value: "4.9★", label: "Average Rating" },
    { icon: Shield, value: "15+", label: "Years of Care" },
  ];
  return (
    <div className="flex flex-wrap gap-6 mt-10">
      {stats.map(({ icon: Icon, value, label }) => (
        <div key={label} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <div className="font-bold text-foreground text-sm">{value}</div>
            <div className="text-muted-foreground text-xs">{label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center dental-gradient-bg overflow-hidden"
    >
      {/* Background orbs */}
      <div className="absolute top-20 right-10 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(199,80%,60%), transparent)" }} />
      <div className="absolute bottom-20 left-10 w-64 h-64 rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(190,70%,65%), transparent)" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-8 blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(200,60%,70%), transparent)" }} />

      <div className="container mx-auto px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left: Text content */}
          <div className="flex flex-col justify-center">
            <div className="section-badge animate-fade-up">
              ✦ Cuidado Dental Moderno
            </div>

            <h1 className="hero-title text-5xl lg:text-6xl xl:text-7xl leading-tight text-foreground mt-2 animate-fade-up-delay-1">
              Transformamos Sonrisas.{" "}
              <span className="relative inline-block">
                <span
                  className="relative z-10"
                  style={{ color: "hsl(var(--primary))" }}
                >
                  Recupera tu sonrisa
                </span>
              </span>
              <br />
              Hoy.
            </h1>

            <p className="text-muted-foreground text-lg mt-6 max-w-md leading-relaxed animate-fade-up-delay-2">
              Especialistas en estética dental, implantes y diseño de sonrisa. 
              Resultados naturales y duraderos.
            </p>

            <div className="flex flex-wrap gap-4 mt-8 animate-fade-up-delay-3">
              <a href="#appointment" className="btn-primary">
                Quiero mi nueva sonrisa
              </a>
              <a href="#services" className="btn-outline">
                Nuestros Servicios
              </a>
            </div>

            <StatsBar />
          </div>

          {/* Right: 3D Tooth */}
          <div className="relative flex items-center justify-center">
            <div
              className="relative w-full max-w-lg h-[520px] lg:h-[600px] animate-fade-up-delay-2"
            >
              {/* Glow behind tooth */}
              <div
                className="absolute inset-0 rounded-full blur-3xl opacity-25 animate-pulse-gentle"
                style={{ background: "radial-gradient(ellipse, hsl(199,80%,60%), transparent 70%)" }}
              />

              {/* 3D Canvas: si falla WebGL/3D, se muestra placeholder y el resto de la página sigue */}
              <ErrorBoundary
                fallback={
                  <div className="w-full h-full min-h-[400px] flex items-center justify-center rounded-2xl bg-secondary/50 border border-border">
                    <div className="text-center px-4">
                      <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-4xl">🦷</span>
                      </div>
                      <p className="text-sm font-medium text-foreground">Aesthetic Dent</p>
                      <p className="text-xs text-muted-foreground mt-1">Visualización 3D no disponible en este dispositivo</p>
                    </div>
                  </div>
                }
              >
                <Suspense
                  fallback={
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                    </div>
                  }
                >
                  <ToothScene />
                </Suspense>
              </ErrorBoundary>
            </div>

            {/* Floating badge */}
            <div className="absolute top-6 right-0 dental-card px-4 py-3 flex items-center gap-2 animate-float">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm font-medium text-foreground">
                Aceptamos Pacientes Nuevos
              </span>
            </div>

            {/* Second floating badge */}
            <div className="absolute bottom-16 left-0 dental-card px-4 py-3 animate-float" style={{ animationDelay: "1s" }}>
              <div className="text-xs text-muted-foreground">Última Tecnología</div>
              <div className="font-bold text-primary text-sm">Rayos X Digitales & Escaneos 3D</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#services"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
      >
        <span className="text-xs tracking-widest uppercase">Desplazar</span>
        <ChevronDown className="w-5 h-5" />
      </a>
    </section>
  );
}
