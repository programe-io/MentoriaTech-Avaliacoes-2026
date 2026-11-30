
// Menu responsivo
const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// Fechar menu ao clicar em um link
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});

// Formulário de contato
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;

    document.getElementById("resultado").textContent =
        `Obrigado, ${nome}! Sua mensagem foi preenchida com sucesso.`;

    form.reset();
});
