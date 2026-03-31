"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";

export default function CTA() {
  return (
    <section id="contacto" className="py-32 md:py-44">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-12 md:grid-cols-[2fr_1fr] md:items-end md:gap-16"
        >
          <div>
            <p className="mb-6 font-[family-name:var(--font-body)] text-sm font-medium text-muted">
              Empezar
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,7vw,6rem)] font-bold leading-[0.92] tracking-tight text-fg">
              Tu competencia
              <br />
              ya automatizo.
              <br />
              <span className="italic text-gold">Es tu turno.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-6 md:items-end">
            <a
              href="#"
              className="group inline-flex items-center gap-3 rounded-full bg-fg px-8 py-5 font-[family-name:var(--font-display)] text-base font-semibold text-bg transition-all duration-200 hover:bg-fg/85 active:scale-[0.97] active:-translate-y-[1px]"
            >
              Agendar llamada gratuita
              <ArrowUpRight
                size={18}
                weight="bold"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <p className="font-[family-name:var(--font-body)] text-sm text-muted md:text-right">
              30 minutos. Sin compromiso.
              <br />
              Sin tarjeta. Sin letra chica.
            </p>
          </div>
        </motion.div>

        {/* Large decorative rule */}
        <div className="mt-24 h-px w-full bg-border md:mt-32" />

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4"
        >
          {[
            { value: "+120", label: "Empresas" },
            { value: "40h", label: "Ahorro semanal" },
            { value: "6.2x", label: "ROI promedio" },
            { value: "97%", label: "Retencion" },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-fg md:text-4xl">
                {s.value}
              </p>
              <p className="mt-2 font-[family-name:var(--font-body)] text-sm text-muted">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
