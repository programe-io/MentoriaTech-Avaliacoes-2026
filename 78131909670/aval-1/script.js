
// Selecionar os botões de curtir
const curtidas = document.querySelectorAll(".btn-like");

// Adicionar interação de curtida
curtidas.forEach(function(botao) {

    botao.addEventListener("click", function() {

        if (botao.classList.contains("bx-heart")) {

            botao.classList.remove("bx-heart");
            botao.classList.add("bxs-heart");
            botao.style.color = "red";

        } else {

            botao.classList.remove("bxs-heart");
            botao.classList.add("bx-heart");
            botao.style.color = "black";

        }

    });

});

// Mensagem de boas-vindas
console.log("Instagram Clone carregado!");

// Interação do botão de comentários
const comentarios = document.querySelectorAll(".bx-message-rounded");

comentarios.forEach(function(botao) {

    botao.addEventListener("click", function() {
        alert("Área de comentários!");
    });

});
