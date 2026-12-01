
// Função para curtir uma publicação
function curtir(botao) {
    if (botao.innerHTML.includes("♡")) {
        botao.innerHTML = "♥ Curtido";
        botao.style.backgroundColor = "#e91e63";
    } else {
        botao.innerHTML = "♡ Curtir";
        botao.style.backgroundColor = "#1877f2";
    }
}

// Função para comentar
function comentar() {
    let comentario = prompt("Digite seu comentário:");

    if (comentario !== null && comentario.trim() !== "") {
        alert("Comentário publicado: " + comentario);
    }
}

// Função para criar uma publicação
function publicar() {
    let texto = prompt("O que você está pensando?");

    if (texto !== null && texto.trim() !== "") {
        let novaPostagem = document.createElement("article");

        novaPostagem.className = "post";

        novaPostagem.innerHTML = `
            <div class="user">
                <div class="avatar">A</div>
                <div>
                    <strong>Aluno</strong>
                    <span>Agora mesmo</span>
                </div>
            </div>

            <p class="post-text">${texto}</p>

            <div class="post-actions">
                <button onclick="curtir(this)">♡ Curtir</button>
                <button onclick="comentar()">Comentar</button>
            </div>
        `;

        document.querySelector("main").appendChild(novaPostagem);

        alert("Publicação criada com sucesso!");
    }
}

console.log("Mini Feed funcionando!");
