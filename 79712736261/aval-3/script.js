
// CURTIR E DESCURTIR PUBLICAÇÕES

function curtir(botao) {

    const post = botao.closest(".post");
    const contador = post.querySelector(".likes");

    let curtidas = Number(contador.dataset.count || 0);

    if (!contador.dataset.count) {
        const numeroInicial = contador.textContent.replace(/\D/g, "");
        curtidas = Number(numeroInicial) || 0;
    }

    if (botao.classList.contains("liked")) {

        curtidas--;

        botao.classList.remove("liked");
        botao.querySelector("i").className = "bx bx-heart";

    } else {

        curtidas++;

        botao.classList.add("liked");
        botao.querySelector("i").className = "bx bxs-heart";

    }

    contador.dataset.count = curtidas;

    contador.textContent =
        curtidas.toLocaleString("pt-BR") + " curtidas";

}


// MOSTRAR E ESCONDER COMENTÁRIOS

function mostrarComentarios(botao) {

    const post = botao.closest(".post");
    const comentarios = post.querySelector(".comments");

    comentarios.classList.toggle("hidden");

}


// ADICIONAR COMENTÁRIO

function comentar(botao) {

    const area = botao.closest(".comments");
    const input = area.querySelector(".comment-input");

    const texto = input.value.trim();

    if (texto === "") {
        alert("Digite um comentário primeiro!");
        return;
    }

    const novoComentario = document.createElement("p");

    const usuario = document.createElement("strong");

    usuario.textContent = "seu_usuario";

    novoComentario.appendChild(usuario);

    novoComentario.appendChild(
        document.createTextNode(" " + texto)
    );

    area.insertBefore(
        novoComentario,
        area.querySelector(".flex")
    );

    input.value = "";

}


// SEGUIR E DEIXAR DE SEGUIR

function seguir(botao) {

    if (botao.textContent.trim() === "Seguir") {

        botao.textContent = "Seguindo";

        botao.classList.remove("text-blue-500");
        botao.classList.add("text-gray-500");

    } else {

        botao.textContent = "Seguir";

        botao.classList.remove("text-gray-500");
        botao.classList.add("text-blue-500");

    }

}


// SALVAR PUBLICAÇÃO

function salvar(botao) {

    const icone = botao.querySelector("i");

    if (icone.classList.contains("bxs-bookmark")) {

        icone.className = "bx bx-bookmark";

    } else {

        icone.className = "bx bxs-bookmark";

    }

}


// ABRIR STORY

function abrirStory(nome) {

    document.getElementById("storyName").textContent = nome;

    document
        .getElementById("storyModal")
        .classList.remove("hidden");

}


// FECHAR STORY

function fecharStory() {

    document
        .getElementById("storyModal")
        .classList.add("hidden");

}


// PESQUISAR PUBLICAÇÕES

function pesquisar() {

    const termo = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const publicacoes = document.querySelectorAll(".post");

    publicacoes.forEach(post => {

        const conteudo = post.dataset.search.toLowerCase();

        post.style.display = conteudo.includes(termo)
            ? "block"
            : "none";

    });

}


// IR PARA O INÍCIO

function irInicio() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// CRIAR NOVA PUBLICAÇÃO

function novaPublicacao() {

    const texto = prompt("O que você deseja publicar?");

    if (!texto || texto.trim() === "") {
        return;
    }

    const post = document.createElement("article");

    post.className =
        "post bg-white border border-gray-200 rounded-lg mb-5";

    post.dataset.search = texto.toLowerCase();


    // Cabeçalho da publicação

    const cabecalho = document.createElement("div");

    cabecalho.className =
        "flex items-center gap-3 p-3";


    const avatar = document.createElement("img");

    avatar.src =
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100";

    avatar.className =
        "w-10 h-10 rounded-full object-cover";


    const nome = document.createElement("strong");

    nome.className = "text-sm";

    nome.textContent = "seu_usuario";

    cabecalho.append(avatar, nome);


    // Texto da publicação

    const conteudo = document.createElement("p");

    conteudo.className = "p-3 text-sm";

    conteudo.textContent = texto;


    // Botões de interação

    const acoes = document.createElement("div");

    acoes.className = "p-3 flex gap-4 text-2xl";


    const curtirBotao = document.createElement("button");

    curtirBotao.className =
        "like-button icon-button";

    curtirBotao.innerHTML =
        '<i class="bx bx-heart"></i>';

    curtirBotao.onclick = function() {
        curtir(this);
    };


    const contador = document.createElement("p");

    contador.className =
        "likes font-semibold text-sm";

    contador.textContent = "0 curtidas";


    acoes.appendChild(curtirBotao);


    // Adicionar elementos ao post

    post.append(
        cabecalho,
        conteudo,
        acoes,
        contador
    );


    // Inserir no feed

    const feed = document.querySelector("section.flex-1");

    feed.appendChild(post);

}
