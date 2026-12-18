const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Pequena animação do indicador visual, respeitando a preferência por movimento reduzido.
const counter = document.querySelector(".counter");
if (counter && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let current = 0;
  const target = Number(counter.dataset.target);
  const timer = setInterval(() => {
    current += 4;
    counter.textContent = Math.min(current, target);
    if (current >= target) clearInterval(timer);
  }, 24);
} else if (counter) {
  counter.textContent = counter.dataset.target;
}
