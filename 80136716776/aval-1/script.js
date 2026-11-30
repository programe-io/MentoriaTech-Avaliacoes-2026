
const botaoTopo = document.getElementById("topo");

// Mostrar botão quando descer a página
window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        botaoTopo.style.display = "block";
    } else {
        botaoTopo.style.display = "none";
    }

});

// Voltar para o início
function voltarTopo() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Animação de entrada das seções
const secoes = document.querySelectorAll(".conteudo");

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {
            entrada.target.style.opacity = "1";
            entrada.target.style.transform = "translateY(0)";
        }

    });

}, {
    threshold: 0.15
});

secoes.forEach((secao) => {

    secao.style.opacity = "0";
    secao.style.transform = "translateY(30px)";
    secao.style.transition = "all 0.8s ease";

    observador.observe(secao);

});

// Efeito no título
const titulo = document.querySelector(".banner h2");

setInterval(() => {

    titulo.style.textShadow =
        "0 0 20px rgba(255,0,0,0.8)";

    setTimeout(() => {
        titulo.style.textShadow =
            "3px 3px 15px black";
    }, 500);

}, 2000);
