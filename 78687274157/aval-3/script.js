
/* =====================================
   CLONE DO INSTAGRAM - JAVASCRIPT
   ===================================== */


/* 1. CURTIR PUBLICAÇÕES */

function curtir(botao) {

    const postagem = botao.closest(".post");

    const curtidas = postagem.querySelector(".likes");

    const icone = botao.querySelector("i");

    let quantidade = Number(curtidas.dataset.total || 1245);

    if (botao.classList.contains("curtido")) {

        quantidade--;

        botao.classList.remove("curtido");

        icone.style.color = "#262626";

        icone.classList.replace("bxs-heart", "bx-heart");

    } else {

        quantidade++;

        botao.classList.add("curtido");

        icone.style.color = "#ed4956";

        icone.classList.replace("bx-heart", "bxs-heart");

    }

    curtidas.dataset.total = quantidade;

    curtidas.textContent = quantidade.toLocaleString("pt-BR") + " curtidas";

}


/* 2. VISUALIZAR STORIES */

function visualizarStory(nome) {

    alert("Você está visualizando o story de " + nome + " 🍓");

}


/* 3. SEGUIR USUÁRIO */

function seguirUsuario(botao) {

    if (botao.textContent === "Seguir") {

        botao.textContent = "Seguindo";

        botao.style.color = "#888";

    } else {

        botao.textContent = "Seguir";

        botao.style.color = "#0095f6";

    }

}


/* 4. ADICIONAR COMENTÁRIOS */

function adicionarComentario(botao) {

    const postagem = botao.closest(".post");

    const campo = postagem.querySelector(".campo-comentario");

    const lista = postagem.querySelector(".lista-comentarios");

    const texto = campo.value.trim();

    if (texto === "") {

        alert("Digite um comentário primeiro!");

        return;

    }

    const comentario = document.createElement("p");

    comentario.classList.add("caption");

    comentario.innerHTML = "<strong>Você:</strong> " +
        texto.replace(/&/g, "&amp;")
             .replace(/</g, "&lt;")
             .replace(/>/g, "&gt;");

    lista.appendChild(comentario);

    campo.value = "";

}


/* 5. COMPARTILHAR PUBLICAÇÃO */

function compartilhar() {

    if (navigator.share) {

        navigator.share({
            title: "Instagram Clone",
            text: "Confira esta publicação!"
        });

    } else {

        alert("Compartilhamento não disponível neste navegador.");

    }

}


/* 6. PESQUISAR USUÁRIOS */

function pesquisar() {

    const campo = document.querySelector(".search");

    const pesquisa = campo.value.toLowerCase();

    const postagens = document.querySelectorAll(".post");

    postagens.forEach(function(postagem) {

        const nome = postagem.innerText.toLowerCase();

        if (nome.includes(pesquisa)) {

            postagem.style.display = "block";

        } else {

            postagem.style.display = "none";

        }

    });

}


/* 7. MENSAGEM DE BOAS-VINDAS */

document.addEventListener("DOMContentLoaded", function() {

    console.log("Instagram Clone carregado com sucesso! 💗");

});
