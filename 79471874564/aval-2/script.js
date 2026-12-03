
// FEED SOCIAL - JAVASCRIPT

// Selecionar elementos do HTML
const textoPost = document.getElementById("textoPost");
const feed = document.getElementById("feed");

// FUNÇÃO PARA PUBLICAR
function publicar() {

    const texto = textoPost.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const novoPost = document.createElement("article");

    novoPost.classList.add("post");

    novoPost.innerHTML = `
        <div class="post-topo">
            <div class="avatar">DV</div>

            <div>
                <h3>Meu Perfil</h3>
                <small>Agora mesmo</small>
            </div>
        </div>

        <p></p>

        <div class="acoes">
            <button onclick="curtir(this)">
                ❤️ Curtir <span>0</span>
            </button>

            <button onclick="comentar(this)">
                💬 Comentar
            </button>
        </div>
    `;

    // Inserir texto com segurança
    novoPost.querySelector("p").textContent = texto;

    // Adicionar publicação no início do feed
    feed.prepend(novoPost);

    // Limpar campo de texto
    textoPost.value = "";

    alert("Publicação realizada com sucesso!");
}


// FUNÇÃO PARA CURTIR
function curtir(botao) {

    const numero = botao.querySelector("span");

    let curtidas = Number(numero.textContent);

    if (botao.classList.contains("curtido")) {

        curtidas--;

        botao.classList.remove("curtido");

    } else {

        curtidas++;

        botao.classList.add("curtido");

    }

    numero.textContent = curtidas;
}


// FUNÇÃO PARA COMENTAR
function comentar(botao) {

    const comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {

        alert("Comentário publicado: " + comentario);

    } else {

        alert("Digite um comentário válido!");

    }
}


// MENSAGEM DE INICIALIZAÇÃO
console.log("Feed Social iniciado com sucesso!");
