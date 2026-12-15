
function curtir(botao) {
    if (botao.textContent === "Curtir") {
        botao.textContent = "Curtido!";
        botao.style.backgroundColor = "#198754";
    } else {
        botao.textContent = "Curtir";
        botao.style.backgroundColor = "#1877f2";
    }
}

function comentar() {
    let comentario = prompt("Digite seu comentário:");

    if (comentario !== null && comentario.trim() !== "") {
        alert("Comentário enviado: " + comentario);
    }
}

function novaPublicacao() {
    let texto = prompt("O que você está pensando?");

    if (texto !== null && texto.trim() !== "") {
        const artigo = document.createElement("article");
        artigo.className = "post";

        const cabecalho = document.createElement("div");
        cabecalho.className = "post-header";

        cabecalho.innerHTML = `
            <div class="user">
                <div class="avatar">B</div>
                <div>
                    <strong>Bianka</strong>
                    <span>Agora mesmo</span>
                </div>
            </div>
        `;

        const conteudo = document.createElement("div");
        conteudo.className = "post-text";

        const paragrafo = document.createElement("p");
        paragrafo.textContent = texto;

        conteudo.appendChild(paragrafo);

        const acoes = document.createElement("div");
        acoes.className = "post-actions";

        acoes.innerHTML = `
            <button onclick="curtir(this)">Curtir</button>
            <button onclick="comentar()">Comentar</button>
        `;

        artigo.appendChild(cabecalho);
        artigo.appendChild(conteudo);
        artigo.appendChild(acoes);

        document.querySelector(".feed").prepend(artigo);

        alert("Publicação realizada com sucesso!");
    }
}
