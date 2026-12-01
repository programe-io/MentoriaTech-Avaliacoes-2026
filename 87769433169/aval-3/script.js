
/* ABRIR MODAL DE PUBLICAÇÃO */

function abrirModal() {

    const modal = document.getElementById("modal");

    modal.classList.add("ativo");

}


/* FECHAR MODAL */

function fecharModal() {

    const modal = document.getElementById("modal");

    modal.classList.remove("ativo");

}


/* CRIAR NOVA PUBLICAÇÃO */

function criarPublicacao() {

    const texto = document.getElementById("novaPublicacao");

    const imagem = document.getElementById("imagemPublicacao");

    const conteudo = texto.value.trim();

    const urlImagem = imagem.value.trim();

    if (conteudo === "") {

        alert("Escreva uma legenda para publicar!");

        return;

    }

    // Cria a publicação
    const post = document.createElement("article");

    post.className = "post";

    // Cabeçalho
    const cabecalho = document.createElement("div");

    cabecalho.className = "post-header";

    cabecalho.innerHTML = `
        <div class="usuario-post">

            <img src="https://i.pravatar.cc/150?img=12"
                 alt="Meu perfil">

            <div>
                <strong>paulo.silva</strong>
                <span>Agora</span>
            </div>

        </div>

        <button class="opcoes" onclick="mostrarOpcoes(this)">
            ⋯
        </button>
    `;

    // Texto da publicação
    const legenda = document.createElement("div");

    legenda.className = "informacoes-post";

    const paragrafo = document.createElement("p");

    const usuario = document.createElement("strong");

    usuario.textContent = "paulo.silva ";

    paragrafo.append(usuario, document.createTextNode(conteudo));

    const curtidas = document.createElement("strong");

    curtidas.innerHTML = `
        <span class="contador">0</span> curtidas
    `;

    legenda.append(curtidas, paragrafo);

    // Imagem opcional
    if (urlImagem !== "") {

        try {

            const endereco = new URL(urlImagem);

            if (!["http:", "https:"].includes(endereco.protocol)) {
                throw new Error("URL inválida");
            }

            const foto = document.createElement("img");

            foto.className = "imagem-post";

            foto.src = endereco.href;

            foto.alt = "Imagem da publicação";

            post.append(cabecalho, foto, legenda);

        } catch (erro) {

            alert("Informe um endereço de imagem válido.");

            return;

        }

    } else {

        post.append(cabecalho, legenda);

    }

    // Botões de interação
    const acoes = document.createElement("div");

    acoes.className = "acoes";

    acoes.innerHTML = `
        <div>
            <button class="icone curtir"
                    onclick="curtirPost(this)">♡</button>

            <button class="icone"
                    onclick="focarComentario(this)">♧</button>

            <button class="icone"
                    onclick="compartilharPost(this)">➤</button>
        </div>

        <button class="icone salvar"
                onclick="salvarPost(this)">♧</button>
    `;

    post.appendChild(acoes);

    // Campo de comentário
    const comentarios = document.createElement("div");

    comentarios.className = "campo-comentario";

    comentarios.innerHTML = `
        <input type="text"
               placeholder="Adicione um comentário...">

        <button onclick="adicionarComentario(this)">
            Publicar
        </button>
    `;

    post.appendChild(comentarios);

    // Insere a publicação no início do feed
    document.getElementById("feed").prepend(post);

    // Limpa os campos
    texto.value = "";

    imagem.value = "";

    fecharModal();

}


/* CURTIR PUBLICAÇÃO */

function curtirPost(botao) {

    const post = botao.closest(".post");

    const contador = post.querySelector(".contador");

    let quantidade = Number(contador.textContent);

    if (botao.classList.contains("curtido")) {

        quantidade--;

        botao.classList.remove("curtido");

        botao.textContent = "♡";

    } else {

        quantidade++;

        botao.classList.add("curtido");

        botao.textContent = "♥";

    }

    contador.textContent = quantidade;

}


/* SALVAR PUBLICAÇÃO */

function salvarPost(botao) {

    botao.classList.toggle("salvo");

    if (botao.classList.contains("salvo")) {

        botao.textContent = "▣";

        alert("Publicação salva!");

    } else {

        botao.textContent = "♧";

        alert("Publicação removida dos salvos.");

    }

}


/* ADICIONAR COMENTÁRIO */

function adicionarComentario(botao) {

    const post = botao.closest(".post");

    const campo = post.querySelector(
        ".campo-comentario input"
    );

    const texto = campo.value.trim();

    if (texto === "") {

        alert("Digite um comentário!");

        return;

    }

    // Cria um novo comentário
    const comentario = document.createElement("p");

    comentario.style.padding = "10px 13px";
    comentario.style.fontSize = "13px";

    const nome = document.createElement("strong");

    nome.textContent = "paulo.silva ";

    comentario.append(nome, document.createTextNode(texto));

    // Insere antes do campo de comentário
    const campoComentario = post.querySelector(".campo-comentario");

    campoComentario.before(comentario);

    // Limpa o campo
    campo.value = "";

}


/* FOCAR NO CAMPO DE COMENTÁRIO */

function focarComentario(botao) {

    const post = botao.closest(".post");

    const campo = post.querySelector(
        ".campo-comentario input"
    );

    campo.focus();

}


/* COMPARTILHAR PUBLICAÇÃO */

function compartilharPost(botao) {

    const post = botao.closest(".post");

    const legenda = post.querySelector(
        ".informacoes-post p"
    );

    const texto = legenda
        ? legenda.textContent
        : "Confira esta publicação!";

    if (navigator.clipboard) {

        navigator.clipboard.writeText(texto)
            .then(function() {

                alert("Texto copiado para compartilhar!");

            })
            .catch(function() {

                alert("Não foi possível copiar o texto.");

            });

    } else {

        alert("Recurso de cópia indisponível.");

    }

}


/* SEGUIR USUÁRIO */

function seguirUsuario(botao) {

    if (botao.textContent === "Seguir") {

        botao.textContent = "Seguindo";

        botao.style.color = "#888";

    } else {

        botao.textContent = "Seguir";

        botao.style.color = "#0095f6";

    }

}


/* ABRIR STORY */

function abrirStory(elemento) {

    const usuario = elemento.querySelector("p").textContent;

    alert("Você está visualizando o story de " + usuario);

}


/* OPÇÕES DA PUBLICAÇÃO */

function mostrarOpcoes(botao) {

    alert("Opções da publicação:\n\n1. Denunciar\n2. Copiar link\n3. Ocultar");

}
