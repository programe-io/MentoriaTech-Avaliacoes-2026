
// SISTEMA DE CURTIDAS
function curtir(botao) {
    let post = botao.closest(".post");
    let quantidade = post.querySelector(".quantidade");

    let numero = parseInt(quantidade.textContent);

    let curtido = botao.classList.toggle("liked");

    numero = numero + (curtido ? 1 : -1);

    quantidade.textContent = numero + " curtidas";

    botao.textContent = curtido ? "♥" : "♡";
}

// COMENTÁRIOS
function comentar(botao) {
    let post = botao.closest(".post");

    let campo = post.querySelector(".campo-comentario input");
    let lista = post.querySelector(".comentarios");

    let texto = campo.value.trim();

    if (texto === "") {
        alert("Digite um comentário!");
        return;
    }

    let comentario = document.createElement("p");

    let nome = document.createElement("strong");
    nome.textContent = "Você: ";

    comentario.appendChild(nome);
    comentario.appendChild(document.createTextNode(texto));

    lista.appendChild(comentario);

    campo.value = "";
}

// FOCAR COMENTÁRIO
function irComentario(botao) {
    let post = botao.closest(".post");

    post.querySelector(".campo-comentario input").focus();
}

// SALVAR PUBLICAÇÃO
function salvar(botao) {
    let salvo = botao.classList.toggle("salvo");

    botao.textContent = salvo ? "▣" : "♧";

    alert(salvo ? "Publicação salva!" : "Publicação removida dos salvos!");
}

// COMPARTILHAR
function compartilhar(botao) {
    let post = botao.closest(".post");
    let legenda = post.querySelector(".informacoes p");

    if (navigator.share) {
        navigator.share({
            title: "InstaConnect",
            text: legenda.innerText
        });
    } else {
        alert("Compartilhamento não disponível neste navegador.");
    }
}

// CRIAR PUBLICAÇÃO
function publicar() {
    let legenda = document.getElementById("legenda").value.trim();
    let imagem = document.getElementById("imagem").value.trim();

    if (legenda === "" && imagem === "") {
        alert("Adicione uma legenda ou imagem!");
        return;
    }

    let post = document.createElement("article");
    post.className = "post";

    let topo = document.createElement("div");
    topo.className = "post-topo";
    topo.innerHTML = `
        <img src="https://i.pravatar.cc/100?img=12">
        <div>
            <strong>meu.perfil</strong>
            <small>Agora</small>
        </div>
        <span class="mais">•••</span>
    `;

    post.appendChild(topo);

    if (imagem !== "") {
        let foto = document.createElement("img");
        foto.className = "foto-post";
        foto.src = imagem;
        foto.alt = "Foto publicada";

        foto.onerror = function() {
            alert("Não foi possível carregar essa imagem.");
            foto.remove();
        };

        post.appendChild(foto);
    }

    let acoes = document.createElement("div");
    acoes.className = "botoes-post";
    acoes.innerHTML = `
        <button onclick="curtir(this)">♡</button>
        <button onclick="irComentario(this)">💬</button>
        <button onclick="compartilhar(this)">↗</button>
        <button class="salvar" onclick="salvar(this)">♧</button>
    `;

    post.appendChild(acoes);

    let informacoes = document.createElement("div");
    informacoes.className = "informacoes";

    informacoes.innerHTML = `
        <strong class="quantidade">0 curtidas</strong>
        <div class="comentarios"></div>
        <div class="campo-comentario">
            <input placeholder="Adicione um comentário...">
            <button onclick="comentar(this)">Publicar</button>
        </div>
    `;

    let descricao = document.createElement("p");
    let nome = document.createElement("strong");
    nome.textContent = "meu.perfil ";
    descricao.append(nome, document.createTextNode(legenda));

    informacoes.insertBefore(descricao, informacoes.querySelector(".comentarios"));

    post.appendChild(informacoes);

    document.getElementById("feed").prepend(post);

    document.getElementById("legenda").value = "";
    document.getElementById("imagem").value = "";
}

// PESQUISAR PUBLICAÇÕES
function pesquisar() {
    let termo = document.getElementById("pesquisa")
        .value.toLowerCase();

    document.querySelectorAll(".post").forEach(post => {
        post.style.display =
            post.innerText.toLowerCase().includes(termo)
            ? "block" : "none";
    });
}
