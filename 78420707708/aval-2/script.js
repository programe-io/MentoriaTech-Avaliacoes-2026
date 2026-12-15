
// Selecionando os elementos
const textoPost = document.getElementById("textoPost");
const botaoPublicar = document.getElementById("publicar");
const feed = document.getElementById("feed");

// Criar nova publicação
botaoPublicar.addEventListener("click", function() {

    const texto = textoPost.value.trim();

    if (texto === "") {
        alert("Digite algo antes de publicar!");
        return;
    }

    const novoPost = document.createElement("article");

    novoPost.classList.add("post");

    novoPost.innerHTML = `
        <h3>Você</h3>
        <p></p>
        <div class="acoes">
            <button class="curtir">Curtir</button>
            <button class="comentar">Comentar</button>
        </div>
    `;

    novoPost.querySelector("p").textContent = texto;

    feed.prepend(novoPost);

    textoPost.value = "";

});

// Curtir e comentar
feed.addEventListener("click", function(event) {

    if (event.target.classList.contains("curtir")) {
        event.target.textContent =
            event.target.textContent === "Curtir"
            ? "Curtido!"
            : "Curtir";
    }

    if (event.target.classList.contains("comentar")) {
        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {
            alert("Comentário enviado: " + comentario);
        }
    }

});
