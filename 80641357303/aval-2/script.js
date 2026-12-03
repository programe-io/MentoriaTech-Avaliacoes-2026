
// SELECIONAR ELEMENTOS
const botaoPublicar = document.querySelector(".new-post button");
const areaNovaPostagem = document.querySelector(".new-post");
const feed = document.querySelector("main");

// ADICIONAR CAMPO DE TEXTO
const campoTexto = document.createElement("textarea");

campoTexto.placeholder = "Escreva sua publicação...";
campoTexto.classList.add("campo-publicacao");

areaNovaPostagem.insertBefore(
    campoTexto,
    botaoPublicar
);

// FUNÇÃO PARA PUBLICAR
botaoPublicar.addEventListener("click", function () {

    const texto = campoTexto.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const novaPostagem = document.createElement("article");

    novaPostagem.classList.add("post", "card");

    novaPostagem.innerHTML = `
        <div class="post-header">
            <div class="avatar">P</div>

            <div>
                <strong>Pedro</strong>
                <span>Agora mesmo</span>
            </div>
        </div>

        <div class="post-text">
            <p></p>
        </div>

        <div class="post-actions">
            <button class="curtir">Curtir (0)</button>
            <button class="comentar">Comentar</button>
        </div>

        <div class="comentarios"></div>
    `;

    novaPostagem.querySelector(".post-text p").textContent = texto;

    feed.insertBefore(
        novaPostagem,
        areaNovaPostagem.nextSibling
    );

    campoTexto.value = "";

});

// FUNÇÃO DE CURTIR E COMENTAR
feed.addEventListener("click", function (evento) {

    const postagem = evento.target.closest(".post");

    if (!postagem) return;

    // CURTIR
    if (evento.target.classList.contains("curtir") ||
        (evento.target.tagName === "BUTTON" &&
         evento.target.textContent.startsWith("Curtir"))) {

        const botao = evento.target;

        let curtidas = Number(
            botao.dataset.curtidas || 0
        );

        const curtiu = botao.dataset.curtiu === "true";

        if (curtiu) {
            curtidas--;
            botao.dataset.curtiu = "false";
            botao.textContent = `Curtir (${curtidas})`;
        } else {
            curtidas++;
            botao.dataset.curtiu = "true";
            botao.textContent = `Curtido (${curtidas})`;
        }

        botao.dataset.curtidas = curtidas;
    }

    // COMENTAR
    if (evento.target.classList.contains("comentar") ||
        evento.target.textContent === "Comentar") {

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {

            const areaComentarios =
                postagem.querySelector(".comentarios");

            const novoComentario =
                document.createElement("p");

            novoComentario.textContent =
                "Pedro: " + comentario.trim();

            areaComentarios.appendChild(novoComentario);
        }
    }

});

console.log("Mini Feed iniciado com sucesso!");
