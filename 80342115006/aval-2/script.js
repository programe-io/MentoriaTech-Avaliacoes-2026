
const botoesLerMais = document.querySelectorAll(".ler-mais");

botoesLerMais.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const postagem = botao.closest(".post");
        const textoExtra = postagem.querySelector(".texto-extra");

        textoExtra.classList.toggle("hidden");

        if (textoExtra.classList.contains("hidden")) {
            botao.textContent = "Ler mais";
        } else {
            botao.textContent = "Ler menos";
        }

    });

});
