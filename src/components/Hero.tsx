"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import TextScramble from "./TextScramble";
import TerminalTypewriter from "./TerminalTypewriter";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] grid-bg overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-[5%] top-[20%] h-[500px] w-[500px] rounded-full bg-violet-dim/10 blur-[160px]" />
        <div className="absolute bottom-[5%] right-[10%] h-[300px] w-[300px] rounded-full bg-gold/[0.04] blur-[100px]" />
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 pt-28 pb-16 md:grid-cols-[1.3fr_1fr] md:items-center md:gap-16 md:pt-36 md:pb-24 lg:gap-20">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Status badge */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-wider text-muted-light">
              <TextScramble
                phrases={[
                  "2,847 TAREAS AUTOMATIZADAS HOY",
                  "120+ EMPRESAS CONECTADAS",
                  "99.7% UPTIME ULTIMO MES",
                  "LATENCIA PROMEDIO: 14ms",
                ]}
                intervalMs={3500}
              />
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight leading-[1.08] md:text-[3.5rem] lg:text-[4rem]">
            <span className="text-cream">Ingenieria de</span>
            <br />
            <span className="text-gold">automatizacion</span>
            <br />
            <span className="text-cream/50">para empresas que</span>
            <br />
            <span className="text-cream">escalan en serio.</span>
          </h1>

          <p className="mt-6 max-w-[50ch] font-[family-name:var(--font-body)] text-base leading-relaxed text-muted-light">
            Diagnosticamos tu operacion. Conectamos tus sistemas. Eliminamos
            cada proceso manual que frena a tu equipo. Resultados medibles
            en semanas.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#contacto"
              className="group inline-flex items-center justify-center gap-2.5 rounded-lg border border-gold/30 bg-gold/[0.08] px-6 py-3.5 font-[family-name:var(--font-mono)] text-sm font-medium text-gold transition-all duration-200 hover:border-gold/50 hover:bg-gold/[0.14] active:scale-[0.98] active:-translate-y-[1px]"
            >
              Iniciar diagnostico gratuito
              <ArrowRight
                size={14}
                weight="bold"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#proceso"
              className="inline-flex items-center justify-center px-4 py-3.5 font-[family-name:var(--font-mono)] text-xs text-muted transition-colors hover:text-cream"
            >
              Ver arquitectura
            </a>
          </div>

          {/* Metric strip */}
          <div className="mt-14 grid grid-cols-3 gap-6 border-t border-border pt-6">
            {[
              { value: "42h", label: "ahorro /semana" },
              { value: "6.2x", label: "ROI promedio" },
              { value: "14ms", label: "latencia media" },
            ].map((m) => (
              <div key={m.label}>
                <p className="font-[family-name:var(--font-mono)] text-2xl font-semibold tracking-tight text-gold">
                  {m.value}
                </p>
                <p className="mt-1 font-[family-name:var(--font-mono)] text-[10px] tracking-wider text-muted">
                  {m.label.toUpperCase()}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right - Terminal */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="hidden md:block"
        >
          <TerminalTypewriter />

          {/* Mini status cards below terminal */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-border bg-surface p-4">
              <p className="font-[family-name:var(--font-mono)] text-[10px] tracking-wider text-muted">
                WORKFLOWS ACTIVOS
              </p>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-xl font-semibold text-cream">
                847
              </p>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="font-[family-name:var(--font-mono)] text-[10px] text-emerald-400/70">
                  +12.3% vs mes anterior
                </span>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-surface p-4">
              <p className="font-[family-name:var(--font-mono)] text-[10px] tracking-wider text-muted">
                ERRORES CAPTURADOS
              </p>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-xl font-semibold text-cream">
                0
              </p>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-dim" />
                <span className="font-[family-name:var(--font-mono)] text-[10px] text-gold-dim">
                  ultimas 24h
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom border line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  );
}
