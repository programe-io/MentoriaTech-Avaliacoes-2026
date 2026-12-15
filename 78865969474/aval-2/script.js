
// Função para publicar uma postagem
function publicarPost() {

    const texto = document.getElementById("textoPost");
    const feed = document.querySelector(".feed");

    if (texto.value.trim() === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const novoPost = document.createElement("article");

    novoPost.classList.add("post");

    novoPost.innerHTML = `
        <div class="usuario">
            <h3>Você</h3>
            <span>Agora mesmo</span>
        </div>

        <p>${escaparHTML(texto.value)}</p>

        <div class="acoes">
            <button onclick="curtir(this)">
                Curtir <span>0</span>
            </button>

            <button onclick="comentar()">
                Comentar
            </button>
        </div>
    `;

    feed.insertBefore(novoPost, feed.children[1]);

    texto.value = "";

}

// Evita interpretar texto digitado como HTML
function escaparHTML(texto) {
    const elemento = document.createElement("div");
    elemento.textContent = texto;
    return elemento.innerHTML;
}

// Função para curtir uma postagem
function curtir(botao) {

    const contador = botao.querySelector("span");

    let curtidas = Number(contador.textContent);

    curtidas++;

    contador.textContent = curtidas;

    botao.style.backgroundColor = "#0d47a1";

}

// Função para comentar
function comentar() {

    const comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {
        alert("Comentário registrado: " + comentario);
    }

}
