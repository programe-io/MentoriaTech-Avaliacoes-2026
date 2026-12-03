
function publicar() {
    const texto = document.getElementById("postText");
    const feed = document.getElementById("feed");

    if (texto.value.trim() === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    post.innerHTML = `
        <div class="user">
            <div class="avatar">F</div>
            <div>
                <strong>Francisco</strong>
                <span>Agora mesmo</span>
            </div>
        </div>

        <p class="post-text"></p>

        <div class="post-actions">
            <button onclick="curtir(this)">Curtir ❤️</button>
            <button onclick="comentar()">Comentar 💬</button>
        </div>
    `;

    post.querySelector(".post-text").textContent = texto.value;

    feed.prepend(post);
    texto.value = "";
}

function curtir(botao) {
    if (botao.dataset.curtido === "true") {
        botao.textContent = "Curtir ❤️";
        botao.dataset.curtido = "false";
    } else {
        botao.textContent = "Curtido ❤️";
        botao.dataset.curtido = "true";
    }
}

function comentar() {
    const comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {
        alert("Comentário enviado: " + comentario);
    }
