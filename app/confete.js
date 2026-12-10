"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega a lib sob demanda para não pesar no bundle inicial da página.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

// Constante fora do componente para não recriar o objeto a cada render.
const ESTILO_CONFETE = { position: "fixed", inset: 0, pointerEvents: "none" };

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (terminou) return;

    // Respeita quem prefere menos animação: nem carrega o confete.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTerminou(true);
      return;
    }

    let quadro = null;

    function atualizarTamanho() {
      if (quadro !== null) return;
      quadro = requestAnimationFrame(() => {
        quadro = null;
        setTamanho({ width: window.innerWidth, height: window.innerHeight });
      });
    }

    // O confete é decorativo: só começa quando o navegador estiver ocioso
    // (ou após 1s), deixando a hidratação e as interações em primeiro lugar.
    const agendar =
      window.requestIdleCallback ?? ((cb) => setTimeout(cb, 1));
    const cancelarAgendamento = window.cancelIdleCallback ?? clearTimeout;

    const agendamento = agendar(
      () => {
        atualizarTamanho();
        window.addEventListener("resize", atualizarTamanho);
      },
      { timeout: 1000 },
    );

    return () => {
      cancelarAgendamento(agendamento);
      window.removeEventListener("resize", atualizarTamanho);
      if (quadro !== null) cancelAnimationFrame(quadro);
    };
  }, [terminou]);

  if (!tamanho || terminou) return null;

  return (
    <Confetti
      width={tamanho.width}
      height={tamanho.height}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setTerminou(true)}
      style={ESTILO_CONFETE}
    />
  );
}
