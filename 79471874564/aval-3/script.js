
// ABRIR E FECHAR CRIAÇÃO
function abrirCriacao() {
    document.getElementById("modal").style.display = "flex";
}

function fecharCriacao() {
    document.getElementById("modal").style.display = "none";
}

// PUBLICAR FOTO
function publicar() {
    const legenda = document.getElementById("legenda").value.trim();
    const imagem = document.getElementById("imagem").value.trim();

    if (!legenda || !imagem) {
        alert("Preencha a legenda e o link da imagem!");
        return;
    }

    try {
        const url = new URL(imagem);

        if (!["http:", "https:"].includes(url.protocol)) {
            alert("Insira um link válido de imagem!");
            return;
        }

        const post = document.createElement("article");
        post.className = "post";

        const cabecalho = document.createElement("div");
        cabecalho.className = "post-header";
        cabecalho.innerHTML = '<div class="avatar">DV</div><strong>meu_perfil</strong><span>•••</span>';

        const foto = document.createElement("img");
        foto.className = "post-img";
        foto.src = url.href;
        foto.alt = "Foto publicada";
        foto.onerror = () => alert("Não foi possível carregar a imagem.");

        const acoes = document.createElement("div");
        acoes.className = "post-actions";
        acoes.innerHTML = `
            <button onclick="curtir(this)">♡</button>
            <button onclick="comentar(this)">💬</button>
            <button>➤</button>
            <button class="salvar">♧</button>
        `;

        const curtidas = document.createElement("p");
        curtidas.className = "likes";
        curtidas.innerHTML = "<strong>0 curtidas</strong>";

        const descricao = document.createElement("p");
        const usuario = document.createElement("strong");
        usuario.textContent = "meu_perfil ";
        descricao.append(usuario, document.createTextNode(legenda));

        post.append(cabecalho, foto, acoes, curtidas, descricao);

        document.getElementById("feed").prepend(post);

        document.getElementById("legenda").value = "";
        document.getElementById("imagem").value = "";

        fecharCriacao();

    } catch {
        alert("Endereço de imagem inválido!");
    }
}

// CURTIR PUBLICAÇÃO
function curtir(botao) {
    const post = botao.closest(".post");
    const curtidas = post.querySelector(".likes strong");

    let numero = Number(curtidas.textContent.split(" ")[0]);

    if (botao.classList.contains("curtido")) {
        numero--;
        botao.classList.remove("curtido");
        botao.textContent = "♡";
    } else {
        numero++;
        botao.classList.add("curtido");
        botao.textContent = "♥";
    }

    curtidas.textContent = numero + " curtidas";
}

// COMENTAR
function comentar(botao) {
    const texto = prompt("Digite seu comentário:");

    if (texto && texto.trim()) {
        const post = botao.closest(".post");
        const comentario = document.createElement("p");

        comentario.textContent = "Você: " + texto;
        post.appendChild(comentario);
    }
}

console.log("Instagram Clone iniciado!");
