
// =================================
// NEON WEB - JAVASCRIPT
// =================================

// EFEITO DE DIGITAÇÃO
const titulo = document.querySelector(".conteudo h1");

if (titulo) {
    titulo.style.animation = "aparecer 1s ease";
}

// ANIMAÇÃO AO ROLAR A PÁGINA
const elementos = document.querySelectorAll(".card");

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
        }
    });
}, {
    threshold: 0.2
});

elementos.forEach((elemento) => {
    observador.observe(elemento);
});

// EFEITO NOS BOTÕES
const botoes = document.querySelectorAll(".botao");

botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
        botao.style.transform = "scale(0.95)";

        setTimeout(() => {
            botao.style.transform = "";
        }, 150);
    });
});

// ANO AUTOMÁTICO NO RODAPÉ
const rodape = document.querySelector("footer p");

if (rodape) {
    rodape.textContent =
        `© ${new Date().getFullYear()} NEON WEB - Todos os direitos reservados.`;
}

// MENU INTERATIVO
const links = document.querySelectorAll("nav a");

links.forEach((link) => {
    link.addEventListener("click", () => {
        links.forEach((item) => {
            item.classList.remove("ativo");
        });

        link.classList.add("ativo");
    });
});

// MENSAGEM NO CONSOLE
console.log("NEON WEB carregado com sucesso!");
