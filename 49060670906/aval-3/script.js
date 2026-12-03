
// FUNÇÃO PARA CURTIR
function curtir(botao) {

    const post = botao.closest(".post-card");
    const contador = post.querySelector(".curtidas");

    let curtidas = Number(botao.dataset.curtidas || 0);
    const jaCurtiu = botao.classList.contains("liked");

    if (jaCurtiu) {
        curtidas--;
        botao.classList.remove("liked");
        botao.textContent = "♡";
    } else {
        curtidas++;
        botao.classList.add("liked");
        botao.textContent = "♥";
    }

    botao.dataset.curtidas = curtidas;
    contador.textContent = curtidas + (curtidas === 1 ? " curtida" : " curtidas");
}

// FUNÇÃO PARA COMENTAR
function comentar(botao) {

    const post = botao.closest(".post-card");
    const lista = post.querySelector(".comments-list");

    // Verifica se já existe um campo de comentário
    if (lista.querySelector(".comment-form")) {
        lista.querySelector("input").focus();
        return;
    }

    const formulario = document.createElement("div");
    formulario.classList.add("comment-form");

    const entrada = document.createElement("input");
    entrada.type = "text";
    entrada.placeholder = "Adicione um comentário...";

    const enviar = document.createElement("button");
    enviar.textContent = "Enviar";

    function enviarComentario() {

        const texto = entrada.value.trim();

        if (texto === "") {
            alert("Digite um comentário!");
            return;
        }

        const comentario = document.createElement("div");
        comentario.classList.add("comment-item");

        const nome = document.createElement("strong");
        nome.textContent = "ananda.j ";

        const mensagem = document.createElement("span");
        mensagem.textContent = texto;

        comentario.appendChild(nome);
        comentario.appendChild(mensagem);

        lista.insertBefore(comentario, formulario);

        entrada.value = "";
        formulario.remove();
    }

    enviar.onclick = enviarComentario;

    entrada.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            enviarComentario();
        }
    });

    formulario.appendChild(entrada);
    formulario.appendChild(enviar);

    lista.appendChild(formulario);

    entrada.focus();
}

// FUNÇÃO PARA SALVAR PUBLICAÇÃO
function salvar(botao) {

    botao.classList.toggle("saved");

    if (botao.classList.contains("saved")) {
        botao.textContent = "▣";
        alert("Publicação salva!");
    } else {
        botao.textContent = "♧";
        alert("Publicação removida dos salvos.");
    }
}

// FUNÇÃO PARA COMPARTILHAR
function compartilhar(botao) {

    const post = botao.closest(".post-card");
    const texto = post.querySelector("p:not(.curtidas)");

    if (navigator.clipboard) {
        navigator.clipboard.writeText(texto.innerText)
            .then(function() {
                alert("Texto da publicação copiado!");
            })
            .catch(function() {
                alert("Não foi possível copiar o texto.");
            });
    } else {
        alert("Compartilhamento não disponível neste navegador.");
    }
}

// FUNÇÃO PARA SEGUIR PERFIL
function seguir(botao) {

    if (botao.textContent === "Seguir") {
        botao.textContent = "Seguindo";
        botao.style.color = "#a18c83";
    } else {
        botao.textContent = "Seguir";
        botao.style.color = "#722f42";
    }
}

// FUNÇÃO PARA CRIAR PUBLICAÇÃO
function criarPost() {

    const campoTexto = document.getElementById("textoPost");
    const campoImagem = document.getElementById("imagemPost");

    const texto = campoTexto.value.trim();
    const imagem = campoImagem.value.trim();

    if (texto === "") {
        alert("Escreva alguma coisa antes de publicar!");
        return;
    }

    const post = document.createElement("article");
    post.classList.add("post-card");

    // CABEÇALHO
    const cabecalho = document.createElement("div");
    cabecalho.className = "flex items-center gap-3 mb-4";

    const avatar = document.createElement("div");
    avatar.className = "w-11 h-11 rounded-full bg-[#ead2d4] flex items-center justify-center text-[#722f42] font-bold";
    avatar.textContent = "N";

    const usuario = document.createElement("div");
    usuario.className = "flex-1";

    const nome = document.createElement("h3");
    nome.className = "font-bold text-sm";
    nome.textContent = "ananda.j";

    const horario = document.createElement("span");
    horario.className = "text-xs text-[#a18c83]";
    horario.textContent = "Agora";

    usuario.appendChild(nome);
    usuario.appendChild(horario);

    cabecalho.appendChild(avatar);
    cabecalho.appendChild(usuario);

    post.appendChild(cabecalho);

    // TEXTO
    const mensagem = document.createElement("p");
    mensagem.className = "text-sm mt-3 mb-3 whitespace-pre-wrap";
    mensagem.textContent = texto;

    post.appendChild(mensagem);

    // IMAGEM OPCIONAL
    if (imagem !== "") {

        const foto = document.createElement("img");
        foto.className = "post-photo";
        foto.src = imagem;
        foto.alt = "Imagem da publicação";

        foto.onerror = function() {
            foto.remove();
            alert("Não foi possível carregar a imagem.");
        };

        post.appendChild(foto);
    }

    // BOTÕES
    const acoes = document.createElement("div");
    acoes.className = "flex gap-5 text-xl mt-4";

    const botaoCurtir = document.createElement("button");
    botaoCurtir.className = "like-button";
    botaoCurtir.textContent = "♡";
    botaoCurtir.dataset.curtidas = "0";
    botaoCurtir.onclick = function() {
        curtir(botaoCurtir);
    };

    const botaoComentar = document.createElement("button");
    botaoComentar.textContent = "♧";
    botaoComentar.onclick = function() {
        comentar(botaoComentar);
    };

    const botaoCompartilhar = document.createElement("button");
    botaoCompartilhar.textContent = "↗";
    botaoCompartilhar.onclick = function() {
        compartilhar(botaoCompartilhar);
    };

    const botaoSalvar = document.createElement("button");
    botaoSalvar.className = "ml-auto save-button";
    botaoSalvar.textContent = "♧";
    botaoSalvar.onclick = function() {
        salvar(botaoSalvar);
    };

    acoes.appendChild(botaoCurtir);
    acoes.appendChild(botaoComentar);
    acoes.appendChild(botaoCompartilhar);
    acoes.appendChild(botaoSalvar);

    post.appendChild(acoes);

    // CURTIDAS
    const curtidas = document.createElement("p");
    curtidas.className = "text-sm font-bold mt-3 curtidas";
    curtidas.textContent = "0 curtidas";

    post.appendChild(curtidas);

    // LEGENDA
    const legenda = document.createElement("p");
    legenda.className = "text-sm mt-2";

    const autor = document.createElement("strong");
    autor.textContent = "ananda.j ";

    legenda.appendChild(autor);
    legenda.appendChild(document.createTextNode(texto));

    post.appendChild(legenda);

    // COMENTÁRIOS
    const comentarios = document.createElement("div");
    comentarios.className = "comments-list";

    post.appendChild(comentarios);

    const data = document.createElement("p");
    data.className = "text-xs text-[#a18c83] mt-3";
    data.textContent = "AGORA";

    post.appendChild(data);

    // COLOCA A PUBLICAÇÃO NO INÍCIO DO FEED
    document.getElementById("listaPosts").prepend(post);

    // LIMPA OS CAMPOS
    campoTexto.value = "";
    campoImagem.value = "";

    alert("Publicação criada com sucesso!");
}
