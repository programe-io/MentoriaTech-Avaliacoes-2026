// MENSAGEM DE BOAS-VINDAS
function mensagem() {
    alert("🚀 Seja bem-vindo ao nosso site!");
}

// EFEITO DE DIGITAÇÃO
const titulo = document.querySelector("h1 span");

if (titulo) {
    const texto = titulo.textContent;
    titulo.textContent = "";

    let i = 0;

    function digitar() {
        if (i < texto.length) {
            titulo.textContent += texto.charAt(i);
            i++;
            setTimeout(digitar, 100);
        }
    }

    digitar();
}

// EFEITO NOS BOTÕES
const botoes = document.querySelectorAll("button");

botoes.forEach(botao => {
    botao.addEventListener("click", () => {
        botao.style.transform = "scale(0.95)";

        setTimeout(() => {
            botao.style.transform = "";
        }, 150);
    });
});

// ANIMAÇÃO AO ROLAR A PÁGINA
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (header) {
        if (window.scrollY > 50) {
            header.style.background = "#080d1a";
        } else {
            header.style.background = "#11182b";
        }
    }
});

// ANO AUTOMÁTICO NO RODAPÉ
const rodape = document.querySelector("footer p");

if (rodape) {
    rodape.textContent =
        `© ${new Date().getFullYear()} MeuSite. Todos os direitos reservados.`;
}

// ANIMAÇÃO DE ENTRADA
document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("carregado");
});

console.log("🚀 JavaScript carregado com sucesso!");