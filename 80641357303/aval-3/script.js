
/* =================================
   CLONE INSTAGRAM - JAVASCRIPT
================================= */

// SELECIONAR ELEMENTOS
const botoesCurtir = document.querySelectorAll(".curtir");
const botoesSalvar = document.querySelectorAll(".salvar");
const botoesMenu = document.querySelectorAll(".menu-post");
const botoesComentario = document.querySelectorAll(".comentar");


// =================================
// SISTEMA DE CURTIDAS
// =================================

botoesCurtir.forEach((botao) => {

    botao.addEventListener("click", () => {

        const icone = botao.querySelector("i");

        if (icone.classList.contains("bx-heart")) {

            icone.classList.remove("bx-heart");
            icone.classList.add("bxs-heart");

            icone.style.color = "red";

        } else {

            icone.classList.remove("bxs-heart");
            icone.classList.add("bx-heart");

            icone.style.color = "black";

        }

    });

});


// =================================
// SISTEMA DE SALVAR PUBLICAÇÃO
// =================================

botoesSalvar.forEach((botao) => {

    botao.addEventListener("click", () => {

        const icone = botao.querySelector("i");

        if (icone.classList.contains("bx-bookmark")) {

            icone.classList.remove("bx-bookmark");
            icone.classList.add("bxs-bookmark");

        } else {

            icone.classList.remove("bxs-bookmark");
            icone.classList.add("bx-bookmark");

        }

    });

});


// =================================
// MENU DE OPÇÕES
// =================================

botoesMenu.forEach((botao) => {

    botao.addEventListener("click", () => {

        alert("Você abriu as opções da publicação!");

    });

});


// =================================
// SISTEMA DE COMENTÁRIOS
// =================================

botoesComentario.forEach((botao) => {

    botao.addEventListener("click", () => {

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {

            alert("Comentário enviado: " + comentario);

        }

    });

});


// =================================
// ADICIONAR STORY
// =================================

const adicionarStory = document.querySelector(".adicionar-story");

if (adicionarStory) {

    adicionarStory.addEventListener("click", () => {

        alert("Você clicou para adicionar um novo story!");

    });

}


// =================================
// ROLAGEM DOS STORIES
// =================================

const stories = document.querySelector(".stories");

if (stories) {

    stories.addEventListener("wheel", (evento) => {

        if (evento.deltaY !== 0) {

            stories.scrollLeft += evento.deltaY;

        }

    });

}


// =================================
// MENSAGEM DE INICIALIZAÇÃO
// =================================

console.log("Clone Instagram iniciado com sucesso!");
