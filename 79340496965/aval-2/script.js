
// SISTEMA DE CURTIDAS
function curtir(botao) {
    const contador = botao.querySelector("span");
    let numero = Number(contador.textContent);

    numero++;

    contador.textContent = numero;
    botao.innerHTML = "💗 Curtido <span>" + numero + "</span>";
}

// SISTEMA DE COMENTÁRIOS
function comentar(botao) {
    const comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {
        const area = botao.closest(".postagem")
            .querySelector(".comentarios");

        const novo = document.createElement("div");
        novo.className = "comentario";
        novo.textContent = "💗 " + comentario;

        area.appendChild(novo);
    }
}

// CRIAR PUBLICAÇÃO
function publicar() {
    const nome = document.getElementById("nome").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const imagem = document.getElementById("imagem").value.trim();

    if (!nome || !mensagem) {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    const postagem = document.createElement("div");
    postagem.className = "postagem";

    const usuario = document.createElement("div");
    usuario.className = "usuario";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "🦋";

    const dados = document.createElement("div");
    const titulo = document.createElement("h3");
    titulo.textContent = nome;

    const identificacao = document.createElement("span");
    identificacao.textContent = "@borboleta_fã";

    dados.append(titulo, identificacao);
    usuario.append(avatar, dados);

    const texto = document.createElement("p");
    texto.textContent = mensagem;

    postagem.append(usuario, texto);

    if (imagem) {
        try {
            const url = new URL(imagem);

            if (url.protocol === "https:" || url.protocol === "http:") {
                const foto = document.createElement("img");
                foto.src = url.href;
                foto.alt = "Imagem da publicação";
                postagem.appendChild(foto);
            }
        } catch {
            alert("O link da imagem não é válido.");
            return;
        }
    }

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "♡ Curtir ";

    const contador = document.createElement("span");
    contador.textContent = "0";
    botaoCurtir.appendChild(contador);
    botaoCurtir.onclick = function() {
        curtir(this);
    };

    const botaoComentar = document.createElement("button");
    botaoComentar.textContent = "💬 Comentar";
    botaoComentar.onclick = function() {
        comentar(this);
    };

    acoes.append(botaoCurtir, botaoComentar);

    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    postagem.append(acoes, comentarios);

    document.getElementById("lista-postagens")
        .prepend(postagem);

    document.getElementById("nome").value = "";
    document.getElementById("mensagem").value = "";
    document.getElementById("imagem").value = "";

    alert("Sua publicação foi criada! 💗");
}
