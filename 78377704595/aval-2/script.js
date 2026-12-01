
const textoPost = document.getElementById("textoPost");
const publicar = document.getElementById("publicar");
const listaPosts = document.getElementById("listaPosts");

function configurarPost(post) {
    const botaoCurtir = post.querySelector(".curtir");

    if (botaoCurtir) {
        let curtidas = 0;

        botaoCurtir.addEventListener("click", function() {
            curtidas++;
            botaoCurtir.textContent = `❤️ Curtir (${curtidas})`;
        });
    }

    const botaoComentario = post.querySelector(".comentario");
    const areaComentarios = post.querySelector(".area-comentarios");

    if (botaoComentario) {
        botaoComentario.addEventListener("click", function() {
            if (areaComentarios.querySelector("input")) return;

            const campo = document.createElement("input");
            campo.placeholder = "Escreva um comentário...";

            const enviar = document.createElement("button");
            enviar.textContent = "Enviar";

            enviar.addEventListener("click", function() {
                const texto = campo.value.trim();

                if (texto === "") {
                    alert("Digite um comentário!");
                    return;
                }

                const comentario = document.createElement("p");
                comentario.classList.add("comentario-item");
                comentario.textContent = "💬 " + texto;

                areaComentarios.appendChild(comentario);
                campo.remove();
                enviar.remove();
            });

            areaComentarios.appendChild(campo);
            areaComentarios.appendChild(enviar);
        });
    }
}

document.querySelectorAll(".post").forEach(configurarPost);

publicar.addEventListener("click", function() {
    const texto = textoPost.value.trim();

    if (texto === "") {
        alert("Escreva algo antes de publicar!");
        return;
    }

    const post = document.createElement("article");
    post.classList.add("post");

    const topo = document.createElement("div");
    topo.classList.add("post-topo");

    const avatar = document.createElement("div");
    avatar.classList.add("avatar", "pequeno");
    avatar.textContent = "👤";

    const usuario = document.createElement("div");

    const nome = document.createElement("strong");
    nome.textContent = "Meu Perfil";

    const data = document.createElement("p");
    data.classList.add("data");
    data.textContent = new Date().toLocaleString("pt-BR");

    usuario.appendChild(nome);
    usuario.appendChild(data);

    topo.appendChild(avatar);
    topo.appendChild(usuario);

    const mensagem = document.createElement("p");
    mensagem.classList.add("mensagem");
    mensagem.textContent = texto;

    const acoes = document.createElement("div");
    acoes.classList.add("acoes-post");

    const curtir = document.createElement("button");
    curtir.classList.add("curtir");
    curtir.textContent = "❤️ Curtir (0)";

    const comentar = document.createElement("button");
    comentar.classList.add("comentario");
    comentar.textContent = "💬 Comentar";

    const area = document.createElement("div");
    area.classList.add("area-comentarios");

    const excluir = document.createElement("button");
    excluir.classList.add("excluir");
    excluir.textContent = "🗑 Excluir";

    excluir.addEventListener("click", function() {
        post.remove();
    });

    acoes.appendChild(curtir);
    acoes.appendChild(comentar);
    acoes.appendChild(excluir);

    post.appendChild(topo);
    post.appendChild(mensagem);
    post.appendChild(acoes);
    post.appendChild(area);

    listaPosts.prepend(post);
    configurarPost(post);

    textoPost.value = "";
});
