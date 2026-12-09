
function publicar() {
    const texto = document.getElementById("textoPost");
    const feed = document.getElementById("feed");

    if (texto.value.trim() === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    post.innerHTML = `
        <h3>Minha publicação</h3>
        <p>${texto.value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
        <button onclick="curtir(this)">❤️ Curtir</button>
        <button onclick="comentar()">💬 Comentar</button>
    `;

    feed.prepend(post);
    texto.value = "";
}

function curtir(botao) {
    if (botao.innerText.includes("Curtido")) {
        botao.innerText = "❤️ Curtir";
    } else {
        botao.innerText = "❤️ Curtido!";
    }
}

function comentar() {
    const comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {
        alert("Comentário enviado: " + comentario);
    }
}