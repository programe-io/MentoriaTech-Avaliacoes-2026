
const fotos = [
    "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=900",
    "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=900",
    "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=900",
    "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=900"
];

const iniciais = [
    {
        id: 1, foto: fotos[0],
        legenda: "Um amor que cabe no coração inteiro! 🐱❤️",
        curtidas: 128, curtido: false, salvo: false,
        comentarios: ["maria: Que fofura! 😍"],
        data: Date.now() - 3000
    },
    {
        id: 2, foto: fotos[1],
        legenda: "Olhares que deixam qualquer dia mais feliz! 💗",
        curtidas: 256, curtido: false, salvo: false,
        comentarios: ["luiza: Apaixonada!"],
        data: Date.now() - 2000
    },
    {
        id: 3, foto: fotos[2],
        legenda: "A felicidade tem quatro patinhas! 🐾",
        curtidas: 89, curtido: false, salvo: false,
        comentarios: [],
        data: Date.now() - 1000
    }
];

function ler(chave, padrao) {
    try {
        const valor = localStorage.getItem(chave);
        return valor === null ? padrao : JSON.parse(valor);
    } catch {
        return padrao;
    }
}

let posts = ler("ari_v3_posts", iniciais);
let nome = ler("ari_v3_nome", "ariane");
let bio = ler("ari_v3_bio", "❤️ Apaixonada por gatos e momentos especiais!");
let seguindo = ler("ari_v3_seguindo", []);
let notificacoes = ler("ari_v3_notificacoes", [
    "❤️ Bem-vinda ao AriGram!",
    "🐱 Seu cantinho está pronto!",
    "💕 Compartilhe seus momentos especiais!"
]);

let stories = ler("ari_v3_stories", [
    {nome: "mimi", emoji: "🐱"},
    {nome: "luna", emoji: "🐈"},
    {nome: "mel", emoji: "😺"},
    {nome: "nina", emoji: "🐈‍⬛"}
]);

let proximoId = Math.max(0, ...posts.map(p => Number(p.id) || 0)) + 1;
let postComentarioAtual = null;

function gravar(chave, valor) {
    try {
        localStorage.setItem(chave, JSON.stringify(valor));
        return true;
    } catch {
        alert("Não foi possível salvar. O armazenamento do navegador pode estar cheio.");
        return false;
    }
}

function salvarTudo() {
    gravar("ari_v3_posts", posts);
    gravar("ari_v3_nome", nome);
    gravar("ari_v3_bio", bio);
    gravar("ari_v3_seguindo", seguindo);
    gravar("ari_v3_notificacoes", notificacoes);
    gravar("ari_v3_stories", stories);
}

function el(tag, classe, texto) {
    const elemento = document.createElement(tag);
    if (classe) elemento.className = classe;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
}

function adicionarNotificacao(texto) {
    notificacoes.unshift(texto);
    notificacoes = notificacoes.slice(0, 30);
    gravar("ari_v3_notificacoes", notificacoes);
    renderizarNotificacoes();
}

// LOGIN DEMONSTRATIVO

function entrar() {
    const campo = document.getElementById("loginName");
    const valor = campo.value.trim();

    if (!valor) {
        alert("Digite seu nome de usuário!");
        return;
    }

    nome = valor.replace(/^@/, "");
    gravar("ari_v3_nome", nome);

    document.getElementById("loginScreen").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");

    atualizarPerfil();
    renderizarTudo();
}

function sair() {
    if (!confirm("Deseja sair do AriGram?")) return;

    document.getElementById("app").classList.add("hidden");
    document.getElementById("loginScreen").classList.remove("hidden");
}

// NAVEGAÇÃO

function navegar(pagina) {
    document.querySelectorAll(".page").forEach(p => {
        p.classList.add("hidden");
    });

    const destino = document.getElementById("page-" + pagina);
    if (!destino) return;

    destino.classList.remove("hidden");

    document.querySelectorAll(".nav[data-page]").forEach(botao => {
        botao.classList.toggle(
            "active",
            botao.dataset.page === pagina
        );
    });

    if (pagina === "salvos") renderizarSalvos();
    if (pagina === "explorar") renderizarExplorar();
    if (pagina === "perfil") renderizarPerfilGrid();
    if (pagina === "notificacoes") renderizarNotificacoes();
}

// PERFIL

function atualizarPerfil() {
    document.getElementById("sideName").textContent = nome;
    document.getElementById("profileName").textContent = nome;
    document.getElementById("rightName").textContent = nome;
    document.getElementById("profileBio").textContent = bio;

    document.getElementById("profileFollowers").textContent = 248;
    document.getElementById("profileFollowing").textContent = 120 + seguindo.length;
    document.getElementById("profilePosts").textContent = posts.length;
}

function editarPerfil() {
    document.getElementById("editName").value = nome;
    document.getElementById("editBio").value = bio;
    abrirModal("editModal");
}

function salvarPerfil() {
    const novoNome = document.getElementById("editName").value.trim();
    const novaBio = document.getElementById("editBio").value.trim();

    if (!novoNome) {
        alert("Digite um nome de usuário!");
        return;
    }

    nome = novoNome.replace(/^@/, "");
    bio = novaBio;

    salvarTudo();
    atualizarPerfil();
    fecharModal("editModal");
    alert("Perfil atualizado com sucesso! ❤️");
}

// PUBLICAÇÕES

function renderizar() {
    const area = document.getElementById("postList");
    area.replaceChildren();

    const termo = document.getElementById("search").value
        .toLowerCase().trim();

    let lista = [...posts];

    if (termo) {
        lista = lista.filter(p =>
            p.legenda.toLowerCase().includes(termo) ||
            p.comentarios.some(c => c.toLowerCase().includes(termo))
        );
    }

    if (document.getElementById("sortPosts").value === "curtidas") {
        lista.sort((a, b) => b.curtidas - a.curtidas);
    } else {
        lista.sort((a, b) => b.data - a.data);
    }

    if (!lista.length) {
        area.appendChild(el("div", "empty", "🐱 Nenhuma publicação encontrada."));
        return;
    }

    lista.forEach(post => area.appendChild(criarCard(post)));
    atualizarPerfil();
}

function criarCard(post) {
    const card = el("article", "post");

    const header = el("div", "post-header");
    header.append(
        el("div", "avatar", "A")
    );

    const usuario = el("div", "post-user");
    usuario.append(
        el("strong", "", nome),
        el("small", "", "Compartilhando amor pelos gatos ❤️")
    );

    const menu = el("div", "post-menu");
    const excluir = el("button", "", "•••");

    excluir.title = "Opções da publicação";
    excluir.onclick = () => {
        if (confirm("Deseja excluir esta publicação?")) {
            excluirPost(post.id);
        }
    };

    menu.appendChild(excluir);
    header.append(usuario, menu);

    const imagem = el("img", "post-image");
    imagem.src = post.foto;
    imagem.alt = "Foto de gatinho";
    imagem.loading = "lazy";

    imagem.onerror = () => {
        imagem.alt = "Imagem não disponível";
    };

    const actions = el("div", "post-actions");

    const like = el("button", post.curtido ? "liked" : "",
        post.curtido ? "♥" : "♡");

    like.title = "Curtir";
    like.onclick = () => curtir(post.id);

    const comment = el("button", "", "◯");
    comment.title = "Comentários";
    comment.onclick = () => abrirComentarios(post.id);

    const share = el("button", "", "➤");
    share.title = "Compartilhar";
    share.onclick = () => compartilhar(post);

    const save = el("button",
        post.salvo ? "save saved" : "save",
        post.salvo ? "▣" : "♧");

    save.title = "Salvar publicação";
    save.onclick = () => salvarPost(post.id);

    actions.append(like, comment, share, save);

    const info = el("div", "post-info");

    info.appendChild(
        el("p", "", "❤️ " + post.curtidas + " curtidas")
    );

    const legenda = el("p");
    legenda.append(
        el("strong", "", nome + " "),
        document.createTextNode(post.legenda)
    );

    info.appendChild(legenda);

    const comentarios = el("p", "post-comments",
        post.comentarios.length
            ? "Ver comentários (" + post.comentarios.length + ")"
            : "Seja a primeira pessoa a comentar!");

    comentarios.onclick = () => abrirComentarios(post.id);
    info.appendChild(comentarios);

    const form = el("form", "comment-form");
    const input = el("input");
    input.placeholder = "Adicione um comentário...";
    input.maxLength = 300;

    const enviar = el("button", "", "Publicar");
    enviar.type = "submit";

    form.append(input, enviar);

    form.onsubmit = event => {
        event.preventDefault();
        comentar(post.id, input.value);
    };

    card.append(header, imagem, actions, info, form);
    return card;
}

function excluirPost(id) {
    posts = posts.filter(p => p.id !== id);
    salvarTudo();
    renderizarTudo();
    adicionarNotificacao("🗑️ Uma publicação foi removida.");
}

function curtir(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    post.curtido = !post.curtido;
    post.curtidas += post.curtido ? 1 : -1;

    salvarTudo();
    renderizar();
}

// COMENTÁRIOS

function comentar(id, texto) {
    const post = posts.find(p => p.id === id);
    texto = texto.trim();

    if (!post || !texto) {
        alert("Escreva um comentário!");
        return;
    }

    post.comentarios.push(nome + ": " + texto);

    salvarTudo();
    renderizar();
    renderizarPerfilGrid();

    adicionarNotificacao("💬 Você comentou em uma publicação.");
}

function abrirComentarios(id) {
    postComentarioAtual = id;

    const post = posts.find(p => p.id === id);
    if (!post) return;

    const area = document.getElementById("modalComments");
    area.replaceChildren();

    if (!post.comentarios.length) {
        area.appendChild(el("p", "", "Ainda não há comentários. Seja a primeira!"));
    }

    post.comentarios.forEach(texto => {
        area.appendChild(el("p", "notification-item", texto));
    });

    abrirModal("commentModal");
}

document.getElementById("modalCommentForm").onsubmit = event => {
    event.preventDefault();

    const input = document.getElementById("modalCommentInput");
    comentar(postComentarioAtual, input.value);

    input.value = "";
    abrirComentarios(postComentarioAtual);
};

// PUBLICAÇÕES SALVAS

function salvarPost(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    post.salvo = !post.salvo;
    salvarTudo();
    renderizarTudo();

    alert(post.salvo ? "Publicação salva! ❤️" : "Publicação removida dos salvos.");
}

function renderizarSalvos() {
    const area = document.getElementById("savedList");
    area.replaceChildren();

    const salvos = posts.filter(p => p.salvo);

    if (!salvos.length) {
        area.appendChild(el("div", "simple-card", "♡ Você ainda não salvou nenhuma publicação."));
        return;
    }

    salvos.forEach(p => area.appendChild(criarCard(p)));
}

// EXPLORAR

function renderizarExplorar() {
    const area = document.getElementById("exploreList");
    area.replaceChildren();

    if (!posts.length) {
        area.appendChild(el("p", "empty", "Nenhuma publicação disponível."));
        return;
    }

    posts.forEach(post => {
        const img = el("img");
        img.src = post.foto;
        img.alt = post.legenda;
        img.onclick = () => {
            navegar("inicio");
            document.getElementById("search").value = post.legenda;
            renderizar();
        };
        area.appendChild(img);
    });
}

// PERFIL

function renderizarPerfilGrid() {
    const area = document.getElementById("profileGrid");
    area.replaceChildren();

    const minhas = [...posts].sort((a, b) => b.data - a.data);

    if (!minhas.length) {
        area.appendChild(el("p", "empty", "Suas publicações aparecerão aqui."));
        return;
    }

    minhas.forEach(post => {
        const img = el("img");
        img.src = post.foto;
        img.alt = post.legenda;
        img.onclick = () => {
            navegar("inicio");
            document.getElementById("search").value = post.legenda;
            renderizar();
        };
        area.appendChild(img);
    });
}

// CRIAR PUBLICAÇÃO

let fotoNova = "";

function abrirModal(id) {
    document.getElementById(id).classList.add("show");
}

function fecharModal(id) {
    document.getElementById(id).classList.remove("show");
}

document.getElementById("imageFile").addEventListener("change", event => {
    const arquivo = event.target.files[0];
    if (!arquivo) return;

    if (!arquivo.type.startsWith("image/")) {
        alert("Selecione uma imagem válida.");
        return;
    }

    if (arquivo.size > 1024 * 1024) {
        alert("Escolha uma imagem de até 1 MB para facilitar o armazenamento.");
        event.target.value = "";
        return;
    }

    const leitor = new FileReader();

    leitor.onload = () => {
        fotoNova = leitor.result;

        const preview = document.getElementById("imagePreview");
        preview.src = fotoNova;
        preview.style.display = "block";

        document.getElementById("uploadLabel").style.display = "none";
    };

    leitor.readAsDataURL(arquivo);
});

function publicar() {
    const legenda = document.getElementById("caption").value.trim();

    if (!fotoNova) {
        alert("Escolha uma foto!");
        return;
    }

    if (!legenda) {
        alert("Escreva uma legenda!");
        return;
    }

    const novaPostagem = {
        id: proximoId++,
        foto: fotoNova,
        legenda,
        curtidas: 0,
        curtido: false,
        salvo: false,
        comentarios: [],
        data: Date.now()
    };

    posts.unshift(novaPostagem);

    if (!gravar("ari_v3_posts", posts)) {
        posts.shift();
        proximoId--;
        return;
    }

    document.getElementById("caption").value = "";
    document.getElementById("imageFile").value = "";
    document.getElementById("imagePreview").style.display = "none";
    document.getElementById("uploadLabel").style.display = "block";

    fotoNova = "";

    fecharModal("postModal");
    navegar("inicio");
    renderizarTudo();

    adicionarNotificacao("📸 Sua nova publicação foi compartilhada!");
}

// STORIES

function renderizarStories() {
    const area = document.getElementById("stories");
    area.replaceChildren();

    const adicionar = el("button", "story");
    const circulo = el("div", "story-ring story-add", "+");
    adicionar.append(circulo, el("small", "", "Seu story"));
    adicionar.onclick = criarStory;
    area.appendChild(adicionar);

    stories.forEach(story => {
        const botao = el("button", "story");
        const ring = el("div", "story-ring", story.emoji);
        botao.append(ring, el("small", "", story.nome));
        botao.onclick = () => verStory(story);
        area.appendChild(botao);
    });
}

function criarStory() {
    const emoji = prompt("Escolha um emoji para seu story:", "🐱");
    if (!emoji || !emoji.trim()) return;

    const story = {
        nome: nome,
        emoji: emoji.trim().slice(0, 8)
    };

    stories.unshift(story);
    stories = stories.slice(0, 12);

    salvarTudo();
    renderizarStories();
    verStory(story);
}

function verStory(story) {
    document.getElementById("storyDisplay").textContent = story.emoji;
    document.getElementById("storyTitle").textContent = story.nome;
    document.getElementById("storyCaption").textContent = "Um momento especial! ❤️";

    abrirModal("storyModal");
}

// COMPARTILHAR

async function compartilhar(post) {
    const dados = {
        title: "AriGram",
        text: post.legenda
    };

    try {
        if (navigator.share) {
            await navigator.share(dados);
        } else if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(post.legenda);
            alert("Legenda copiada para compartilhar! ❤️");
        } else {
            alert(post.legenda);
        }
    } catch (erro) {
        if (erro.name !== "AbortError") {
            alert("Não foi possível compartilhar.");
        }
    }
}

// NOTIFICAÇÕES

function renderizarNotificacoes() {
    const area = document.getElementById("notificationList");
    area.replaceChildren();

    if (!notificacoes.length) {
        area.appendChild(el("p", "", "Nenhuma notificação."));
        return;
    }

    notificacoes.forEach(texto => {
        area.appendChild(el("div", "notification-item", texto));
    });
}

// SEGUIR

function seguir(botao) {
    const usuario = botao.parentElement.querySelector("strong").textContent;

    if (seguindo.includes(usuario)) {
        seguindo = seguindo.filter(u => u !== usuario);
        botao.textContent = "Seguir";
    } else {
        seguindo.push(usuario);
        botao.textContent = "Seguindo";
        adicionarNotificacao("💗 Você começou a seguir " + usuario + ".");
    }

    salvarTudo();
    atualizarPerfil();
}

// PESQUISA

document.getElementById("search").addEventListener("input", () => {
    navegar("inicio");
    renderizar();
});

// RENDERIZAÇÃO GERAL

function renderizarTudo() {
    renderizar();
    renderizarStories();
    renderizarSalvos();
    renderizarExplorar();
    renderizarPerfilGrid();
    renderizarNotificacoes();
    atualizarPerfil();
}

// FECHAR MODAIS

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.classList.remove("show");
        }
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.querySelectorAll(".modal.show").forEach(modal => {
            modal.classList.remove("show");
        });
    }
});

// INICIALIZAÇÃO

document.getElementById("loginName").value = nome;
atualizarPerfil();
renderizarTudo();
