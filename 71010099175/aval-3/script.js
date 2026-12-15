
// Menu mobile
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Fechar menu ao clicar em um link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Formulário de orçamento pelo WhatsApp
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const servico = document.getElementById("servico").value;
    const cidade = document.getElementById("cidade").value;
    const mensagem = document.getElementById("mensagem").value;

    // SUBSTITUA PELO NÚMERO DA EMPRESA
    const numeroWhatsApp = "5586999999999";

    const texto = `Olá! Gostaria de solicitar um orçamento.

Nome: ${nome}
Telefone: ${telefone}
Serviço: ${servico}
Cidade: ${cidade}
Descrição: ${mensagem}`;

    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank");
});

// Botão flutuante do WhatsApp
const whatsappButton = document.getElementById("whatsappButton");

whatsappButton.addEventListener("click", function(event) {
    event.preventDefault();

    // SUBSTITUA PELO NÚMERO DA EMPRESA
    const numeroWhatsApp = "5586999999999";

    window.open(`https://wa.me/${numeroWhatsApp}`, "_blank");
});
