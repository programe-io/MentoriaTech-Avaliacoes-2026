
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  menuToggle.textContent =
    navLinks.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});

// Ano automático
document.getElementById("year").textContent =
  new Date().getFullYear();

// WhatsApp
const numeroWhatsApp = "5586999999999";

const mensagem = encodeURIComponent(
  "Olá! Conheci a FID Social pelo site e gostaria de conhecer os serviços."
);

document.getElementById("whatsapp-link").href =
  `https://wa.me/${numeroWhatsApp}?text=${mensagem}`;

// Animação ao rolar a página
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(
  ".section, .service-card, .project-card"
).forEach(element => {
  element.classList.add("reveal");
  observer.observe(element);
});
