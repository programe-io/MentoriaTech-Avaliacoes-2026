
const feed = document.getElementById("feed");
const publicar = document.getElementById("publicar");

// CURTIR PUBLICAÇÕES
function ativarCurtidas(post) {
    const botao = post.querySelector(".like");
    const contador = post.querySelector(".curtidas");

    let curtidas = 0;

    botao.addEventListener("click", () => {
        botao.classList.toggle("ativo");

        if (botao.classList.contains("ativo")) {
            curtidas++;
            botao.textContent = "♥";
        } else {
            curtidas--;
            botao.textContent = "♡";
        }

        contador.textContent = curtidas + " curtidas";
    });
}

// COMENTÁRIOS
function ativarComentarios(post) {
    const input = post.querySelector(".adicionar-comentario input");
    const botao = post.querySelector(".enviar-comentario");
    const area = post.querySelector(".comentarios");

    botao.addEventListener("click", () => {
        const texto = input.value.trim();

        if (texto === "") {
            alert("Digite um comentário!");
            return;
        }

        const comentario = document.createElement("p");
        comentario.textContent = "👤 Você: " + texto;

        area.appendChild(comentario);
        input.value = "";
    });
}

// SALVAR PUBLICAÇÃO
function ativarSalvar(post) {
    const botao = post.querySelector(".salvar");

    botao.addEventListener("click", () => {
        botao.classList.toggle("ativo");

        if (botao.classList.contains("ativo")) {
            botao.textContent = "▣";
            alert("Publicação salva!");
        } else {
            botao.textContent = "♧";
        }
    });
}

// ATIVAR FUNÇÕES DOS POSTS EXISTENTES
function configurarPost(post) {
    ativarCurtidas(post);
    ativarComentarios(post);
    ativarSalvar(post);
}

document.querySelectorAll(".post").forEach(configurarPost);

// CRIAR NOVA PUBLICAÇÃO
publicar.addEventListener("click", () => {
    const usuario = document.getElementById("novoUsuario").value.trim();
    const imagem = document.getElementById("novaImagem").value.trim();
    const legenda = document.getElementById("novaLegenda").value.trim();

    if (!usuario || !imagem || !legenda) {
        alert("Preencha todos os campos!");
        return;
    }

    try {
        const url = new URL(imagem);

        if (!["http:", "https:"].includes(url.protocol)) {
            alert("Informe uma URL de imagem válida!");
            return;
        }
    } catch {
        alert("Informe uma URL válida!");
        return;
    }

    const post = document.createElement("article");
    post.classList.add("post");

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const avatar = document.createElement("img");
    avatar.src = "https://i.pravatar.cc/100?img=13";
    avatar.alt = "Foto do perfil";

    const nome = document.createElement("strong");
    nome.textContent = usuario;

    const opcoes = document.createElement("span");
    opcoes.textContent = "•••";

    cabecalho.append(avatar, nome, opcoes);

    const foto = document.createElement("img");
    foto.className = "foto-post";
    foto.src = imagem;
    foto.alt = "Imagem da publicação";

    const acoes = document.createElement("div");
    acoes.className = "acoes";
    acoes.innerHTML = `
        <button class="like">♡</button>
        <button>💬</button>
        <button>↗</button>
        <button class="salvar">♧</button>
    `;

    const curtidas = document.createElement("p");
    curtidas.className = "curtidas";
    curtidas.textContent = "0 curtidas";

    const texto = document.createElement("p");
    texto.className = "legenda";

    const usuarioTexto = document.createElement("strong");
    usuarioTexto.textContent = usuario + " ";

    texto.append(usuarioTexto, document.createTextNode(legenda));

    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    const areaComentario = document.createElement("div");
    areaComentario.className = "adicionar-comentario";

    const input = document.createElement("input");
    input.placeholder = "Adicione um comentário...";

    const botaoComentario = document.createElement("button");
    botaoComentario.className = "enviar-comentario";
    botaoComentario.textContent = "Publicar";

    areaComentario.append(input, botaoComentario);

    post.append(
        cabecalho,
        foto,
        acoes,
        curtidas,
        texto,
        comentarios,
        areaComentario
    );

    feed.prepend(post);

    configurarPost(post);

    document.getElementById("novoUsuario").value = "";
    document.getElementById("novaImagem").value = "";
    document.getElementById("novaLegenda").value = "";

    alert("Publicação criada com sucesso!");
});

// BOTÕES DE SEGUIR
document.querySelectorAll(".seguir").forEach(botao => {
    botao.addEventListener("click", () => {
        if (botao.textContent === "Seguir") {
            botao.textContent = "Seguindo";
            botao.style.color = "#888";
        } else {
            botao.textContent = "Seguir";
            botao.style.color = "#0095f6";
        }
    });
});
