
// SELECIONAR TODOS OS BOTÕES DE CURTIR

const botoesCurtir = document.querySelectorAll(".curtir");

// FUNCIONALIDADE DE CURTIR

botoesCurtir.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const icone = botao.querySelector("i");

        const postagem = botao.closest("article");

        const textoCurtidas = postagem.querySelector(".curtidas");

        // Recuperar quantidade de curtidas
        let quantidade = Number(
            textoCurtidas.textContent.match(/\d+/)[0]
        );

        // Verificar se já está curtido
        const jaCurtiu = botao.classList.contains("curtido");

        if (jaCurtiu) {

            quantidade--;

            botao.classList.remove("curtido");

            icone.classList.remove("bxs-heart", "text-red-500");

            icone.classList.add("bx-heart");

        } else {

            quantidade++;

            botao.classList.add("curtido");

            icone.classList.remove("bx-heart");

            icone.classList.add("bxs-heart", "text-red-500");

        }

        // Atualizar quantidade
        textoCurtidas.textContent = quantidade + " curtidas";

    });

});


// BOTÃO DE ADICIONAR STORY

const botaoStory = document.querySelector(
    ".story-scroll > div:first-child button"
);

botaoStory.addEventListener("click", function() {

    alert("Funcionalidade de adicionar story selecionada!");

});


// BOTÃO DE MENU

const menuBtn = document.getElementById("menuBtn");

menuBtn.addEventListener("click", function() {

    alert("Menu do Instagram!");

});


// BOTÕES DE COMENTÁRIOS

const botoesComentario = document.querySelectorAll(
    ".bx-message-rounded"
);

botoesComentario.forEach(function(icone) {

    icone.parentElement.addEventListener("click", function() {

        alert("Área de comentários selecionada!");

    });

});


// BOTÕES DE COMPARTILHAMENTO

const botoesCompartilhar = document.querySelectorAll(".bx-send");

botoesCompartilhar.forEach(function(icone) {

    icone.parentElement.addEventListener("click", function() {

        alert("Publicação selecionada para compartilhar!");

    });

});
