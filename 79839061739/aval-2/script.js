
// =================================
// JAVASCRIPT - MEU SITE
// =================================

// Mensagem de boas-vindas
window.addEventListener("load", function() {
    console.log("Site carregado com sucesso!");

    console.log("Bem-vindo ao meu site!");
});

// Botão de interação
function mensagem() {
    alert("Bem-vindo ao meu site! 🚀");
}

// Efeito nos botões
const botoes = document.querySelectorAll("button");

botoes.forEach(function(botao) {

    botao.addEventListener("click", function() {

        console.log("Você clicou em um botão!");

    });

});

// Animação ao aparecer na tela
const elementos = document.querySelectorAll(".card");

const observador = new IntersectionObserver(function(entradas) {

    entradas.forEach(function(entrada) {

        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
        }

    });

});

elementos.forEach(function(elemento) {
    observador.observe(elemento);
});

// Relógio digital
function atualizarRelogio() {

    const agora = new Date();

    const hora = agora.toLocaleTimeString("pt-BR");

    const relogio = document.getElementById("relogio");

    if (relogio) {
        relogio.textContent = hora;
    }

}

setInterval(atualizarRelogio, 1000);

atualizarRelogio();

// Botão voltar ao topo
const voltarTopo = document.getElementById("voltarTopo");

if (voltarTopo) {

    voltarTopo.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
