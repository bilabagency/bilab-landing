"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&";

interface TextScrambleProps {
  phrases: string[];
  className?: string;
  intervalMs?: number;
}

const TextScramble = React.memo(function TextScramble({
  phrases,
  className = "",
  intervalMs = 4000,
}: TextScrambleProps) {
  const [displayText, setDisplayText] = useState(phrases[0]);
  const indexRef = useRef(0);
  const frameRef = useRef<number | null>(null);

  const scrambleTo = useCallback(
    (target: string) => {
      let iteration = 0;
      const maxIterations = target.length;

      const step = () => {
        const result = target
          .split("")
          .map((char, i) => {
            if (i < iteration) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("");

        setDisplayText(result);
        iteration += 1;

        if (iteration <= maxIterations) {
          frameRef.current = requestAnimationFrame(() => {
            setTimeout(step, 30);
          });
        }
      };

      step();
    },
    []
  );

  useEffect(() => {
    const interval = setInterval(() => {
      indexRef.current = (indexRef.current + 1) % phrases.length;
      scrambleTo(phrases[indexRef.current]);
    }, intervalMs);

    return () => {
      clearInterval(interval);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [phrases, intervalMs, scrambleTo]);

  return <span className={className}>{displayText}</span>;
});

export default TextScramble;
