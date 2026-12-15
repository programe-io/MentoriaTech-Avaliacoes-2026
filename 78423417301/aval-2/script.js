
// Função para criar uma publicação
function publicar() {
    const campo = document.getElementById("textoPublicacao");
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite algo antes de publicar!");
        return;
    }

    const novaPostagem = document.createElement("article");

    novaPostagem.classList.add("post");

    novaPostagem.innerHTML = `
        <h3>Você</h3>
        <p>${texto.replace(/&/g, "&amp;")
                  .replace(/</g, "&lt;")
                  .replace(/>/g, "&gt;")}</p>

        <div class="acoes">
            <button onclick="curtir(this)">Curtir ❤️</button>
            <button onclick="comentar(this)">Comentar 💬</button>
            <button onclick="compartilhar()">Compartilhar</button>
        </div>
    `;

    const feed = document.getElementById("listaPublicacoes");

    feed.prepend(novaPostagem);

    campo.value = "";
}

// Função para curtir uma publicação
function curtir(botao) {
    if (botao.dataset.curtido === "true") {
        botao.innerText = "Curtir ❤️";
        botao.dataset.curtido = "false";
    } else {
        botao.innerText = "Curtido ❤️";
        botao.dataset.curtido = "true";
    }
}

// Função para comentar
function comentar(botao) {
    const comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {
        const novoComentario = document.createElement("p");

        novoComentario.textContent = "💬 " + comentario;

        botao.closest(".post").appendChild(novoComentario);
    }
}

// Função para compartilhar
function compartilhar() {
    alert("Publicação compartilhada com sucesso!");
}
