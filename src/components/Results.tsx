"use client";

import { motion } from "framer-motion";

const results = [
  { metric: "42h", label: "de trabajo manual eliminadas por semana" },
  { metric: "3.2x", label: "mas rapido el cierre de procesos" },
  { metric: "89%", label: "menos errores en data entry" },
  { metric: "$47K", label: "ahorro operativo anual promedio" },
];

export default function Results() {
  return (
    <section id="resultados" className="bg-fg py-32 md:py-44">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Header */}
        <div className="mb-20 md:mb-28">
          <p className="mb-4 font-[family-name:var(--font-body)] text-sm font-medium text-gold-light/60">
            Impacto medido
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[0.95] tracking-tight text-bg">
            Numeros de
            <br />
            produccion real.
          </h2>
        </div>

        {/* Metrics - giant numbers */}
        <div className="grid grid-cols-1 gap-0 divide-y divide-bg/10 md:grid-cols-2 md:divide-y-0">
          {results.map((r, i) => (
            <motion.div
              key={r.metric}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`py-10 md:py-14 ${
                i % 2 === 0 ? "md:pr-16" : "md:pl-16 md:border-l md:border-bg/10"
              } ${i < 2 ? "md:border-b md:border-bg/10" : ""}`}
            >
              <p className="font-[family-name:var(--font-display)] text-[clamp(3rem,8vw,6.5rem)] font-bold leading-none tracking-tight text-gold-light">
                {r.metric}
              </p>
              <p className="mt-4 max-w-[30ch] font-[family-name:var(--font-body)] text-base leading-relaxed text-bg/50">
                {r.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
