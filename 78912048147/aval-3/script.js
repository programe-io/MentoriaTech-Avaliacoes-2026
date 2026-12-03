
// CURTIR PUBLICAÇÃO
function curtir(botao) {
    let post = botao.closest(".post");
    let total = post.querySelector(".total-likes");

    let numero = parseInt(total.textContent.match(/\d+/)[0]);

    let curtido = botao.classList.toggle("liked");

    numero += curtido ? 1 : -1;

    total.textContent = "👍 " + numero + " curtidas";

    botao.textContent = curtido ? "👍 Curtido" : "👍 Curtir";
}

// COMENTAR
function comentar(botao) {
    let post = botao.closest(".post");
    let input = post.querySelector(".comment-input input");
    let lista = post.querySelector(".comment-list");

    let texto = input.value.trim();

    if (!texto) return;

    let comentario = document.createElement("p");
    let nome = document.createElement("strong");

    nome.textContent = "Você: ";

    comentario.appendChild(nome);
    comentario.appendChild(document.createTextNode(texto));

    lista.appendChild(comentario);

    input.value = "";
}

// FOCAR COMENTÁRIO
function focarComentario(botao) {
    botao.closest(".post")
        .querySelector(".comment-input input").focus();
}

// COMPARTILHAR
function compartilhar(botao) {
    let post = botao.closest(".post");
    let texto = post.querySelector(".post-text");

    let conteudo = texto ? texto.textContent : "Veja esta publicação!";

    if (navigator.share) {
        navigator.share({
            title: "FaceConnect",
            text: conteudo
        });
    } else {
        alert("Compartilhamento não disponível neste navegador.");
    }
}

// CRIAR PUBLICAÇÃO
function publicar() {
    let texto = document.getElementById("texto").value.trim();
    let imagem = document.getElementById("imagem").value.trim();

    if (!texto && !imagem) {
        alert("Escreva algo ou adicione uma imagem!");
        return;
    }

    let post = document.createElement("article");
    post.className = "post";

    let cabecalho = document.createElement("div");
    cabecalho.className = "post-header";
    cabecalho.innerHTML = `
        <img src="https://i.pravatar.cc/100?img=12">
        <div>
            <strong>Meu Perfil</strong>
            <small>Agora · 🌎</small>
        </div>
        <span class="more">•••</span>
    `;

    post.appendChild(cabecalho);

    if (texto) {
        let descricao = document.createElement("p");
        descricao.className = "post-text";
        descricao.textContent = texto;
        post.appendChild(descricao);
    }

    if (imagem) {
        let foto = document.createElement("img");
        foto.className = "post-image";
        foto.src = imagem;
        foto.alt = "Foto publicada";

        foto.onerror = function() {
            alert("Não foi possível carregar a imagem.");
            foto.remove();
        };

        post.appendChild(foto);
    }

    let estatisticas = document.createElement("div");
    estatisticas.className = "post-stats";
    estatisticas.innerHTML = `
        <span class="total-likes">👍 0 curtidas</span>
        <span>0 comentários</span>
    `;

    let acoes = document.createElement("div");
    acoes.className = "post-buttons";
    acoes.innerHTML = `
        <button onclick="curtir(this)">👍 Curtir</button>
        <button onclick="focarComentario(this)">💬 Comentar</button>
        <button onclick="compartilhar(this)">↗ Compartilhar</button>
    `;

    let comentarios = document.createElement("div");
    comentarios.className = "comments";
    comentarios.innerHTML = `
        <div class="comment-list"></div>
        <div class="comment-input">
            <input placeholder="Escreva um comentário...">
            <button onclick="comentar(this)">Enviar</button>
        </div>
    `;

    post.append(estatisticas, acoes, comentarios);

    document.getElementById("feed").prepend(post);

    document.getElementById("texto").value = "";
    document.getElementById("imagem").value = "";
}

// PESQUISAR
function pesquisar() {
    let termo = document.getElementById("pesquisa")
        .value.toLowerCase();

    document.querySelectorAll(".post").forEach(post => {
        post.style.display =
            post.textContent.toLowerCase().includes(termo)
            ? "block" : "none";
    });
}

// VOLTAR PARA O FEED
function irParaFeed() {
    document.getElementById("feed").scrollIntoView({
        behavior: "smooth"
    });
}
