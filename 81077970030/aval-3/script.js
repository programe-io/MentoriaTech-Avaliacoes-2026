
// SELECIONAR TODOS OS BOTÕES DE CURTIR
const botoesCurtir = document.querySelectorAll(".like-button");

// FUNÇÃO DE CURTIR
botoesCurtir.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const postagem = botao.closest("article");
        const textoCurtidas = postagem.querySelector(".likes");
        const icone = botao.querySelector("i");

        let quantidade = Number(
            textoCurtidas.textContent.match(/\d+/)[0]
        );

        if (botao.classList.contains("liked")) {

            quantidade--;

            botao.classList.remove("liked");
            icone.classList.replace("bxs-heart", "bx-heart");

        } else {

            quantidade++;

            botao.classList.add("liked");
            icone.classList.replace("bx-heart", "bxs-heart");

        }

        textoCurtidas.textContent = quantidade + " curtidas";

    });

});

// FUNÇÃO DE COMENTAR
const botoesComentar =
    document.querySelectorAll(".comment-button");

botoesComentar.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const postagem = botao.closest("article");

        const nomeUsuario =
            postagem.querySelector("header strong").textContent;

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {

            const novoComentario =
                document.createElement("p");

            novoComentario.classList.add(
                "text-sm",
                "mt-2"
            );

            const nome = document.createElement("strong");
            nome.textContent = "Você: ";

            const texto = document.createTextNode(
                comentario.trim()
            );

            novoComentario.append(nome, texto);

            const area = postagem.querySelector(".p-3");

            area.appendChild(novoComentario);

        }

    });

});
