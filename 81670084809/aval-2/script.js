
// Sistema de curtidas
const botoesCurtir = document.querySelectorAll(".curtir");

botoesCurtir.forEach(function(botao) {
    botao.addEventListener("click", function() {
        const contador = botao.querySelector("span");

        let curtidas = Number(contador.textContent);

        curtidas++;

        contador.textContent = curtidas;
    });
});

// Botão Ler mais
const botoesLerMais = document.querySelectorAll(".ler-mais");

botoesLerMais.forEach(function(botao) {
    botao.addEventListener("click", function() {
        const post = botao.parentElement;
        const titulo = post.querySelector("h3").textContent;

        alert("Você está lendo: " + titulo);
    });
});

// Mensagem no console
console.log("Meu Blog foi carregado com sucesso!");
