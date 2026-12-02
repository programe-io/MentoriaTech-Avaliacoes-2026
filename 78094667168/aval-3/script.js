
let publicacoes = [
    {
        usuario: "maria",
        imagem: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800",
        legenda: "Flores deixam qualquer dia mais bonito! 🌸",
        curtidas: 12,
        comentarios: []
    },
    {
        usuario: "lucas",
        imagem: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
        legenda: "Aproveitando a beleza da natureza! 🌿",
        curtidas: 25,
        comentarios: []
    },
    {
        usuario: "ana",
        imagem: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800",
        legenda: "Novas aventuras e momentos especiais! ❤️",
        curtidas: 8,
        comentarios: []
    }
];

function mostrarPublicacoes() {
    const feed = document.getElementById("publicacoes");

    feed.innerHTML = "";

    publicacoes.forEach((post, index) => {
        const artigo = document.createElement("article");
        artigo.className = "post";

        const cabecalho = document.createElement("div");
        cabecalho.className = "post-header";
        cabecalho.textContent = "👤 @" + post.usuario;

        const imagem = document.createElement("img");
        imagem.src = post.imagem;
        imagem.alt = "Publicação de " + post.usuario;

        imagem.onerror = () => {
            imagem.alt = "Imagem indisponível";
        };

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const curtir = document.createElement("button");
        curtir.textContent = "❤️";
        curtir.onclick = () => darLike(index);

        const comentarioIcone = document.createElement("button");
        comentarioIcone.textContent = "💬";

        acoes.appendChild(curtir);
        acoes.appendChild(comentarioIcone);

        const legenda = document.createElement("div");
        legenda.className = "legenda";
        legenda.textContent =
            "❤️ " + post.curtidas + " curtidas | " +
            post.usuario + ": " + post.legenda;

        const comentarios = document.createElement("div");
        comentarios.className = "comentarios";

        const campo = document.createElement("input");
        campo.placeholder = "Adicione um comentário...";
        campo.id = "comentario-" + index;

        const botao = document.createElement("button");
        botao.textContent = "Enviar";
        botao.onclick = () => comentar(index);

        comentarios.appendChild(campo);
        comentarios.appendChild(botao);

        post.comentarios.forEach(texto => {
            const item = document.createElement("div");
            item.className = "comentario-item";
            item.textContent = "💬 " + texto;
            comentarios.appendChild(item);
        });

        artigo.appendChild(cabecalho);
        artigo.appendChild(imagem);
        artigo.appendChild(acoes);
        artigo.appendChild(legenda);
        artigo.appendChild(comentarios);

        feed.appendChild(artigo);
    });
}

function darLike(index) {
    publicacoes[index].curtidas++;
    mostrarPublicacoes();
}

function comentar(index) {
    const campo = document.getElementById("comentario-" + index);
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite um comentário!");
        return;
    }

    publicacoes[index].comentarios.push(texto);

    mostrarPublicacoes();
}

function publicar() {
    const usuario = document.getElementById("usuario").value.trim();
    const imagem = document.getElementById("imagem").value.trim();
    const legenda = document.getElementById("legenda").value.trim();

    if (!usuario || !imagem || !legenda) {
        alert("Preencha todos os campos!");
        return;
    }

    try {
        const url = new URL(imagem);

        if (url.protocol !== "https:" && url.protocol !== "http:") {
            alert("Insira um endereço de imagem válido!");
            return;
        }
    } catch {
        alert("Insira uma URL válida para a imagem!");
        return;
    }

    publicacoes.unshift({
        usuario: usuario,
        imagem: imagem,
        legenda: legenda,
        curtidas: 0,
        comentarios: []
    });

    document.getElementById("usuario").value = "";
    document.getElementById("imagem").value = "";
    document.getElementById("legenda").value = "";

    mostrarPublicacoes();

    alert("Publicação compartilhada com sucesso!");
}

mostrarPublicacoes();
