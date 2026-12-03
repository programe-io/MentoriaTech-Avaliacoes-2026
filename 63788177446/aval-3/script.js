
function criarPost() {
    const mensagem = document.getElementById("mensagem").value.trim();
    const foto = document.getElementById("foto").value.trim();

    if (mensagem === "") {
        alert("Escreva uma mensagem!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    post.innerHTML = `
        <div class="usuario">
            <div class="avatar rosa">M</div>
            <div>
                <strong>Maria</strong>
                <small>Agora mesmo</small>
            </div>
            <button class="seguir" onclick="seguir(this)">Seguir</button>
        </div>

        <p class="texto"></p>

        ${foto ? '<img class="imagem-post" alt="Foto da publicação">' : ''}

        <div class="botoes">
            <button onclick="curtir(this)">🤍 Curtir</button>
            <button onclick="mostrarComentario(this)">💬 Comentar</button>
        </div>

        <div class="comentarios">
            <input type="text" placeholder="Escreva um comentário...">
            <button onclick="comentar(this)">Enviar</button>
            <div class="lista"></div>
        </div>
    `;

    post.querySelector(".texto").textContent = mensagem;

    if (foto) {
        const imagem = post.querySelector(".imagem-post");
        imagem.src = foto;
        imagem.onerror = () => imagem.remove();
    }

    document.getElementById("publicacoes").prepend(post);

    document.getElementById("mensagem").value = "";
    document.getElementById("foto").value = "";
}

function curtir(botao) {
    if (botao.dataset.curtido === "sim") {
        botao.dataset.curtido = "nao";
        botao.textContent = "🤍 Curtir";
    } else {
        botao.dataset.curtido = "sim";
        botao.textContent = "💜 Curtido";
    }
}

function mostrarComentario(botao) {
    const comentarios = botao.closest(".post").querySelector(".comentarios");

    comentarios.style.display =
        comentarios.style.display === "block" ? "none" : "block";
}

function comentar(botao) {
    const area = botao.parentElement;
    const input = area.querySelector("input");
    const lista = area.querySelector(".lista");

    if (input.value.trim() === "") {
        alert("Digite um comentário!");
        return;
    }

    const comentario = document.createElement("p");
    comentario.textContent = "💬 Você: " + input.value.trim();

    lista.appendChild(comentario);
    input.value = "";
}

function seguir(botao) {
    if (botao.textContent === "Seguir") {
        botao.textContent = "Seguindo";
        botao.style.background = "#7355e8";
        botao.style.color = "white";
    } else {
        botao.textContent = "Seguir";
        botao.style.background = "#eeeaff";
        botao.style.color = "#7355e8";
    }
}
