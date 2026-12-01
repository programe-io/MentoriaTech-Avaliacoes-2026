
const botoes = document.querySelectorAll(".like-btn");

botoes.forEach((botao) => {

    botao.addEventListener("click", function() {

        const post = botao.closest(".post");
        const contador = post.querySelector(".likes");

        let curtidas = parseInt(
            contador.textContent.replace(/\D/g, "")
        );

        if (botao.classList.contains("curtido")) {

            curtidas--;
            botao.classList.remove("curtido");
            botao.innerHTML = "♡ Curtir";

        } else {

            curtidas++;
            botao.classList.add("curtido");
            botao.innerHTML = "❤️ Curtido";

        }

        contador.textContent = "❤️ " +
            curtidas.toLocaleString("pt-BR") +
            " curtidas";

    });

});
