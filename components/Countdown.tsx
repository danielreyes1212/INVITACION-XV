"use client";

import { useEffect, useState } from "react";

function calculate(target: string) {
  const distance = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    días: Math.floor(distance / 86400000),
    horas: Math.floor((distance / 3600000) % 24),
    minutos: Math.floor((distance / 60000) % 60),
    segundos: Math.floor((distance / 1000) % 60),
  };
}

export default function Countdown({ target }: { target: string }) {
  const [left, setLeft] = useState(() => calculate(target));

  useEffect(() => {
    const timer = window.setInterval(() => setLeft(calculate(target)), 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  return (
    <div className="countdown-grid" aria-label="Cuenta regresiva">
      {Object.entries(left).map(([label, value]) => (
        <div className="countdown-item" key={label}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
