"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Pasamos de dedicar 3 personas a facturacion a que se haga sola. El ROI lo vimos en el primer mes.",
    name: "Valentina Ruiz Montoya",
    role: "COO",
    company: "Distribuidora Atlantis",
    metric: "-72% costo operativo",
    initials: "VR",
  },
  {
    quote:
      "Nos automatizaron todo el onboarding de clientes. Lo que tardaba 4 dias ahora pasa en 20 minutos.",
    name: "Marcos Delucchi",
    role: "Director",
    company: "Estudio Contable MDL",
    metric: "96% menos tiempo de onboarding",
    initials: "MD",
  },
  {
    quote:
      "Cada vez que sumamos un producto nuevo, adaptan los flujos en dias. El soporte es otra cosa.",
    name: "Carolina Rivas Etcheverry",
    role: "Head of Ops",
    company: "Frete Logistica",
    metric: "3.8x ROI en 90 dias",
    initials: "CR",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="mb-16">
          <p className="mb-3 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.2em] text-gold-dim">
            // CASOS DE EXITO
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight leading-tight text-cream md:text-5xl">
            En produccion,
            <br />
            con resultados.
          </h2>
        </div>

        {/* Zig-zag layout: 2 cols alternating */}
        <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
          {/* Left - first testimonial (large) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="row-span-2 flex flex-col justify-between rounded-xl border border-border bg-surface p-8 md:p-10"
          >
            <div>
              <div className="mb-6 inline-block rounded-md border border-gold/20 bg-gold/[0.06] px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] tracking-wider text-gold">
                {testimonials[0].metric}
              </div>
              <p className="font-[family-name:var(--font-body)] text-lg leading-relaxed text-cream/80 md:text-xl">
                &ldquo;{testimonials[0].quote}&rdquo;
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3 border-t border-border-subtle pt-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-base font-[family-name:var(--font-mono)] text-[10px] font-semibold text-gold">
                {testimonials[0].initials}
              </div>
              <div>
                <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-cream">
                  {testimonials[0].name}
                </p>
                <p className="font-[family-name:var(--font-mono)] text-[11px] text-muted">
                  {testimonials[0].role}, {testimonials[0].company}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right - two smaller cards stacked */}
          {testimonials.slice(1).map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.4,
                delay: (i + 1) * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 md:p-8"
            >
              <div>
                <div className="mb-4 inline-block rounded-md border border-gold/20 bg-gold/[0.06] px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] tracking-wider text-gold">
                  {t.metric}
                </div>
                <p className="font-[family-name:var(--font-body)] text-sm leading-relaxed text-cream/70">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 flex items-center gap-3 border-t border-border-subtle pt-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-base font-[family-name:var(--font-mono)] text-[9px] font-semibold text-gold">
                  {t.initials}
                </div>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-xs font-semibold text-cream">
                    {t.name}
                  </p>
                  <p className="font-[family-name:var(--font-mono)] text-[10px] text-muted">
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
