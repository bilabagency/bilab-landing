"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "@phosphor-icons/react";

export default function CTA() {
  return (
    <section id="contacto" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-xl border border-border bg-surface"
        >
          {/* Background grid */}
          <div className="absolute inset-0 grid-bg opacity-50" />
          {/* Glow */}
          <div className="absolute left-1/2 top-0 h-[300px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.04] blur-[100px]" />

          <div className="relative grid gap-10 p-8 md:grid-cols-[1.4fr_1fr] md:items-center md:gap-16 md:p-16">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-border bg-base px-3 py-1.5">
                <Terminal size={12} className="text-gold-dim" />
                <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-wider text-muted">
                  DIAGNOSTICO GRATUITO / 30 MIN
                </span>
              </div>

              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight leading-tight text-cream md:text-5xl">
                Tu competencia ya
                <br />
                automatizo.
                <br />
                <span className="text-gold">Es tu turno.</span>
              </h2>

              <p className="mt-5 max-w-[48ch] font-[family-name:var(--font-body)] text-base leading-relaxed text-muted-light">
                En 30 minutos mapeamos tu operacion y te mostramos exactamente
                que se puede automatizar y cuanto vas a recuperar.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {/* Terminal-style CTA */}
              <a
                href="#"
                className="group flex items-center justify-between rounded-lg border border-gold/25 bg-gold/[0.06] px-6 py-4 transition-all duration-200 hover:border-gold/40 hover:bg-gold/[0.1] active:scale-[0.98] active:-translate-y-[1px]"
              >
                <div className="flex items-center gap-3">
                  <span className="font-[family-name:var(--font-mono)] text-sm text-gold-dim">
                    $
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-sm font-medium text-gold">
                    bilab init --diagnostico
                  </span>
                </div>
                <ArrowRight
                  size={14}
                  weight="bold"
                  className="text-gold-dim transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-border-subtle bg-base px-4 py-3 text-center">
                  <p className="font-[family-name:var(--font-mono)] text-[10px] text-muted">
                    SIN TARJETA
                  </p>
                </div>
                <div className="rounded-lg border border-border-subtle bg-base px-4 py-3 text-center">
                  <p className="font-[family-name:var(--font-mono)] text-[10px] text-muted">
                    SIN PERMANENCIA
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
