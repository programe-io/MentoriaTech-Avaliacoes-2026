
/* CURTIR PUBLICAÇÕES */

document.querySelectorAll(".like-button").forEach(botao => {

    botao.addEventListener("click", function() {

        const postagem = this.closest(".post");
        const curtidas = postagem.querySelector(".likes");

        let quantidade = Number(
            curtidas.textContent.replace(/\D/g, "")
        );

        const icone = this.querySelector("i");

        if (this.classList.contains("liked")) {

            this.classList.remove("liked");
            icone.classList.replace("bxs-heart", "bx-heart");

            quantidade--;

        } else {

            this.classList.add("liked");
            icone.classList.replace("bx-heart", "bxs-heart");

            quantidade++;

        }

        curtidas.textContent =
            quantidade.toLocaleString("pt-BR") + " curtidas";

    });

});


/* SALVAR PUBLICAÇÕES */

document.querySelectorAll(".bookmark-button").forEach(botao => {

    botao.addEventListener("click", function() {

        const icone = this.querySelector("i");

        this.classList.toggle("saved");

        if (this.classList.contains("saved")) {

            icone.classList.replace("bx-bookmark", "bxs-bookmark");

        } else {

            icone.classList.replace("bxs-bookmark", "bx-bookmark");

        }

    });

});


/* ADICIONAR COMENTÁRIOS */

document.querySelectorAll(".comment-icon, .view-comments").forEach(botao => {

    botao.addEventListener("click", function() {

        const postagem = this.closest(".post");

        const comentario = prompt("Escreva seu comentário:");

        if (comentario && comentario.trim() !== "") {

            const area = postagem.querySelector(".post-content");

            const novoComentario = document.createElement("p");

            novoComentario.classList.add("comment-item");

            const usuario = document.createElement("strong");
            usuario.textContent = "frojo_dev ";

            const texto = document.createElement("span");
            texto.textContent = comentario.trim();

            novoComentario.appendChild(usuario);
            novoComentario.appendChild(texto);

            area.appendChild(novoComentario);

        }

    });

});


/* SEGUIR USUÁRIOS */

document.querySelectorAll(".suggestion-item button").forEach(botao => {

    botao.addEventListener("click", function() {

        if (this.textContent.trim() === "Seguir") {

            this.textContent = "Seguindo";

        } else {

            this.textContent = "Seguir";

        }

    });

});


/* COMPARTILHAR PUBLICAÇÃO */

document.querySelectorAll(".share-button").forEach(botao => {

    botao.addEventListener("click", async function() {

        const postagem = this.closest(".post");

        const descricao = postagem.querySelector(".description");

        const texto = descricao
            ? descricao.textContent.trim()
            : "Confira esta publicação!";

        if (navigator.share) {

            try {

                await navigator.share({
                    title: "Instagram",
                    text: texto
                });

            } catch (erro) {

                if (erro.name !== "AbortError") {
                    alert("Não foi possível compartilhar.");
                }

            }

        } else {

            try {

                await navigator.clipboard.writeText(texto);

                alert("Texto da publicação copiado!");

            } catch (erro) {

                alert("Não foi possível copiar o texto.");

            }

        }

    });

});


/* MENU DE OPÇÕES */

document.querySelectorAll(".options-button").forEach(botao => {

    botao.addEventListener("click", function() {

        const opcao = prompt(
            "Opções da publicação:\n1 - Copiar descrição\n2 - Denunciar"
        );

        if (opcao === "1") {

            const postagem = this.closest(".post");

            const descricao = postagem.querySelector(".description");

            if (descricao) {

                navigator.clipboard.writeText(
                    descricao.textContent.trim()
                ).then(() => {
                    alert("Descrição copiada!");
                }).catch(() => {
                    alert("Não foi possível copiar.");
                });

            }

        }

        if (opcao === "2") {
            alert("Obrigado por informar. Sua denúncia foi registrada nesta demonstração.");
        }

    });

});


/* PESQUISA */

const campoPesquisa = document.querySelector(
    'input[type="search"]'
);

if (campoPesquisa) {

    campoPesquisa.addEventListener("input", function() {

        const pesquisa = this.value.toLowerCase();

        document.querySelectorAll(".post").forEach(post => {

            const conteudo = post.textContent.toLowerCase();

            post.style.display = conteudo.includes(pesquisa)
                ? ""
                : "none";

        });

    });

}


/* MENU MOBILE */

const menuMobile = document.getElementById("menuMobile");

if (menuMobile) {

    menuMobile.addEventListener("click", function() {

        alert("Bem-vinda ao Mini Instagram! ♡");

    });

}


/* MENU INFERIOR */

document.querySelectorAll(".bottom-nav button").forEach(
    (botao, indice) => {

        botao.addEventListener("click", function() {

            const secoes = [
                "Você está na página inicial.",
                "Use a pesquisa no computador para procurar publicações.",
                "A criação de novas publicações estará disponível em breve.",
                "Aqui ficam as suas interações.",
                "Perfil de frojo_dev."
            ];

            if (indice === 0) {

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            } else {

                alert(secoes[indice]);

            }

        });

    }
);
