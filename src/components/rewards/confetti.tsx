"use client";

import { useEffect, useCallback } from "react";
import confetti from "canvas-confetti";
import { useUIStore } from "@/stores/ui-store";

export function ConfettiProvider() {
  const showConfetti = useUIStore((s) => s.showConfetti);

  const fireConfetti = useCallback(() => {
    const duration = 2000;
    const animationEnd = Date.now() + duration;

    const randomInRange = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        clearInterval(interval);
        return;
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        particleCount,
        startVelocity: 30,
        spread: 360,
        origin: {
          x: randomInRange(0.2, 0.8),
          y: Math.random() - 0.2,
        },
        colors: [
          "#7C3AED",
          "#A855F7",
          "#06B6D4",
          "#22C55E",
          "#F59E0B",
          "#EC4899",
        ],
        shapes: ["circle", "square"],
        gravity: 0.8,
        scalar: randomInRange(0.8, 1.2),
        drift: randomInRange(-0.5, 0.5),
      });
    }, 200);
  }, []);

  useEffect(() => {
    if (showConfetti) {
      fireConfetti();
    }
  }, [showConfetti, fireConfetti]);

  return null;
}
