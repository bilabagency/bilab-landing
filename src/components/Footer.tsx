"use client";

import { LinkedinLogo, TwitterLogo, EnvelopeSimple } from "@phosphor-icons/react";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex items-center gap-4">
          <img
            src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/648WK3qUUy8DeS9NGDVH/media/2ab0c314-516c-4f26-8ad8-e35db41baf1b.png"
            alt="bi·lab"
            className="h-5 w-auto opacity-60"
          />
          <span className="font-[family-name:var(--font-mono)] text-[11px] text-muted">
            Ingenieria de automatizacion
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-gold/30 hover:text-gold"
            aria-label="LinkedIn"
          >
            <LinkedinLogo size={14} />
          </a>
          <a
            href="#"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-gold/30 hover:text-gold"
            aria-label="Twitter"
          >
            <TwitterLogo size={14} />
          </a>
          <a
            href="#"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-gold/30 hover:text-gold"
            aria-label="Email"
          >
            <EnvelopeSimple size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
