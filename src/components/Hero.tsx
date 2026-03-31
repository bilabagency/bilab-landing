"use client";

import { motion } from "framer-motion";
import { ArrowDownRight } from "@phosphor-icons/react";
import Marquee from "./Marquee";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col">
      {/* Main content */}
      <div className="flex flex-1 flex-col justify-end px-6 pt-28 pb-16 md:px-10 md:pt-36 md:pb-20">
        <div className="mx-auto w-full max-w-[1400px]">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 font-[family-name:var(--font-body)] text-sm font-medium tracking-wide text-muted md:mb-10"
          >
            Agencia de automatizacion empresarial
          </motion.p>

          {/* Giant headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,8vw,7rem)] font-bold leading-[0.95] tracking-tight text-fg"
          >
            Tu equipo
            <br />
            merece trabajar
            <br />
            en lo que{" "}
            <span className="italic text-gold">importa.</span>
          </motion.h1>

          {/* Bottom row: description + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid gap-8 md:mt-20 md:grid-cols-[1fr_auto] md:items-end"
          >
            <p className="max-w-[42ch] font-[family-name:var(--font-body)] text-base leading-relaxed text-muted-dark md:text-lg">
              Eliminamos cada proceso manual que frena tu operacion. Conectamos
              sistemas, automatizamos flujos y liberamos horas para tu equipo.
            </p>

            <a
              href="#contacto"
              className="group inline-flex items-center gap-3 self-end font-[family-name:var(--font-body)] text-sm font-semibold text-fg transition-colors hover:text-gold"
            >
              Agendar diagnostico gratuito
              <ArrowDownRight
                size={18}
                weight="bold"
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Marquee band */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Marquee />
      </motion.div>
    </section>
  );
}
