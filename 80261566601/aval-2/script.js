
// CRIAR PUBLICAÇÃO
function publicarPost() {

    const texto = document.getElementById("textoPost").value;
    const imagem = document.getElementById("imagemPost").value;

    if (texto.trim() === "") {
        alert("Escreva algo antes de publicar!");
        return;
    }

    const feed = document.querySelector(".feed");

    const post = document.createElement("article");
    post.className = "post";

    post.innerHTML = `
        <div class="usuario">
            <img src="https://i.pravatar.cc/100?img=12"
                 alt="Foto do usuário">

            <div>
                <h3>Você</h3>
                <small>Agora mesmo</small>
            </div>
        </div>

        <p>${escaparHTML(texto)}</p>

        ${imagem.trim() !== "" ? `
            <img class="foto-post"
                 src="${escaparHTML(imagem)}"
                 alt="Imagem da publicação"
                 onerror="this.style.display='none'">
        ` : ""}

        <div class="acoes">
            <button onclick="curtir(this)">❤️ Curtir</button>
            <button onclick="comentar(this)">💬 Comentar</button>
            <button onclick="compartilhar()">🔗 Compartilhar</button>
        </div>

        <div class="comentarios"></div>
    `;

    feed.insertBefore(post, feed.children[1]);

    document.getElementById("textoPost").value = "";
    document.getElementById("imagemPost").value = "";

}

// EVITAR INSERÇÃO DE HTML NO TEXTO
function escaparHTML(texto) {
    return texto.replace(/[&<>"']/g, function (caractere) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[caractere];
    });
}

// CURTIR PUBLICAÇÃO
function curtir(botao) {

    if (botao.dataset.curtido === "true") {
        return;
    }

    botao.dataset.curtido = "true";
    botao.innerHTML = "❤️ Curtido";
    botao.style.color = "#e63946";

}

// COMENTAR PUBLICAÇÃO
function comentar(botao) {

    const post = botao.closest(".post");
    const area = post.querySelector(".comentarios");

    const campo = document.createElement("input");

    campo.type = "text";
    campo.placeholder = "Escreva seu comentário...";

    campo.addEventListener("keydown", function(event) {

        if (event.key === "Enter" && campo.value.trim() !== "") {

            const comentario = document.createElement("p");

            comentario.textContent = "💬 " + campo.value;

            area.appendChild(comentario);

            campo.remove();
        }

    });

    area.appendChild(campo);
    campo.focus();

}

// COMPARTILHAR PUBLICAÇÃO
async function compartilhar() {

    const dados = {
        title: "Meu Feed",
        text: "Confira este feed incrível!",
        url: window.location.href
    };

    try {
        if (navigator.share) {
            await navigator.share(dados);
        } else {
            await navigator.clipboard.writeText(dados.url);
            alert("Link copiado!");
        }
    } catch (erro) {
        console.log("Compartilhamento cancelado ou indisponível.");
    }

}

console.log("Feed carregado com sucesso!");
