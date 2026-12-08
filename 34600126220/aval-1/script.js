
// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function() {
    console.log("Bem-vindo ao meu site!");

    alert("Seja bem-vindo ao meu site!");
});

// BOTÃO INTERATIVO
function mostrarMensagem() {
    alert("Obrigado por visitar meu site! 🚀");
}

// ALTERAR TEMA
function alterarTema() {
    document.body.classList.toggle("tema-escuro");
}

// RELÓGIO EM TEMPO REAL
function atualizarRelogio() {
    const agora = new Date();

    const horario = agora.toLocaleTimeString("pt-BR");

    const relogio = document.getElementById("relogio");

    if (relogio) {
        relogio.textContent = horario;
    }
}

setInterval(atualizarRelogio, 1000);

atualizarRelogio();

// ANIMAÇÃO AO ROLAR A PÁGINA
window.addEventListener("scroll", function() {
    const elementos = document.querySelectorAll(".animacao");

    elementos.forEach(function(elemento) {
        const posicao = elemento.getBoundingClientRect().top;

        if (posicao < window.innerHeight - 100) {
            elemento.classList.add("visivel");
        }
    });
});
