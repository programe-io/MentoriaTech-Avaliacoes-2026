
const botoesCurtir = document.querySelectorAll(".like");

botoesCurtir.forEach(function(botao) {
    botao.addEventListener("click", function() {
        botao.classList.toggle("active");

        if (botao.classList.contains("active")) {
            botao.textContent = "♥";
        } else {
            botao.textContent = "♡";
        }
    });
});

const botoesPublicar = document.querySelectorAll(".comments button");

botoesPublicar.forEach(function(botao) {
    botao.addEventListener("click", function() {
        const comentarios = botao.parentElement;
        const campo = comentarios.querySelector("input");
        const texto = campo.value.trim();

        if (texto !== "") {
            const novoComentario = document.createElement("p");
            novoComentario.textContent = texto;
            novoComentario.style.padding = "10px 12px";

            comentarios.before(novoComentario);
            campo.value = "";
        }
    });
});

