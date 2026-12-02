
// Seleciona os elementos da página
const botaoPublicar = document.querySelector("#botaoPublicar");
const campoTexto = document.querySelector("#textoPublicacao");
const feed = document.querySelector("#feed");

// Função para publicar uma postagem
botaoPublicar.addEventListener("click", function () {
    const texto = campoTexto.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const postagem = document.createElement("div");
    postagem.classList.add("postagem");

    postagem.innerHTML = `
        <h3>Minha publicação</h3>
        <p>${texto}</p>
        <button class="curtir">❤️ Curtir</button>
        <span>0 curtidas</span>
    `;

    feed.prepend(postagem);

    campoTexto.value = "";
});

// Função para curtir publicações
feed.addEventListener("click", function (event) {
    if (event.target.classList.contains("curtir")) {
        const contador = event.target.nextElementSibling;
        let curtidas = Number(contador.textContent.split(" ")[0]);

        curtidas++;

        contador.textContent = curtidas + " curtidas";
    }
});
