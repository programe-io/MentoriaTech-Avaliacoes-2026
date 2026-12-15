
// Selecionar elementos
const formulario = document.getElementById("form-post");
const textoPost = document.getElementById("texto-post");
const feed = document.getElementById("feed");

// Criar uma nova publicação
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const texto = textoPost.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    // Criar postagem
    const postagem = document.createElement("article");
    postagem.classList.add("card", "post");

    postagem.innerHTML = `
        <div class="user">
            <div class="avatar">R</div>
            <div>
                <strong>Rakelly</strong>
                <span>Agora mesmo</span>
            </div>
        </div>

        <p class="post-text"></p>

        <div class="post-actions">
            <button class="btn-curtir">Curtir</button>
            <button class="btn-comentar">Comentar</button>
        </div>
    `;

    postagem.querySelector(".post-text").textContent = texto;

    feed.prepend(postagem);

    textoPost.value = "";

});

// Curtir e comentar
feed.addEventListener("click", function(event) {

    if (event.target.classList.contains("btn-curtir")) {
        event.target.textContent = "Curtido!";
    }

    if (event.target.classList.contains("btn-comentar")) {
        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {
            alert("Comentário registrado: " + comentario);
        }
    }

});
