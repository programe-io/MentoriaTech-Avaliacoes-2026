// ===================================
// PROJETO: A EVOLUÇÃO DA TECNOLOGIA
// JavaScript - Funcionalidades
// ===================================


// 1. EFEITO NO MENU AO ROLAR A PÁGINA

const header = document.querySelector("header");

window.addEventListener("scroll", function() {
    if (window.scrollY > 50) {
        header.style.background = "rgba(5, 12, 27, 0.98)";
        header.style.boxShadow = "0 5px 25px rgba(0, 170, 255, 0.15)";
    } else {
        header.style.background = "rgba(7, 11, 22, 0.92)";
        header.style.boxShadow = "none";
    }
});


// 2. ANIMAÇÃO DOS ELEMENTOS AO APARECEREM

const elementos = document.querySelectorAll(
    ".tech-card, .info-card, .fact, .timeline-card"
);

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("mostrar");
            observador.unobserve(entrada.target);
        }
    });
}, {
    threshold: 0.15
});

elementos.forEach((elemento) => {
    elemento.classList.add("revelar");
    observador.observe(elemento);
});


// 3. BOTÃO DE VOLTAR AO TOPO

const botaoTopo = document.querySelector(".topo");

window.addEventListener("scroll", function() {
    if (window.scrollY > 400) {
        botaoTopo.style.opacity = "1";
        botaoTopo.style.pointerEvents = "auto";
    } else {
        botaoTopo.style.opacity = "0";
        botaoTopo.style.pointerEvents = "none";
    }
});


// 4. DESTAQUE NO LINK DA SEÇÃO ATUAL

const secoes = document.querySelectorAll("main section[id]");
const linksMenu = document.querySelectorAll(".menu a");

window.addEventListener("scroll", function() {
    let atual = "";

    secoes.forEach((secao) => {
        const distancia = secao.offsetTop - 150;

        if (window.scrollY >= distancia) {
            atual = secao.getAttribute("id");
        }
    });

    linksMenu.forEach((link) => {
        link.style.color = "#c5d0df";

        if (link.getAttribute("href") === "#" + atual) {
            link.style.color = "#00aaff";
        }
    });
});


// 5. EFEITO DE CARREGAMENTO DA PÁGINA

window.addEventListener("load", function() {
    document.body.classList.add("carregado");
});


// 6. ANO AUTOMÁTICO NO RODAPÉ

const ano = document.querySelector("footer p:last-child");

if (ano) {
    ano.textContent =
        "©️ " + new Date().getFullYear() +
        " - Todos os direitos reservados.";
}


// 7. MENSAGEM NO CONSOLE

console.log(
    "TECHNOLOGY: Site carregado com sucesso!"
);
console.log(
    "Tema: A Evolução da Tecnologia"
);