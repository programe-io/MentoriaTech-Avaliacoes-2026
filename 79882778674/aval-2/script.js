
// Selecionar todos os botões dos artigos
const botoes = document.querySelectorAll(".btn-ler");

// Adicionar funcionalidade aos botões
botoes.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const post = botao.closest(".post");

        const conteudo = post.querySelector(".conteudo-extra");

        // Mostrar ou esconder o conteúdo
        if (conteudo.hidden) {

            conteudo.hidden = false;

            botao.textContent = "Ler menos";

        } else {

            conteudo.hidden = true;

            botao.textContent = "Ler mais";

        }

    });

});

// Mensagem no console
console.log("Meu Blog - Parte 2 carregado com sucesso!");
