// MENSAGEM DO BOTÃO
function mensagem() {
    alert("Parabéns! Seu site está funcionando! 🚀");
}

// RELÓGIO DIGITAL
function atualizarRelogio() {
    const agora = new Date();

    const hora = agora.toLocaleTimeString("pt-BR");

    const relogio = document.getElementById("relogio");

    if (relogio) {
        relogio.textContent = hora;
    }
}

// ATUALIZAR A CADA SEGUNDO
setInterval(atualizarRelogio, 1000);

// MOSTRAR HORÁRIO AO ABRIR
atualizarRelogio();

// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function() {
    console.log("Bem-vindo ao meu site!");
});

// EFEITO NOS CARTÕES
const cartoes = document.querySelectorAll(".card");

cartoes.forEach(function(cartao) {
    cartao.addEventListener("click", function() {
        cartao.style.borderColor = "#ffffff";

        setTimeout(function() {
            cartao.style.borderColor = "#00eaff";
        }, 500);
    });
});