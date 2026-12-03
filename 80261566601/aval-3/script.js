
// CURTIR E DESCURTIR PUBLICAÇÃO
function curtir(botao) {

    const curtido = botao.dataset.curtido === "true";

    if (curtido) {
        botao.dataset.curtido = "false";
        botao.textContent = "❤️";
        botao.style.color = "";
    } else {
        botao.dataset.curtido = "true";
        botao.textContent = "❤️";
        botao.style.color = "#e1306c";
    }
}

// COMENTAR PUBLICAÇÃO
function comentar(botao) {

    const post = botao.closest(".post");
    const comentarios = post.querySelector(".comentarios");

    let campo = comentarios.querySelector("input");

    if (!campo) {
        campo = document.createElement("input");
        campo.placeholder = "Adicione um comentário...";
        campo.style.width = "100%";
        campo.style.padding = "10px";
        campo.style.marginTop = "10px";

        comentarios.appendChild(campo);
    }

    campo.focus();

    campo.onkeydown = function(event) {

        if (event.key === "Enter" && campo.value.trim() !== "") {

            const novoComentario = document.createElement("p");

            novoComentario.textContent = "Você: " + campo.value;

            comentarios.appendChild(novoComentario);

            campo.remove();
        }
    };
}

// COMPARTILHAR PUBLICAÇÃO
async function compartilhar() {

    try {
        if (navigator.share) {

            await navigator.share({
                title: "InstaWeb",
                text: "Confira esta publicação!",
                url: window.location.href
            });

        } else {

            await navigator.clipboard.writeText(
                window.location.href
            );

            alert("Link copiado!");
        }

    } catch (erro) {
        console.log("Compartilhamento cancelado.");
    }
}

// SALVAR PUBLICAÇÃO
function salvarPublicacao(botao) {

    const salvo = botao.dataset.salvo === "true";

    botao.dataset.salvo = String(!salvo);

    botao.textContent = salvo ? "🔖" : "✅";
}

// SEGUIR USUÁRIOS
function seguirUsuario(botao) {

    if (botao.textContent === "Seguir") {

        botao.textContent = "Seguindo";
        botao.style.color = "#888";

    } else {

        botao.textContent = "Seguir";
        botao.style.color = "#0095f6";

    }
}

// CRIAR PUBLICAÇÃO
function criarPublicacao() {

    const texto = prompt("O que você deseja publicar?");

    if (!texto || texto.trim() === "") {
        return;
    }

    const imagem = prompt("Cole a URL da imagem (opcional):");

    const feed = document.querySelector(".feed");

    const post = document.createElement("article");

    post.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const fotoPerfil = document.createElement("img");
    fotoPerfil.src = "https://i.pravatar.cc/100?img=11";
    fotoPerfil.alt = "Seu perfil";

    const usuario = document.createElement("div");

    const nome = document.createElement("h3");
    nome.textContent = "meuperfil";

    const data = document.createElement("small");
    data.textContent = "Agora mesmo";

    usuario.append(nome, data);
    cabecalho.append(fotoPerfil, usuario);

    const descricao = document.createElement("p");
    descricao.textContent = texto;
    descricao.style.padding = "15px";

    post.append(cabecalho, descricao);

    if (imagem && imagem.trim() !== "") {
        try {
            const url = new URL(imagem);

            if (url.protocol === "https:" || url.protocol === "http:") {
                const foto = document.createElement("img");
                foto.className = "post-image";
                foto.src = url.href;
                foto.alt = "Imagem publicada";
                post.appendChild(foto);
            }
        } catch (erro) {
            alert("URL da imagem inválida.");
        }
    }

    const acoes = document.createElement("div");
    acoes.className = "post-actions";

    acoes.innerHTML = `
        <button onclick="curtir(this)">❤️</button>
        <button onclick="comentar(this)">💬</button>
        <button onclick="compartilhar()">📤</button>
        <button class="salvar"
            onclick="salvarPublicacao(this)">🔖</button>
    `;

    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";
    comentarios.style.padding = "10px 15px";

    post.append(acoes, comentarios);

    feed.prepend(post);
}

// STORIES
document.querySelectorAll(".story").forEach(story => {

    story.addEventListener("click", () => {
        alert("Você abriu o story de " +
            story.querySelector("p").textContent);
    });

});

// PESQUISAR CONTEÚDO
function pesquisarConteudo(termo) {

    const posts = document.querySelectorAll(".post");

    posts.forEach(post => {

        const texto = post.textContent.toLowerCase();

        post.style.display =
            texto.includes(termo.toLowerCase()) ? "block" : "none";

    });
}

console.log("InstaWeb iniciado com sucesso!");
