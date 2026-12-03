
// Menu mobile
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  const icon = menuToggle.querySelector("i");

  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

// Fechar menu ao clicar em um link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");

    const icon = menuToggle.querySelector("i");
    icon.classList.add("fa-bars");
    icon.classList.remove("fa-xmark");
  });
});

// Efeito de digitação
const words = [
  "Desenvolvedor Web",
  "Programador",
  "Criativo",
  "Apaixonado por Tecnologia"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const typing = document.getElementById("typing");
  const currentWord = words[wordIndex];

  typing.textContent = currentWord.substring(0, charIndex);

  if (!deleting) {
    charIndex++;

    if (charIndex > currentWord.length) {
      deleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();

// Ano automático
document.getElementById("year").textContent =
  new Date().getFullYear();

// Formulário de contato
document.getElementById("contact-form").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    return;
  }

  const phone = "5599999999999"; // Substitua pelo seu WhatsApp

  const text = `Olá! Meu nome é ${name}.
Meu e-mail: ${email}.
Mensagem: ${message}`;

  const whatsappURL =
    `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

  window.open(whatsappURL, "_blank");

  document.getElementById("form-status").textContent =
    "Mensagem preparada para envio pelo WhatsApp!";

  this.reset();
});
