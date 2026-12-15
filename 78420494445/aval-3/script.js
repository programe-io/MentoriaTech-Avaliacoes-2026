
// Selecionar elementos
const mensagem = document.getElementById("mensagem");
const btnPublicar = document.getElementById("btnPublicar");
const listaPosts = document.getElementById("lista-posts");

// Criar publicação
btnPublicar.addEventListener("click", function() {

    const texto = mensagem.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const novaPostagem = document.createElement("article");

    novaPostagem.className = "post bg-white rounded-lg mb-6";

    novaPostagem.innerHTML = `
        <div class="flex items-center gap-3 p-4">

            <img
                src="https://i.pravatar.cc/100?img=1"
                class="foto-perfil"
                alt="Foto de perfil">

            <div>
                <h3 class="font-bold">Você</h3>
                <small class="text-gray-500">Agora mesmo</small>
            </div>

        </div>

        <div class="p-4">

            <p class="texto-post"></p>

            <div class="flex gap-5 text-xl mt-4">
                <button class="curtir">❤️</button>
                <button class="comentar">💬</button>
                <button class="compartilhar">📤</button>
            </div>

        </div>
    `;

    novaPostagem.querySelector(".texto-post").textContent = texto;

    listaPosts.prepend(novaPostagem);

    mensagem.value = "";

    alert("Publicação criada com sucesso!");

});

// Interações do feed
listaPosts.addEventListener("click", function(event) {

    const botao = event.target;

    // Curtir publicação
    if (botao.classList.contains("curtir")) {

        botao.classList.toggle("curtido");

        if (botao.classList.contains("curtido")) {
            botao.textContent = "❤️";
            botao.style.opacity = "0.6";
        } else {
            botao.textContent = "🤍";
            botao.style.opacity = "1";
        }
    }

    // Comentar publicação
    if (botao.classList.contains("comentar")) {

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {
            alert("Comentário registrado: " + comentario);
        }
    }

    // Compartilhar publicação
    if (botao.classList.contains("compartilhar")) {

        alert("Você selecionou compartilhar esta publicação!");

    }

});
