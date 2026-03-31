"use client";

import { motion } from "framer-motion";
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
    tag: "WORKFLOWS",
    title: "Flujos automaticos",
    description:
      "Workflows que conectan tus herramientas y eliminan tareas manuales de la operacion diaria.",
    stat: "340+ flujos desplegados",
  },
  {
    icon: Robot,
    tag: "IA",
    title: "Agentes inteligentes",
    description:
      "Agentes que responden consultas, clasifican datos y toman decisiones operativas sin intervencion.",
    stat: "97.2% precision",
  },
  {
    icon: Database,
    tag: "DATA",
    title: "Datos centralizados",
    description:
      "Informacion dispersa unificada en un solo lugar con dashboards en tiempo real.",
    stat: "Latencia < 20ms",
  },
  {
    icon: Plugs,
    tag: "API",
    title: "Integraciones custom",
    description:
      "Conectamos cualquier plataforma: CRM, facturacion, logistica, comunicacion.",
    stat: "200+ conectores",
  },
  {
    icon: EnvelopeSimple,
    tag: "COMMS",
    title: "Comunicacion auto",
    description:
      "Emails, notificaciones y seguimientos que se disparan solos en el momento exacto.",
    stat: "98.7% delivery rate",
  },
  {
    icon: ChartLineUp,
    tag: "ANALYTICS",
    title: "Reportes automaticos",
    description:
      "Reportes que se generan y envian solos. Tu equipo lee insights, no arma planillas.",
    stat: "Generacion en < 3s",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        {/* Header */}
        <div className="mb-16 grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-end">
          <div>
            <p className="mb-3 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.2em] text-gold-dim">
              // CAPACIDADES
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight leading-tight text-cream md:text-5xl">
              Stack completo de
              <br />
              automatizacion.
            </h2>
          </div>
          <p className="max-w-[50ch] font-[family-name:var(--font-body)] text-base leading-relaxed text-muted-light md:text-right">
            Cada modulo esta disenado para operar de forma independiente o como
            parte de un sistema integrado. Sin dependencias, sin fricciones.
          </p>
        </div>

        {/* Grid - asymmetric 2fr 1fr 1fr pattern */}
        <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border">
          {/* Row 1 */}
          <div className="grid md:grid-cols-[2fr_1fr_1fr]">
            {services.slice(0, 3).map((s, i) => (
              <motion.div
                key={s.tag}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between bg-surface p-6 transition-colors duration-300 hover:bg-surface-raised md:p-8"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-base">
                      <s.icon size={16} className="text-muted transition-colors duration-300 group-hover:text-gold" />
                    </div>
                    <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.15em] text-muted">
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="mb-2 font-[family-name:var(--font-display)] text-base font-semibold text-cream">
                    {s.title}
                  </h3>
                  <p className="font-[family-name:var(--font-body)] text-sm leading-relaxed text-muted">
                    {s.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-border-subtle pt-4">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-gold-dim">
                    {s.stat}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
          {/* Row 2 */}
          <div className="grid md:grid-cols-[1fr_1fr_2fr]">
            {services.slice(3, 6).map((s, i) => (
              <motion.div
                key={s.tag}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (i + 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between bg-surface p-6 transition-colors duration-300 hover:bg-surface-raised md:p-8"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-base">
                      <s.icon size={16} className="text-muted transition-colors duration-300 group-hover:text-gold" />
                    </div>
                    <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.15em] text-muted">
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="mb-2 font-[family-name:var(--font-display)] text-base font-semibold text-cream">
                    {s.title}
                  </h3>
                  <p className="font-[family-name:var(--font-body)] text-sm leading-relaxed text-muted">
                    {s.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-border-subtle pt-4">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-gold-dim">
                    {s.stat}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
