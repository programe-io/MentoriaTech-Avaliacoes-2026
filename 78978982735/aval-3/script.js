
let publicacoes = [
    {
        usuario: "mariana.fotos",
        imagem: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800",
        legenda: "Um dia maravilhoso! 🌿",
        curtidas: 120,
        comentarios: [],
        curtido: false
    },
    {
        usuario: "pedro_viagens",
        imagem: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
        legenda: "Conhecendo lugares novos! ✨",
        curtidas: 85,
        comentarios: [],
        curtido: false
    }
];

function renderizar() {
    const feed = document.getElementById("feed");
    feed.innerHTML = "<h2>Feed</h2>";

    publicacoes.forEach((post, index) => {
        const elemento = document.createElement("article");
        elemento.className = "post";

        elemento.innerHTML = `
            <div class="post-header">
                ${post.usuario}
            </div>

            <img class="publicacao" src="${post.imagem}">

            <div class="post-acoes">
                <button onclick="curtir(${index})">
                    ${post.curtido ? "❤️" : "♡"}
                </button>

                <button onclick="compartilhar(${index})">➤</button>
            </div>

            <div class="post-info">
                <strong>${post.curtidas} curtidas</strong>
                <p><strong>${post.usuario}</strong> ${post.legenda}</p>
            </div>

            <div class="comentarios">
                <div id="lista-${index}">
                    ${post.comentarios.map(c => `<p><strong>${c.usuario}</strong> ${c.texto}</p>`).join("")}
                </div>

                <input type="text" id="comentario-${index}" placeholder="Adicione um comentário...">

                <button onclick="comentar(${index})">
                    Publicar
                </button>
            </div>
        `;

        feed.appendChild(elemento);
    });
}

function curtir(index) {
    let post = publicacoes[index];

    post.curtido = !post.curtido;

    if (post.curtido) {
        post.curtidas++;
    } else {
        post.curtidas--;
    }

    renderizar();
}

function comentar(index) {
    const campo = document.getElementById("comentario-" + index);
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite um comentário!");
        return;
    }

    publicacoes[index].comentarios.push({
        usuario: "voce_no_insta",
        texto: texto
    });

    renderizar();
}

function publicar() {
    const imagem = document.getElementById("imagem").value.trim();
    const legenda = document.getElementById("legenda").value.trim();

    if (imagem === "") {
        alert("Digite o endereço da imagem!");
        return;
    }

    publicacoes.unshift({
        usuario: "voce_no_insta",
        imagem: imagem,
        legenda: legenda,
        curtidas: 0,
        comentarios: [],
        curtido: false
    });

    document.getElementById("imagem").value = "";
    document.getElementById("legenda").value = "";

    document.getElementById("formulario").style.display = "none";

    renderizar();
}

function abrirFormulario() {
    const formulario = document.getElementById("formulario");

    formulario.style.display =
        formulario.style.display === "block" ? "none" : "block";
}

function seguir(botao) {
    botao.innerText = botao.innerText === "Seguir"
        ? "Seguindo"
        : "Seguir";
}

function compartilhar(index) {
    const post = publicacoes[index];

    if (navigator.share) {
        navigator.share({
            title: "Publicação do Instagram",
            text: post.legenda,
            url: post.imagem
        }).catch(() => {});
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(post.imagem)
            .then(() => alert("Link copiado!"));
    } else {
        alert("Compartilhamento não disponível.");
    }
}

function mostrarInicio() {
    renderizar();
}

function mostrarExplorar() {
    alert("Você está na área Explorar!");
}

function mostrarMensagens() {
    alert("Área de mensagens!");
}

function mostrarNotificacoes() {
    alert("Você não tem novas notificações!");
}

function mostrarPerfil() {
    alert("Perfil de voce_no_insta");
}

renderizar();
