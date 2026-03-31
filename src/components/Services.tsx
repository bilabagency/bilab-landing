"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  GitBranch,
  Robot,
  ChartLineUp,
  Database,
  Plugs,
  EnvelopeSimple,
} from "@phosphor-icons/react";

const services = [
  {
    icon: GitBranch,
    number: "01",
    title: "Flujos automaticos",
    description:
      "Workflows que conectan herramientas y eliminan tareas manuales. Disenados para tu operacion, no genericos.",
  },
  {
    icon: Robot,
    number: "02",
    title: "Agentes con IA",
    description:
      "Asistentes que clasifican datos, responden consultas y toman decisiones operativas de forma autonoma.",
  },
  {
    icon: Database,
    number: "03",
    title: "Datos unificados",
    description:
      "Informacion dispersa centralizada con dashboards en tiempo real. Una sola fuente de verdad.",
  },
  {
    icon: Plugs,
    number: "04",
    title: "Integraciones",
    description:
      "CRM, facturacion, logistica, comunicacion. Si tiene API, lo conectamos. Sin limites de plataforma.",
  },
  {
    icon: EnvelopeSimple,
    number: "05",
    title: "Comunicacion auto",
    description:
      "Emails, notificaciones y seguimientos que se disparan solos en el momento exacto.",
  },
  {
    icon: ChartLineUp,
    number: "06",
    title: "Reportes vivos",
    description:
      "Se generan y envian solos. Tu equipo deja de armar planillas y empieza a leer insights.",
  },
];

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-15%"]);

  return (
    <section id="servicios" className="py-32 md:py-44">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Header - massive left-aligned */}
        <div className="mb-20 grid gap-8 md:mb-28 md:grid-cols-[2fr_1fr] md:items-end">
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[0.95] tracking-tight text-fg">
            Automatizamos
            <br />
            cada capa de
            <br />
            tu operacion.
          </h2>
          <p className="font-[family-name:var(--font-body)] text-base leading-relaxed text-muted-dark md:text-right">
            Seis capacidades modulares. Operan independiente o como sistema
            integrado.
          </p>
        </div>
      </div>

      {/* Horizontal scroll strip */}
      <div ref={containerRef} className="overflow-hidden">
        <motion.div style={{ x }} className="flex gap-6 px-6 md:gap-8 md:px-10">
          {services.map((s, i) => (
            <motion.div
              key={s.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group w-[320px] shrink-0 md:w-[380px]"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="font-[family-name:var(--font-body)] text-xs font-medium text-muted">
                  {s.number}
                </span>
                <s.icon
                  size={20}
                  className="text-muted transition-colors duration-300 group-hover:text-gold"
                />
              </div>
              <div className="h-px w-full bg-border transition-colors duration-500 group-hover:bg-gold" />
              <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-fg">
                {s.title}
              </h3>
              <p className="mt-3 font-[family-name:var(--font-body)] text-sm leading-relaxed text-muted-dark">
                {s.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
