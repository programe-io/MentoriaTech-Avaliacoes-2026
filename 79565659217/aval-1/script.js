
const botaoSurpresa = document.querySelector("#surpresa");

botaoSurpresa.addEventListener("click", function() {
    alert("🍥 Dattebayo! Nunca desista dos seus sonhos!");
});

const botoesLerMais = document.querySelectorAll(".read-more");

botoesLerMais.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const mensagem = botao.dataset.message;

        alert(mensagem);

    });

});
