
let posts = [];

function criarPost() {
    const campo = document.getElementById("textoPost");
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Escreva alguma coisa antes de publicar!");
        return;
    }

    posts.unshift({
        id: Date.now() + Math.random(),
        texto: texto,
        curtidas: 0,
        comentarios: []
    });

    campo.value = "";
    mostrarPosts();
}

function curtir(id) {
    const post = posts.find(p => p.id === id);

    if (post) {
        post.curtidas++;
        mostrarPosts();
    }
}

function comentar(id) {
    const campo = document.getElementById("comentario-" + id);
    const texto = campo.value.trim();

    if (texto === "") return;

    const post = posts.find(p => p.id === id);

    if (post) {
        post.comentarios.push(texto);
        mostrarPosts();
    }
}

function excluirPost(id) {
    posts = posts.filter(p => p.id !== id);
    mostrarPosts();
}

function mostrarPosts() {
    const feed = document.getElementById("publicacoes");

    feed.innerHTML = "";

    posts.forEach(post => {
        const elemento = document.createElement("article");
        elemento.className = "post";

        const topo = document.createElement("div");
        topo.className = "post-topo";

        const foto = document.createElement("img");
        foto.src = "https://i.pravatar.cc/100?img=12";
        foto.alt = "Foto do perfil";

        const nome = document.createElement("strong");
        nome.textContent = "Meu Perfil";

        topo.append(foto, nome);

        const conteudo = document.createElement("p");
        conteudo.className = "post-conteudo";
        conteudo.textContent = post.texto;

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const curtirBtn = document.createElement("button");
        curtirBtn.textContent = `❤️ Curtir (${post.curtidas})`;
        curtirBtn.onclick = () => curtir(post.id);

        const excluirBtn = document.createElement("button");
        excluirBtn.textContent = "🗑 Excluir";
        excluirBtn.className = "excluir";
        excluirBtn.onclick = () => excluirPost(post.id);

        acoes.append(curtirBtn, excluirBtn);

        const comentarios = document.createElement("div");
        comentarios.className = "comentarios";

        const input = document.createElement("input");
        input.id = "comentario-" + post.id;
        input.placeholder = "Escreva um comentário...";

        const comentarBtn = document.createElement("button");
        comentarBtn.textContent = "Enviar";
        comentarBtn.onclick = () => comentar(post.id);

        comentarios.append(input, comentarBtn);

        post.comentarios.forEach(texto => {
            const item = document.createElement("p");
            item.className = "comentario";
            item.textContent = "💬 " + texto;
            comentarios.appendChild(item);
        });

        elemento.append(topo, conteudo, acoes, comentarios);
        feed.appendChild(elemento);
    });
}
