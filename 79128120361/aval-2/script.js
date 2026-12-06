
// Sistema de curtidas
function curtir(botao) {
    const contador = botao.querySelector("span");

    contador.textContent = Number(contador.textContent) + 1;
}

// Sistema de comentários
function comentar(botao) {
    const area = botao.parentElement;
    const input = area.querySelector("input");
    const lista = area.querySelector(".lista-comentarios");

    const texto = input.value.trim();

    if (texto === "") {
        alert("Digite um comentário!");
        return;
    }

    const comentario = document.createElement("p");
    comentario.textContent = texto;

    lista.appendChild(comentario);
    input.value = "";
}

// Ativa os botões de curtida e comentário
function ativarPost(post) {
    post.querySelector(".curtir").addEventListener("click", function() {
        curtir(this);
    });

    post.querySelector(".comentar").addEventListener("click", function() {
        comentar(this);
    });
}

// Ativa a publicação inicial
document.querySelectorAll(".post").forEach(ativarPost);

// Criar novas publicações
document.getElementById("publicarBtn").addEventListener("click", function() {
    const campo = document.getElementById("textoPost");
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Escreva algo antes de publicar!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    post.innerHTML = `
        <h3>Wellyson</h3>
        <p></p>

        <div class="acoes">
            <button class="curtir">❤️ Curtir <span>0</span></button>
        </div>

        <div class="comentarios">
            <input type="text" placeholder="Escreva um comentário...">
            <button class="comentar">Comentar</button>
            <div class="lista-comentarios"></div>
        </div>
    `;

    post.querySelector("p").textContent = texto;

    ativarPost(post);

    document.getElementById("feed").prepend(post);

    campo.value = "";
});

.foto-post {
    width: 100%;
    border-radius: 10px;
    margin-top: 15px;
    display: block;
}
