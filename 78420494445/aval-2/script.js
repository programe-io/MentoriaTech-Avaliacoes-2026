
// Selecionar elementos
const mensagem = document.getElementById("mensagem");
const btnPublicar = document.getElementById("btnPublicar");
const listaPosts = document.getElementById("lista-posts");

// Criar uma nova publicação
btnPublicar.addEventListener("click", function() {

    const texto = mensagem.value.trim();

    if (texto === "") {
        alert("Digite uma mensagem antes de publicar!");
        return;
    }

    const post = document.createElement("article");

    post.className = "post";

    post.innerHTML = `
        <div class="perfil">
            <img src="https://i.pravatar.cc/100?img=12"
                 alt="Foto de perfil">

            <div>
                <h3>Você</h3>
                <small>Agora mesmo</small>
            </div>
        </div>

        <p></p>

        <div class="acoes">
            <button class="curtir">❤️ Curtir</button>
            <button class="comentar">💬 Comentar</button>
            <button class="compartilhar">↗ Compartilhar</button>
        </div>
    `;

    post.querySelector("p").textContent = texto;

    listaPosts.prepend(post);

    mensagem.value = "";

    alert("Publicação realizada com sucesso!");

});

// Curtir publicações
listaPosts.addEventListener("click", function(event) {

    if (event.target.classList.contains("curtir")) {

        const botao = event.target;

        if (botao.dataset.curtido === "sim") {
            botao.dataset.curtido = "nao";
            botao.textContent = "❤️ Curtir";
        } else {
            botao.dataset.curtido = "sim";
            botao.textContent = "❤️ Curtido!";
        }

    }

    // Comentar
    if (event.target.classList.contains("comentar")) {

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {
            alert("Comentário registrado: " + comentario);
        }

    }

    // Compartilhar
    if (event.target.classList.contains("compartilhar")) {

        alert("Obrigado por compartilhar esta publicação!");

    }

});
