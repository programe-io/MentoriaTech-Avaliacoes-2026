
let quantidade = 0;

function publicar() {
    const texto = document.getElementById("textoPost");
    const feed = document.getElementById("feed");

    if (texto.value.trim() === "") {
        alert("Escreva algo antes de publicar!");
        return;
    }

    const post = document.createElement("div");
    post.className = "post";

    post.innerHTML = `
        <h3>Sarah Camila</h3>
        <p>${escaparHTML(texto.value)}</p>

        <div class="acoes">
            <button class="curtir">♡ Curtir (0)</button>
            <button class="comentar">💬 Comentar</button>
            <button class="excluir">🗑 Excluir</button>
        </div>

        <div class="comentario">
            <input type="text" placeholder="Escreva um comentário...">
            <button class="enviar">Enviar</button>
        </div>

        <div class="comentarios"></div>
    `;

    feed.prepend(post);

    quantidade++;
    atualizarTotal();

    texto.value = "";

    const curtir = post.querySelector(".curtir");
    let curtidas = 0;

    curtir.addEventListener("click", () => {
        curtidas++;
        curtir.textContent = `♥ Curtir (${curtidas})`;
    });

    post.querySelector(".excluir").addEventListener("click", () => {
        post.remove();
        quantidade--;
        atualizarTotal();
    });

    const input = post.querySelector(".comentario input");

    post.querySelector(".enviar").addEventListener("click", () => {
        const comentario = input.value.trim();

        if (comentario === "") return;

        const novoComentario = document.createElement("p");
        novoComentario.textContent = "💬 " + comentario;

        post.querySelector(".comentarios")
            .appendChild(novoComentario);

        input.value = "";
    });
}

function atualizarTotal() {
    document.getElementById("totalPosts").textContent = quantidade;
}

function escaparHTML(texto) {
    return texto.replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}
