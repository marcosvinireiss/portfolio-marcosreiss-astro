// src/lib/lenis.ts

// Elementos com scroll interno: Se no futuro você adicionar um bloco de código longo, 
// modal ou tabela com barra de rolagem própria (overflow-y: auto), basta colocar o atributo 
// data-lenis-prevent nesse elemento HTML para que a rodinha do mouse role o elemento interno 
// em vez da página inteira.

import Lenis from "lenis";

let lenis: Lenis | null = null;

export function initLenis() {
  // Destrói instância anterior (útil caso ative View Transitions no futuro)
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }

  // Respeita a preferência de acessibilidade do usuário
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) return;

  lenis = new Lenis({
    autoRaf: true, // Gerencia o requestAnimationFrame automaticamente
    duration: 1.3, // Suavidade da inércia (padrão é 1.2)
    anchors: {
      offset: -100, // Compensa a altura do seu Header sticky
    },
  });

  // fecha o menu mobile (<details>) ao clicar em um link de âncora
  document.querySelectorAll('header details a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      const details = link.closest("details");
      if (details) details.removeAttribute("open");
    });
  });
}