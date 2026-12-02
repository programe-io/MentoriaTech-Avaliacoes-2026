
// CURTIR PUBLICAÇÃO
function curtir(botao) {

    const post = botao.closest(".post");
    const contador = post.querySelector(".likes");

    let quantidade = Number(
        contador.textContent.match(/\d+/)?.[0] || 0
    );

    const curtido = botao.classList.toggle("liked");

    if (curtido) {
        quantidade++;
        botao.innerHTML = "♥";
    } else {
        quantidade--;
        botao.innerHTML = "♡";
    }

    contador.textContent = quantidade + " curtidas";
}


// FOCAR NO CAMPO DE COMENTÁRIO
function focarComentario(botao) {

    const post = botao.closest(".post");

    post.querySelector(".comentario-input").focus();
}


// ADICIONAR COMENTÁRIO
function comentar(botao) {

    const post = botao.closest(".post");

    const campo = post.querySelector(".comentario-input");

    const lista = post.querySelector(".comentarios");

    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite um comentário!");
        return;
    }

    const comentario = document.createElement("p");

    comentario.textContent = texto;

    lista.appendChild(comentario);

    campo.value = "";
}


// SALVAR PUBLICAÇÃO
function salvar(botao) {

    const salvo = botao.classList.toggle("liked");

    botao.innerHTML = salvo ? "🔖" : "♧";

    alert(salvo
        ? "Publicação salva!"
        : "Publicação removida dos salvos!"
    );
}


// CRIAR PUBLICAÇÃO
function publicar() {

    const nome = document.getElementById("nome").value.trim();

    const legenda = document.getElementById("legenda").value.trim();

    const foto = document.getElementById("foto").value.trim();

    if (nome === "" || legenda === "") {
        alert("Preencha seu nome e a legenda!");
        return;
    }

    if (foto && !/^https?:\/\/\S+$/i.test(foto)) {
        alert("Digite um endereço de imagem válido!");
        return;
    }

    const feed = document.getElementById("feed");

    const post = document.createElement("article");

    post.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const avatar = document.createElement("img");
    avatar.src = "https://i.pravatar.cc/100?img=1";
    avatar.alt = "Foto do perfil";

    const usuario = document.createElement("strong");
    usuario.textContent = nome;

    const opcoes = document.createElement("span");
    opcoes.textContent = "•••";

    cabecalho.append(avatar, usuario, opcoes);

    const texto = document.createElement("p");
    texto.textContent = legenda;
    texto.style.padding = "12px";

    post.append(cabecalho, texto);

    if (foto) {
        const imagem = document.createElement("img");
        imagem.className = "post-image";
        imagem.src = foto;
        imagem.alt = "Imagem da publicação";
        post.appendChild(imagem);
    }

    const acoes = document.createElement("div");
    acoes.className = "post-actions";

    const botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "♡";
    botaoCurtir.onclick = function() {
        curtir(this);
    };

    const botaoComentar = document.createElement("button");
    botaoComentar.textContent = "💬";
    botaoComentar.onclick = function() {
        focarComentario(this);
    };

    const botaoSalvar = document.createElement("button");
    botaoSalvar.className = "salvar";
    botaoSalvar.textContent = "♧";
    botaoSalvar.onclick = function() {
        salvar(this);
    };

    acoes.append(botaoCurtir, botaoComentar, botaoSalvar);

    const informacoes = document.createElement("div");
    informacoes.className = "post-info";

    const curtidas = document.createElement("strong");
    curtidas.className = "likes";
    curtidas.textContent = "0 curtidas";

    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    const campo = document.createElement("input");
    campo.className = "comentario-input";
    campo.placeholder = "Adicione um comentário...";

    const enviar = document.createElement("button");
    enviar.className = "enviar";
    enviar.textContent = "Publicar";
    enviar.onclick = function() {
        comentar(this);
    };

    informacoes.append(
        curtidas,
        comentarios,
        campo,
        enviar
    );

    post.append(acoes, informacoes);

    feed.prepend(post);

    document.getElementById("nome").value = "";
    document.getElementById("legenda").value = "";
    document.getElementById("foto").value = "";
}
