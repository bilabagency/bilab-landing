"use client";

import { motion } from "framer-motion";
import {
  MagnifyingGlass,
  PencilSimpleLine,
  Rocket,
  Headset,
} from "@phosphor-icons/react";

const steps = [
  {
    number: "01",
    icon: MagnifyingGlass,
    title: "Diagnostico",
    description:
      "Mapeamos tu operacion, detectamos cuellos de botella y cuantificamos el costo de cada proceso manual.",
    duration: "WEEK 1",
    output: "Reporte de oportunidades + estimacion de ahorro",
  },
  {
    number: "02",
    icon: PencilSimpleLine,
    title: "Arquitectura",
    description:
      "Disenamos los flujos, elegimos el stack de herramientas y definimos integraciones, reglas y triggers.",
    duration: "WEEK 2-3",
    output: "Blueprint tecnico + timeline de implementacion",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Deploy",
    description:
      "Construimos, testeamos y desplegamos. Tu equipo empieza a operar con el nuevo sistema.",
    duration: "WEEK 3-5",
    output: "Sistema en produccion + metricas de validacion",
  },
  {
    number: "04",
    icon: Headset,
    title: "Iteracion",
    description:
      "Monitoreamos, optimizamos y escalamos. Si tu negocio cambia, las automatizaciones evolucionan.",
    duration: "ONGOING",
    output: "Reports mensuales + ajustes proactivos",
  },
];

export default function Process() {
  return (
    <section id="proceso" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.2em] text-gold-dim">
            // PROTOCOLO DE EJECUCION
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight leading-tight text-cream md:text-5xl">
            De diagnostico a
            <br />
            produccion en semanas.
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line connector */}
          <div className="absolute left-[19px] top-0 hidden h-full w-px bg-gradient-to-b from-border via-gold-dim/20 to-border md:block" />

          <div className="space-y-2">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group grid gap-6 rounded-xl border border-border-subtle bg-surface/50 p-6 transition-colors duration-300 hover:border-border hover:bg-surface md:grid-cols-[40px_1fr_1.5fr] md:items-start md:gap-8 md:p-8"
              >
                {/* Step indicator */}
                <div className="flex items-center gap-4 md:flex-col md:gap-2">
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-base font-[family-name:var(--font-mono)] text-xs font-semibold text-gold transition-colors duration-300 group-hover:border-gold/30">
                    {step.number}
                  </div>
                  <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.15em] text-muted md:hidden">
                    {step.duration}
                  </span>
                </div>

                {/* Content */}
                <div>
                  <div className="mb-1 flex items-center gap-3">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-cream">
                      {step.title}
                    </h3>
                    <span className="hidden font-[family-name:var(--font-mono)] text-[10px] tracking-[0.15em] text-muted md:inline">
                      {step.duration}
                    </span>
                  </div>
                  <p className="font-[family-name:var(--font-body)] text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>

                {/* Output */}
                <div className="rounded-lg border border-border-subtle bg-base px-4 py-3">
                  <p className="mb-1 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.15em] text-muted">
                    OUTPUT
                  </p>
                  <p className="font-[family-name:var(--font-body)] text-sm text-cream/70">
                    {step.output}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
