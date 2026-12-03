
let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || [];

function salvar() {
    localStorage.setItem("publicacoes", JSON.stringify(publicacoes));
}

function publicar() {
    const nome = document.getElementById("nome").value.trim();
    const texto = document.getElementById("texto").value.trim();
    const imagem = document.getElementById("imagem").value.trim();

    if (!nome || !texto) {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    if (imagem) {
        try {
            const url = new URL(imagem);
            if (!["http:", "https:"].includes(url.protocol)) {
                alert("Digite um link de imagem válido.");
                return;
            }
        } catch {
            alert("Digite um link de imagem válido.");
            return;
        }
    }

    const novaPublicacao = {
        id: Date.now(),
        nome: nome,
        texto: texto,
        imagem: imagem,
        curtidas: 0,
        comentarios: []
    };

    publicacoes.unshift(novaPublicacao);
    salvar();
    mostrarPublicacoes();

    document.getElementById("nome").value = "";
    document.getElementById("texto").value = "";
    document.getElementById("imagem").value = "";
}

function curtir(id) {
    const post = publicacoes.find(p => p.id === id);

    if (post) {
        post.curtidas++;
        salvar();
        mostrarPublicacoes();
    }
}

function comentar(id) {
    const campo = document.getElementById("comentario-" + id);
    const comentario = campo.value.trim();

    if (!comentario) {
        alert("Digite um comentário!");
        return;
    }

    const post = publicacoes.find(p => p.id === id);

    if (post) {
        post.comentarios.push(comentario);
        salvar();
        mostrarPublicacoes();
    }
}

function compartilhar(texto) {
    if (navigator.share) {
        navigator.share({
            title: "Meu Blog",
            text: texto
        }).catch(() => {});
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(texto)
            .then(() => alert("Texto copiado para compartilhar!"))
            .catch(() => alert("Não foi possível copiar."));
    } else {
        alert(texto);
    }
}

function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

function mostrarPublicacoes() {
    const feed = document.getElementById("publicacoes");

    feed.innerHTML = "";

    if (publicacoes.length === 0) {
        feed.innerHTML = "<p>Nenhuma publicação ainda. Seja o primeiro!</p>";
        return;
    }

    publicacoes.forEach(post => {
        const div = document.createElement("article");
        div.className = "post";

        div.innerHTML = `
            <h3>${escapar(post.nome)}</h3>
            <p>${escapar(post.texto).replace(/\n/g, "<br>")}</p>

            ${post.imagem ? `
                <img src="${escapar(post.imagem)}"
                     alt="Imagem da publicação"
                     onerror="this.style.display='none'">
            ` : ""}

            <div class="acoes">
                <button onclick="curtir(${post.id})">
                    ❤️ Curtir (${post.curtidas})
                </button>

                <button onclick="compartilhar('${escapar(post.texto).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, " ")}')">
                    Compartilhar
                </button>
            </div>

            <div class="comentario">
                <input
                    type="text"
                    id="comentario-${post.id}"
                    placeholder="Escreva um comentário..."
                >

                <button onclick="comentar(${post.id})">
                    Comentar
                </button>

                <div class="lista-comentarios">
                    ${post.comentarios.map(c =>
                        `<p>💬 ${escapar(c)}</p>`
                    ).join("")}
                </div>
            </div>
        `;

        feed.appendChild(div);
    });
}

mostrarPublicacoes();
