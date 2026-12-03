
let publicacoes = JSON.parse(
    localStorage.getItem("instagramPosts")
) || [];

function salvar() {
    localStorage.setItem(
        "instagramPosts",
        JSON.stringify(publicacoes)
    );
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

// CRIAR PUBLICAÇÃO
function publicar() {
    const nome = document.getElementById("nome").value.trim();
    const legenda = document.getElementById("legenda").value.trim();
    const imagem = document.getElementById("imagem").value.trim();

    if (!nome || !legenda) {
        alert("Preencha seu nome e a legenda!");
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
        legenda,
        imagem,
        curtidas: 0,
        gostei: false,
        comentarios: [],
        data: new Date().toLocaleString("pt-BR")
    };

    publicacoes.unshift(novoPost);

    salvar();
    mostrarPublicacoes();

    document.getElementById("nome").value = "";
    document.getElementById("legenda").value = "";
    document.getElementById("imagem").value = "";
}

// CURTIR PUBLICAÇÃO
function curtir(id) {
    const post = publicacoes.find(p => p.id === id);

    if (!post) return;

    post.gostei = !post.gostei;
    post.curtidas += post.gostei ? 1 : -1;

    salvar();
    mostrarPublicacoes();
}

// COMENTAR
function comentar(id) {
    const campo = document.getElementById("comentario-" + id);
    const texto = campo.value.trim();

    if (!texto) {
        alert("Digite um comentário!");
        return;
    }

    const post = publicacoes.find(p => p.id === id);

    if (!post) return;

    post.comentarios.push(texto);

    salvar();
    mostrarPublicacoes();
}

// EXCLUIR
function excluir(id) {
    if (!confirm("Deseja excluir esta publicação?")) return;

    publicacoes = publicacoes.filter(p => p.id !== id);

    salvar();
    mostrarPublicacoes();
}

// COMPARTILHAR
function compartilhar(texto) {
    if (navigator.share) {
        navigator.share({
            title: "Instagram Clone",
            text: texto
        }).catch(() => {});
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(texto)
            .then(() => alert("Texto copiado!"))
            .catch(() => alert("Não foi possível copiar."));
    } else {
        alert(texto);
    }
}

// CURTIDAS DAS POSTAGENS DEMONSTRATIVAS
function curtirDemo(botao) {
    let numero = botao.dataset.curtidas || "0";
    numero = Number(numero);

    const curtido = botao.dataset.curtido === "true";

    botao.dataset.curtido = String(!curtido);
    numero += curtido ? -1 : 1;

    botao.dataset.curtidas = numero;
    botao.textContent = curtido ? "🤍" : "❤️";

    const contador = botao.closest(".post")
        .querySelector(".contador");

    contador.textContent = (1250 + numero) + " curtidas";
}

// FOCAR COMENTÁRIO
function focarComentario(botao) {
    botao.closest(".post")
        .querySelector(".campo-comentario").focus();
}

// SEGUIR
function seguir(botao) {
    if (botao.textContent === "Seguir") {
        botao.textContent = "Seguindo";
        botao.style.color = "#888";
    } else {
        botao.textContent = "Seguir";
        botao.style.color = "#0095f6";
    }
}

// MOSTRAR PUBLICAÇÕES
function mostrarPublicacoes() {
    const area = document.getElementById("novas-publicacoes");

    area.innerHTML = "";

    publicacoes.forEach(post => {
        const artigo = document.createElement("article");

        artigo.className = "post";

        artigo.innerHTML = `
            <div class="post-header">
                <div class="usuario">
                    <img src="https://i.pravatar.cc/100?u=${encodeURIComponent(post.nome)}" alt="Perfil">

                    <div>
                        <strong>${escapar(post.nome)}</strong>
                        <small>${escapar(post.data)}</small>
                    </div>
                </div>

                <button onclick="excluir(${post.id})">••• Excluir</button>
            </div>

            ${post.imagem ? `
                <img class="post-img"
                     src="${escapar(post.imagem)}"
                     alt="Publicação"
                     onerror="this.style.display='none'">
            ` : ""}

            <div class="post-acoes">
                <div>
                    <button onclick="curtir(${post.id})">
                        ${post.gostei ? "❤️" : "🤍"}
                    </button>

                    <button onclick="focarComentario(this)">
                        💬
                    </button>

                    <button onclick="compartilhar('${escapar(post.legenda).replace(/\\/g, "\\\\").replace(/'/g, "\\'")}')">
                        📤
                    </button>
                </div>

                <button onclick="alert('Publicação salva!')">🔖</button>
            </div>

            <div class="post-info">
                <strong>${post.curtidas} curtidas</strong>

                <p>
                    <strong>${escapar(post.nome)}</strong>
                    ${escapar(post.legenda).replace(/\n/g, "<br>")}
                </p>

                <div class="comentarios-demo">
                    ${post.comentarios.map(c =>
                        `<p><strong>Usuário:</strong> ${escapar(c)}</p>`
                    ).join("")}
                </div>

                <input
                    class="campo-comentario"
                    id="comentario-${post.id}"
                    placeholder="Adicione um comentário..."
                    onkeydown="if(event.key === 'Enter') comentar(${post.id})"
                >

                <button onclick="comentar(${post.id})">
                    Enviar
                </button>
            </div>
        `;

        area.appendChild(artigo);
    });
}

mostrarPublicacoes();
