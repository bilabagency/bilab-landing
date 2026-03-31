"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Diagnostico",
    description:
      "Mapeamos tu operacion actual. Detectamos cuellos de botella. Cuantificamos el costo de cada proceso manual.",
    duration: "1 semana",
  },
  {
    number: "02",
    title: "Arquitectura",
    description:
      "Disenamos los flujos automatizados. Elegimos herramientas. Definimos integraciones, reglas y triggers.",
    duration: "2 semanas",
  },
  {
    number: "03",
    title: "Implementacion",
    description:
      "Construimos, testeamos y desplegamos. Tu equipo empieza a operar con el nuevo sistema.",
    duration: "2 semanas",
  },
  {
    number: "04",
    title: "Evolucion",
    description:
      "Monitoreamos. Optimizamos. Escalamos. Si tu negocio cambia, las automatizaciones cambian con vos.",
    duration: "Continuo",
  },
];

export default function Process() {
  return (
    <section id="proceso" className="py-32 md:py-44">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-20 md:mb-28 md:pl-[20vw]">
          <p className="mb-4 font-[family-name:var(--font-body)] text-sm font-medium text-muted">
            Metodo
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[0.95] tracking-tight text-fg">
            Cuatro fases.
            <br />
            Cero improvisacion.
          </h2>
        </div>

        <div className="space-y-0">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group grid gap-6 border-t border-border py-10 md:grid-cols-[100px_1fr_2fr_120px] md:items-baseline md:gap-10 md:py-14"
            >
              <span className="font-[family-name:var(--font-display)] text-4xl font-bold text-border transition-colors duration-500 group-hover:text-gold md:text-5xl">
                {step.number}
              </span>

              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-fg md:text-3xl">
                {step.title}
              </h3>

              <p className="max-w-[45ch] font-[family-name:var(--font-body)] text-base leading-relaxed text-muted-dark">
                {step.description}
              </p>

              <span className="font-[family-name:var(--font-body)] text-sm text-muted md:text-right">
                {step.duration}
              </span>
            </motion.div>
          ))}
          <div className="border-t border-border" />
        </div>
      </div>
    </section>
  );
}
