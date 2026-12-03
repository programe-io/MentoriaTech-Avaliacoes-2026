
let posts = JSON.parse(localStorage.getItem("socialPosts")) || [];

function salvar() {
    localStorage.setItem("socialPosts", JSON.stringify(posts));
}

function publicar() {
    const nome = document.getElementById("nome").value.trim();
    const texto = document.getElementById("texto").value.trim();
    const imagem = document.getElementById("imagem").value.trim();

    if (!nome || !texto) {
        alert("Digite seu nome e escreva uma publicação!");
        return;
    }

    if (imagem) {
        try {
            const url = new URL(imagem);

            if (!["http:", "https:"].includes(url.protocol)) {
                throw new Error();
            }
        } catch {
            alert("Digite uma URL de imagem válida!");
            return;
        }
    }

    const novoPost = {
        id: Date.now(),
        nome,
        texto,
        imagem,
        curtidas: 0,
        gostei: false,
        comentarios: [],
        data: new Date().toLocaleString("pt-BR")
    };

    posts.unshift(novoPost);

    salvar();
    mostrarPosts();

    document.getElementById("nome").value = "";
    document.getElementById("texto").value = "";
    document.getElementById("imagem").value = "";
}

function curtir(id) {
    const post = posts.find(p => p.id === id);

    if (!post) return;

    post.gostei = !post.gostei;
    post.curtidas += post.gostei ? 1 : -1;

    salvar();
    mostrarPosts();
}

function excluir(id) {
    if (!confirm("Deseja excluir esta publicação?")) return;

    posts = posts.filter(p => p.id !== id);

    salvar();
    mostrarPosts();
}

function comentar(id) {
    const campo = document.getElementById("comentario-" + id);
    const texto = campo.value.trim();

    if (!texto) {
        alert("Digite um comentário!");
        return;
    }

    const post = posts.find(p => p.id === id);

    if (!post) return;

    post.comentarios.push(texto);

    salvar();
    mostrarPosts();
}

function compartilhar(texto) {
    if (navigator.share) {
        navigator.share({
            title: "SocialFeed",
            text: texto
        }).catch(() => {});
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(texto)
            .then(() => alert("Publicação copiada!"))
            .catch(() => alert("Não foi possível copiar."));
    } else {
        alert(texto);
    }
}

function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

function mostrarPosts(filtro = "") {
    const area = document.getElementById("postagens");

    area.innerHTML = "";

    const encontrados = posts.filter(post =>
        (post.nome + " " + post.texto)
            .toLowerCase()
            .includes(filtro.toLowerCase())
    );

    if (encontrados.length === 0) {
        area.innerHTML = '<p class="vazio">Nenhuma publicação encontrada.</p>';
        return;
    }

    encontrados.forEach(post => {
        const artigo = document.createElement("article");

        artigo.className = "post";

        artigo.innerHTML = `
            <div class="post-cabecalho">

                <div class="post-usuario">
                    <img src="https://i.pravatar.cc/100?u=${encodeURIComponent(post.nome)}" alt="Perfil">

                    <div>
                        <strong>${escapar(post.nome)}</strong>
                        <small>${escapar(post.data)}</small>
                    </div>
                </div>

                <button class="btn-excluir"
                    onclick="excluir(${post.id})">
                    Excluir
                </button>

            </div>

            <p class="post-texto">${escapar(post.texto).replace(/\n/g, "<br>")}</p>

            ${post.imagem ? `
                <img class="post-imagem"
                     src="${escapar(post.imagem)}"
                     alt="Imagem da publicação"
                     onerror="this.style.display='none'">
            ` : ""}

            <div class="acoes">

                <button class="${post.gostei ? "curtiu" : ""}"
                    onclick="curtir(${post.id})">
                    ${post.gostei ? "❤️ Curtido" : "🤍 Curtir"}
                    (${post.curtidas})
                </button>

                <button onclick="document.getElementById('comentario-${post.id}').focus()">
                    💬 Comentar (${post.comentarios.length})
                </button>

                <button onclick="compartilhar('${escapar(post.texto).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, " ")}')">
                    📤 Compartilhar
                </button>

            </div>

            <div class="comentarios">

                <input
                    type="text"
                    id="comentario-${post.id}"
                    placeholder="Escreva um comentário..."
                >

                <button onclick="comentar(${post.id})">
                    Enviar
                </button>

                <div class="lista-comentarios">
                    ${post.comentarios.map(c =>
                        `<p>💬 ${escapar(c)}</p>`
                    ).join("")}
                </div>

            </div>
        `;

        area.appendChild(artigo);
    });
}

document.getElementById("pesquisa").addEventListener("input", function() {
    mostrarPosts(this.value);
});

mostrarPosts();
