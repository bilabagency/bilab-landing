"use client";

import { motion } from "framer-motion";

const results = [
  {
    metric: "42h",
    unit: "/semana",
    label: "Trabajo manual eliminado",
    detail: "Medido en los primeros 60 dias de implementacion",
    bar: 84,
  },
  {
    metric: "3.2",
    unit: "x",
    label: "Velocidad de cierre operativo",
    detail: "Comparado con flujos manuales pre-automatizacion",
    bar: 72,
  },
  {
    metric: "89",
    unit: "%",
    label: "Reduccion de errores en data entry",
    detail: "Basado en auditorias post-implementacion",
    bar: 89,
  },
  {
    metric: "$47K",
    unit: "/ano",
    label: "Ahorro operativo por empresa",
    detail: "Calculado sobre costos operativos directos",
    bar: 67,
  },
];

export default function Results() {
  return (
    <section id="resultados" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.2em] text-gold-dim">
            // METRICAS DE IMPACTO
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight leading-tight text-cream md:text-5xl">
            Datos, no promesas.
          </h2>
          <p className="mt-4 max-w-[50ch] font-[family-name:var(--font-body)] text-base leading-relaxed text-muted-light">
            Cada metrica viene de proyectos reales, auditados, con empresas
            que operan en produccion.
          </p>
        </div>

        <div className="space-y-0 divide-y divide-border">
          {results.map((r, i) => (
            <motion.div
              key={r.metric}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.4,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group grid items-center gap-6 py-8 md:grid-cols-[120px_1fr_1.5fr] md:gap-10"
            >
              {/* Metric */}
              <div>
                <span className="font-[family-name:var(--font-mono)] text-4xl font-semibold tracking-tight text-gold md:text-5xl">
                  {r.metric}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-sm text-gold-dim">
                  {r.unit}
                </span>
              </div>

              {/* Label + detail */}
              <div>
                <p className="font-[family-name:var(--font-display)] text-base font-semibold text-cream">
                  {r.label}
                </p>
                <p className="mt-1 font-[family-name:var(--font-body)] text-sm text-muted">
                  {r.detail}
                </p>
              </div>

              {/* Progress bar */}
              <div className="hidden md:block">
                <div className="h-1 w-full overflow-hidden rounded-full bg-border">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-gold-dim to-gold"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${r.bar}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <div className="mt-2 flex justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] text-muted">
                    0
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[10px] text-muted">
                    objetivo
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
