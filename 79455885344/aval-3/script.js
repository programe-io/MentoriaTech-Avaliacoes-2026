
const videos = [
    "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4"
];

const posts = [
    {
        usuario: "Mariana Silva",
        foto: "https://i.pravatar.cc/100?img=47",
        tipo: "foto",
        arquivo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=700",
        descricao: "Um dia maravilhoso! ❤️",
        curtidas: 120
    },
    {
        usuario: "Lucas Oliveira",
        foto: "https://i.pravatar.cc/100?img=12",
        tipo: "video",
        arquivo: videos[0],
        descricao: "Confira esse vídeo! 🎬",
        curtidas: 250
    },
    {
        usuario: "Ana Costa",
        foto: "https://i.pravatar.cc/100?img=32",
        tipo: "foto",
        arquivo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700",
        descricao: "Aproveitando o momento! ✨",
        curtidas: 340
    },
    {
        usuario: "Pedro Santos",
        foto: "https://i.pravatar.cc/100?img=44",
        tipo: "video",
        arquivo: videos[1],
        descricao: "Olha esse vídeo! 😂",
        curtidas: 500
    },
    {
        usuario: "Julia Mendes",
        foto: "https://i.pravatar.cc/100?img=25",
        tipo: "foto",
        arquivo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=700",
        descricao: "Mais uma publicação! 💕",
        curtidas: 180
    }
];

const publicacoes = document.getElementById("publicacoes");

function carregarPosts(lista = posts) {
    publicacoes.innerHTML = "";

    lista.forEach((post, index) => {
        const midia = post.tipo === "video"
            ? `<video class="conteudo" controls playsinline preload="metadata">
                <source src="${post.arquivo}" type="video/mp4">
                Seu navegador não conseguiu carregar o vídeo.
               </video>`
            : `<img class="conteudo" src="${post.arquivo}" alt="Foto de ${post.usuario}">`;

        const card = document.createElement("article");
        card.className = "publicacao";

        card.innerHTML = `
            <div class="usuario">
                <img src="${post.foto}" alt="Perfil">
                <strong>${post.usuario}</strong>
            </div>

            ${midia}

            <p>${post.descricao}</p>

            <div class="acoes">
                <button class="curtir">❤️ Curtir (${post.curtidas})</button>
                <button class="comentar">💬 Comentar</button>
                <button class="compartilhar">🔗 Compartilhar</button>
            </div>

            <div class="comentarios">
                <div class="lista-comentarios"></div>
                <input class="entrada-comentario"
                    placeholder="Escreva um comentário...">
            </div>
        `;

        const botaoCurtir = card.querySelector(".curtir");

        botaoCurtir.onclick = () => {
            if (!post.curtiu) {
                post.curtidas++;
                post.curtiu = true;
            } else {
                post.curtidas--;
                post.curtiu = false;
            }

            botaoCurtir.textContent =
                `${post.curtiu ? "❤️ Curtido" : "❤️ Curtir"} (${post.curtidas})`;
        };

        card.querySelector(".comentar").onclick = () => {
            const entrada = card.querySelector(".entrada-comentario");
            const texto = entrada.value.trim();

            if (!texto) return;

            const comentario = document.createElement("p");
            comentario.className = "comentario";
            comentario.textContent = "Você: " + texto;

            card.querySelector(".lista-comentarios")
                .appendChild(comentario);

            entrada.value = "";
        };

        card.querySelector(".compartilhar").onclick = async () => {
            const link = location.href + "#post-" + post.usuario;

            if (navigator.share) {
                try {
                    await navigator.share({
                        title: "LiveTok",
                        text: post.descricao,
                        url: link
                    });
                } catch (erro) {
                    console.log("Compartilhamento cancelado.");
                }
            } else {
                await navigator.clipboard.writeText(link);
                alert("Link copiado!");
            }
        };

        publicacoes.appendChild(card);
    });
}

function mostrarInicio() {
    document.getElementById("feed").hidden = false;
    document.getElementById("stories").hidden = false;
    document.getElementById("mensagens").hidden = true;
    carregarPosts();
}

function mostrarFotos() {
    document.getElementById("feed").hidden = false;
    document.getElementById("stories").hidden = false;
    document.getElementById("mensagens").hidden = true;

    carregarPosts(posts.filter(post => post.tipo === "foto"));
}

function mostrarMensagens() {
    document.getElementById("feed").hidden = true;
    document.getElementById("stories").hidden = true;
    document.getElementById("mensagens").hidden = false;
}

const mensagens = [];

function enviarMensagem() {
    const campo = document.getElementById("textoMensagem");
    const texto = campo.value.trim();

    if (!texto) return;

    mensagens.push(texto);

    const mensagem = document.createElement("p");
    mensagem.textContent = "Você: " + texto;

    document.getElementById("listaMensagens").appendChild(mensagem);

    campo.value = "";
}

document.getElementById("pesquisa").addEventListener("input", function() {
    const termo = this.value.toLowerCase();

    carregarPosts(posts.filter(post =>
        post.usuario.toLowerCase().includes(termo)
    ));
});

carregarPosts();
