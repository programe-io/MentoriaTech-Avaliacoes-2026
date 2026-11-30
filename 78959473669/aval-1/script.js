
// MENSAGEM DO BOTÃO
function mensagem() {
    alert("🚀 Obrigado por visitar meu site!");
}

// EFEITO DE DIGITAÇÃO
const textos = [
    "Bem-vindo ao meu site!",
    "Criatividade e tecnologia!",
    "Explore novas possibilidades!"
];

let indice = 0;
let letra = 0;

function digitar() {
    const elemento = document.querySelector(".hero h2");

    if (!elemento) return;

    const texto = textos[indice];

    elemento.innerHTML =
        texto.substring(0, letra) + '<span>|</span>';

    letra++;

    if (letra > texto.length) {
        setTimeout(() => {
            letra = 0;
            indice = (indice + 1) % textos.length;
            digitar();
        }, 2000);
        return;
    }

    setTimeout(digitar, 100);
}

digitar();

// EFEITO DE SCROLL
window.addEventListener("scroll", function() {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.boxShadow =
            "0 5px 20px rgba(56,189,248,0.2)";
    } else {
        header.style.boxShadow = "none";
    }
});

// ANO AUTOMÁTICO NO RODAPÉ
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} MeuSite - Todos os direitos reservados.`;
}

// ANIMAÇÃO AO APARECER NA TELA
const elementos = document.querySelectorAll(".sobre");

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.style.opacity = "1";
            entrada.target.style.transform = "translateY(0)";
        }
    });
});

elementos.forEach((elemento) => {
    elemento.style.opacity = "0";
    elemento.style.transform = "translateY(30px)";
    elemento.style.transition = "1s";
    observador.observe(elemento);
});
