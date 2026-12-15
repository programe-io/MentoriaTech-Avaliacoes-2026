
// SELECIONAR TODOS OS BOTÕES DE CURTIDA

const botoesCurtir = document.querySelectorAll(".curtir");

botoesCurtir.forEach(botao => {

    botao.addEventListener("click", function() {

        const postagem = botao.closest(".post");

        const quantidade = postagem.querySelector(".quantidade");

        let numero = Number(
            quantidade.textContent.replace(".", "")
        );

        if (botao.classList.contains("ativo")) {

            botao.classList.remove("ativo");

            botao.querySelector("i").className = "bx bx-heart";

            numero--;

        } else {

            botao.classList.add("ativo");

            botao.querySelector("i").className = "bx bxs-heart";

            numero++;
        }

        quantidade.textContent = numero.toLocaleString("pt-BR");

    });

});


// BOTÃO SALVAR PUBLICAÇÃO

const botoesSalvar = document.querySelectorAll(".salvar");

botoesSalvar.forEach(botao => {

    botao.addEventListener("click", function() {

        botao.classList.toggle("ativo");

        const icone = botao.querySelector("i");

        if (botao.classList.contains("ativo")) {

            icone.className = "bx bxs-bookmark";

        } else {

            icone.className = "bx bx-bookmark";

        }

    });

});


// SEGUIR USUÁRIOS

const botoesSeguir = document.querySelectorAll(".sugestao button");

botoesSeguir.forEach(botao => {

    botao.addEventListener("click", function() {

        if (botao.textContent === "Seguir") {

            botao.textContent = "Seguindo";

        } else {

            botao.textContent = "Seguir";

        }

    });

});


// PESQUISAR PUBLICAÇÕES

const campoPesquisa = document.querySelector(".pesquisa");

campoPesquisa.addEventListener("input", function() {

    const pesquisa = campoPesquisa.value.toLowerCase();

    const postagens = document.querySelectorAll(".post");

    postagens.forEach(postagem => {

        const usuario = postagem.querySelector(
            ".usuario strong"
        ).textContent.toLowerCase();

        if (usuario.includes(pesquisa)) {

            postagem.style.display = "block";

        } else {

            postagem.style.display = "none";

        }

    });

});


// MENSAGEM NO CONSOLE

console.log("Instagram Clone carregado com sucesso!");
