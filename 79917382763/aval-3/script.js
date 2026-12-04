
// FUNÇÃO CURTIR
function curtir(botao) {

    const icone = botao.querySelector("i");
    const postagem = botao.closest(".post");
    const curtidas = postagem.querySelector(".likes");

    let quantidade = Number(
        curtidas.dataset.quantidade || 1234
    );

    if (botao.classList.contains("liked")) {

        botao.classList.remove("liked");
        icone.className = "bx bx-heart";

        quantidade--;

    } else {

        botao.classList.add("liked");
        icone.className = "bx bxs-heart";

        quantidade++;
    }

    curtidas.dataset.quantidade = quantidade;
    curtidas.textContent = quantidade.toLocaleString("pt-BR") + " curtidas";
}


// FUNÇÃO COMENTAR
function comentar(botao) {

    const postagem = botao.closest(".post");

    const comentario = prompt("Digite seu comentário:");

    if (comentario === null || comentario.trim() === "") {
        return;
    }

    let area = postagem.querySelector(".comments");

    if (!area) {
        area = document.createElement("div");
        area.className = "comments";
        postagem.querySelector(".post-content").appendChild(area);
    }

    const novoComentario = document.createElement("p");

    novoComentario.style.fontSize = "13px";
    novoComentario.style.marginTop = "10px";

    novoComentario.textContent = "Você: " + comentario;

    area.appendChild(novoComentario);
}


// FUNÇÃO COMPARTILHAR
function compartilhar() {

    const url = window.location.href;

    if (navigator.share) {

        navigator.share({
            title: "Instagram Clone",
            text: "Confira esta publicação!",
            url: url
        });

    } else {

        navigator.clipboard.writeText(url)
            .then(() => alert("Link copiado!"))
            .catch(() => alert("Não foi possível compartilhar."));
    }
}


// FUNÇÃO SALVAR
function salvar(botao) {

    const icone = botao.querySelector("i");

    botao.classList.toggle("saved");

    if (botao.classList.contains("saved")) {

        icone.className = "bx bxs-bookmark";
        alert("Publicação salva!");

    } else {

        icone.className = "bx bx-bookmark";
        alert("Publicação removida dos salvos!");
    }
}


// FUNÇÃO SEGUIR
document.querySelectorAll(".suggestion button").forEach(botao => {

    botao.addEventListener("click", function() {

        if (this.textContent === "Seguir") {

            this.textContent = "Seguindo";

        } else {

            this.textContent = "Seguir";
        }

    });

});
