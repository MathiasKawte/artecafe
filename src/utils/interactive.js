export function initInteractions() {
  // --- Cursor personalizado ---
  const cursorOuter = document.getElementById("cursorOuter");
  const cursorInner = document.getElementById("cursorInner");

  let mouseX = 0, mouseY = 0;
  let outerX = 0, outerY = 0;
  let innerX = 0, innerY = 0;

  // Detectar móvil
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
  if (isMobile) return;

  // --- Movimiento del cursor ---
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // --- Animar cursores ---
  function animateCursors() {
    outerX += (mouseX - outerX) * 0.1;
    outerY += (mouseY - outerY) * 0.1;
    if (cursorOuter) {
      cursorOuter.style.left = outerX - 16 + "px";
      cursorOuter.style.top = outerY - 16 + "px";
    }

    innerX += (mouseX - innerX) * 0.6;
    innerY += (mouseY - innerY) * 0.6;
    if (cursorInner) {
      cursorInner.style.left = innerX - 3 + "px";
      cursorInner.style.top = innerY - 4 + "px";
    }

    requestAnimationFrame(animateCursors);
  }
  animateCursors();

  // --- Scroll suave en enlaces con ancla ---
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (ev) => {
      ev.preventDefault();
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const targetId = href.slice(1);
      const target = document.getElementById(targetId);
      if (!target) return;

      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // --- Hover visual ---
  const hoverElements = document.querySelectorAll(
    "a, .artwork, .service-card, .whatsapp, .book-visual, button, input"
  );
  hoverElements.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      if (cursorOuter) cursorOuter.classList.add("hover");
      if (cursorInner) cursorInner.style.transform = "scale(2) rotate(45deg)";
    });
    el.addEventListener("mouseleave", () => {
      if (cursorOuter) cursorOuter.classList.remove("hover");
      if (cursorInner) cursorInner.style.transform = "scale(1) rotate(0deg)";
    });
  });
}
