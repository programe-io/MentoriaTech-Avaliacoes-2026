
// Mensagem no console
console.log("Bem-vindo ao blog sobre Pelé!");

// Destaca o link da seção que está sendo visualizada
const links = document.querySelectorAll("nav a");
const secoes = document.querySelectorAll("main section");

function atualizarMenu() {
    let secaoAtual = "";

    secoes.forEach(secao => {
        const topo = secao.offsetTop - 150;

        if (window.scrollY >= topo) {
            secaoAtual = secao.getAttribute("id");
        }
    });

    links.forEach(link => {
        link.classList.remove("ativo");

        if (link.getAttribute("href") === "#" + secaoAtual) {
            link.classList.add("ativo");
        }
    });
}

window.addEventListener("scroll", atualizarMenu);

// Pequena animação ao aparecer na tela
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("aparecer");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".historia-conteudo, .card, .momento, .legado"
).forEach(elemento => {
    elemento.classList.add("animar");
    observador.observe(elemento);
});
