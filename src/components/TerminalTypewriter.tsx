"use client";

import React, { useEffect, useState, useRef } from "react";

const commands = [
  { prompt: "bilab scan --target operaciones", output: "Detectados 14 procesos manuales redundantes" },
  { prompt: "bilab automate --priority high", output: "3 workflows desplegados. Ahorro estimado: 28h/sem" },
  { prompt: "bilab connect --crm --facturacion --logistica", output: "Integraciones activas: 3/3. Latencia: 12ms" },
  { prompt: "bilab report --roi --period 90d", output: "ROI acumulado: 6.2x. Tareas automatizadas: 2,847" },
];

const TerminalTypewriter = React.memo(function TerminalTypewriter() {
  const [lines, setLines] = useState<{ type: "cmd" | "out"; text: string }[]>([]);
  const [currentText, setCurrentText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const cmdIndexRef = useRef(0);
  const charIndexRef = useRef(0);
  const phaseRef = useRef<"typing" | "output" | "pause">("typing");

  useEffect(() => {
    const tick = () => {
      const cmd = commands[cmdIndexRef.current];

      if (phaseRef.current === "typing") {
        if (charIndexRef.current <= cmd.prompt.length) {
          setCurrentText(cmd.prompt.slice(0, charIndexRef.current));
          charIndexRef.current++;
          setIsTyping(true);
          return 35 + Math.random() * 25;
        } else {
          phaseRef.current = "output";
          setLines((prev) => [...prev, { type: "cmd", text: cmd.prompt }]);
          setCurrentText("");
          setIsTyping(false);
          return 400;
        }
      }

      if (phaseRef.current === "output") {
        setLines((prev) => [...prev, { type: "out", text: cmd.output }]);
        phaseRef.current = "pause";
        return 1200;
      }

      if (phaseRef.current === "pause") {
        cmdIndexRef.current = (cmdIndexRef.current + 1) % commands.length;
        charIndexRef.current = 0;
        phaseRef.current = "typing";

        if (cmdIndexRef.current === 0) {
          setLines([]);
        }
        return 300;
      }

      return 100;
    };

    let timeout: NodeJS.Timeout;
    const loop = () => {
      const delay = tick();
      timeout = setTimeout(loop, delay);
    };
    loop();

    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="rounded-xl border border-border bg-base p-5 font-[family-name:var(--font-mono)] text-xs leading-relaxed">
      <div className="mb-3 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
        <span className="ml-2 text-[10px] text-muted">bilab-cli v3.1.4</span>
      </div>
      <div className="space-y-1">
        {lines.slice(-8).map((line, i) => (
          <div key={`${i}-${line.text.slice(0, 10)}`}>
            {line.type === "cmd" ? (
              <p>
                <span className="text-gold-dim">$</span>{" "}
                <span className="text-cream/70">{line.text}</span>
              </p>
            ) : (
              <p className="text-emerald-400/70">{line.text}</p>
            )}
          </div>
        ))}
        {isTyping && (
          <p>
            <span className="text-gold-dim">$</span>{" "}
            <span className="text-cream/70">{currentText}</span>
            <span className="animate-pulse text-gold">_</span>
          </p>
        )}
      </div>
    </div>
  );
});

export default TerminalTypewriter;
