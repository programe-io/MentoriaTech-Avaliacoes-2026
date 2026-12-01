// ========================================
// LISTA DOS ALUNOS
// ========================================

const alunos = [
    "ANA LORANNY SOARES DA COSTA",
    "ANTONIO MARTINS COSTA",
    "CARLOS EMANOEL DE SOUSA MELO",
    "CARLOS JORDANO GOMES DOS SANTOS",
    "DENILSON ALEXANDRE DE OLIVEIRA",
    "DOUGLAS MACIEL PEREIRA BATISTA",
    "ELLEN LOHANA MACHADO COUTINHO",
    "FRANCISCO ISAEL LIMA DE OLIVEIRA",
    "FRANCISCO PABLO SILVA DOS SANTOS",
    "GIOVANA DE SOUSA WITCEL",
    "GLEJSON FELIPE DOS SANTOS SANTANA",
    "ISABELLA SOPHIA VIEIRA DE LIMA",
    "ISAC SOARES DE ARAUJO",
    "JOÃO GABRIEL DOS SANTOS SILVA",
    "JORDANNA SANTANA DE MELO",
    "LUCAS ALVES FERNANDES",
    "LUDIMILLA PEREIRA DA PAZ SALES",
    "MARIA FRANCIELY DOS SANTOS OLIVEIRA",
    "MARIA GABRIELLY LIMA DA SILVA",
    "MARIA JÚLIA ALENCAR DO NASCIMENTO",
    "MARIA JÚLIA BARBOSA MOREIRA",
    "MARIA MARYANA BRANDÃO SILVA",
    "MARIA PAULA BEZERRA DE SOUSA",
    "MARIANA ARAÚJO FERREIRA",
    "NARA MARCELLY DA CRUZ CASTRO"
];

// ALTERADO: usuário já começa logado
let usuarioAtual = alunos[0];


// ========================================
// PREENCHER SELEÇÃO DE ALUNOS
// ========================================

const campoAluno = document.getElementById("aluno");

alunos.forEach(function(nome) {

    let opcao = document.createElement("option");

    opcao.value = nome;
    opcao.textContent = nome;

    campoAluno.appendChild(opcao);

});


// ========================================
// LOGIN (mantido para quando clicar em "Sair")
// ========================================

document.getElementById("formLogin")
.addEventListener("submit", function(evento) {

    evento.preventDefault();

    usuarioAtual = campoAluno.value;

    if (!usuarioAtual) {
        alert("Selecione seu nome!");
        return;
    }

    document.getElementById("senha").value = "";

    document.getElementById("paginaLogin").style.display = "none";
    document.getElementById("paginaInicial").style.display = "block";

    document.getElementById("nomeUsuario").textContent = usuarioAtual;

    document.getElementById("avatarUsuario").textContent =
        iniciais(usuarioAtual);

    montarStories();
    montarSugestoes();

    window.scrollTo(0, 0);

});


// ========================================
// GERAR INICIAIS
// ========================================

function iniciais(nome) {

    return nome
        .split(" ")
        .slice(0, 2)
        .map(palavra => palavra[0])
        .join("");

}


// ========================================
// STORIES DOS ALUNOS
// ========================================

function montarStories() {

    const lista = document.getElementById("listaStories");

    lista.innerHTML = "";

    alunos.forEach(function(nome) {

        let story = document.createElement("div");
        story.className = "story";

        let avatar = document.createElement("div");
        avatar.className = "story-avatar";

        let circulo = document.createElement("span");
        circulo.textContent = iniciais(nome);

        avatar.appendChild(circulo);

        let texto = document.createElement("p");
        texto.textContent = nome.split(" ")[0];

        story.appendChild(avatar);
        story.appendChild(texto);

        story.addEventListener("click", function() {
            alert("Story de " + nome + "\n\nConteúdo demonstrativo.");
        });

        lista.appendChild(story);

    });

}


// ========================================
// SUGESTÕES DE ALUNOS
// ========================================

function montarSugestoes() {

    const lista = document.getElementById("listaSugestoes");

    lista.innerHTML = "";

    let sugestoes = alunos.filter(nome => nome !== usuarioAtual);

    sugestoes.slice(0, 5).forEach(function(nome) {

        let item = document.createElement("div");
        item.className = "sugestao";

        let avatar = document.createElement("div");
        avatar.className = "avatar";
        avatar.textContent = iniciais(nome);

        let texto = document.createElement("div");

        let nomeAluno = document.createElement("strong");
        nomeAluno.textContent = nome;

        let seguir = document.createElement("span");
        seguir.textContent = "Seguir";

        seguir.addEventListener("click", function() {
            seguir.textContent = "Seguindo";
            seguir.style.color = "#888";
        });

        texto.appendChild(nomeAluno);
        texto.appendChild(document.createElement("br"));
        texto.appendChild(seguir);

        item.appendChild(avatar);
        item.appendChild(texto);

        lista.appendChild(item);

    });

}


// ========================================
// CURTIR PUBLICAÇÃO
// ========================================

function curtir(botao) {

    if (botao.textContent === "♡") {
        botao.textContent = "♥️";
        botao.style.color = "#ed4956";
    } else {
        botao.textContent = "♡";
        botao.style.color = "#262626";
    }

}


// ========================================
// FOCAR CAMPO DE COMENTÁRIO
// ========================================

function focarComentario(botao) {

    const post = botao.closest(".post");

    post.querySelector(".form-comentario input").focus();

}


// ========================================
// COMENTAR
// ========================================

function comentar(botao) {

    const formulario = botao.parentElement;

    const campo = formulario.querySelector("input");

    const comentario = campo.value.trim();

    if (!comentario) {
        alert("Digite um comentário!");
        return;
    }

    const post = botao.closest(".post");

    const area = post.querySelector(".comentario");

    area.textContent = usuarioAtual + ": " + comentario;

    campo.value = "";

}


// ========================================
// COMPARTILHAR
// ========================================

function compartilhar() {

    alert("Publicação compartilhada! (Demonstração)");

}


// ========================================
// ABRIR MODAL
// ========================================

function abrirModal() {

    document.getElementById("modalPublicacao").style.display = "flex";

}


// ========================================
// FECHAR MODAL
// ========================================

function fecharModal() {

    document.getElementById("modalPublicacao").style.display = "none";

}


// ========================================
// CRIAR PUBLICAÇÃO
// ========================================

function publicar() {

    const titulo = document.getElementById("tituloPublicacao").value.trim();

    const texto = document.getElementById("textoPublicacao").value.trim();

    if (!titulo || !texto) {
        alert("Preencha o título e o conteúdo!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-cabecalho";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = iniciais(usuarioAtual);

    const nome = document.createElement("span");
    nome.className = "nome-post";
    nome.textContent = usuarioAtual;

    cabecalho.appendChild(avatar);
    cabecalho.appendChild(nome);

    const imagem = document.createElement("div");
    imagem.className = "imagem-post imagem-azul";
    imagem.textContent = "💬 " + titulo;

    const acoes = document.createElement("div");
    acoes.className = "acoes-post";

    const botoes = document.createElement("div");
    botoes.className = "botoes-post";

    const curtirBotao = document.createElement("button");
    curtirBotao.className = "acao";
    curtirBotao.textContent = "♡";
    curtirBotao.addEventListener("click", function() {
        curtir(curtirBotao);
    });

    const comentarBotao = document.createElement("button");
    comentarBotao.className = "acao";
    comentarBotao.textContent = "♧";
    comentarBotao.addEventListener("click", function() {
        focarComentario(comentarBotao);
    });

    const compartilharBotao = document.createElement("button");
    compartilharBotao.className = "acao";
    compartilharBotao.textContent = "➤";
    compartilharBotao.addEventListener("click", compartilhar);

    botoes.appendChild(curtirBotao);
    botoes.appendChild(comentarBotao);
    botoes.appendChild(compartilharBotao);

    const legenda = document.createElement("p");
    legenda.className = "legenda";

    const autor = document.createElement("strong");
    autor.textContent = usuarioAtual + " ";

    legenda.appendChild(autor);
    legenda.appendChild(document.createTextNode(texto));

    const areaComentario = document.createElement("p");
    areaComentario.className = "comentario";
    areaComentario.textContent = "Seja o primeiro a comentar.";

    const formulario = document.createElement("div");
    formulario.className = "form-comentario";

    const campo = document.createElement("input");
    campo.placeholder = "Adicione um comentário...";

    const botaoComentar = document.createElement("button");
    botaoComentar.textContent = "Publicar";
    botaoComentar.addEventListener("click", function() {
        comentar(botaoComentar);
    });

    formulario.appendChild(campo);
    formulario.appendChild(botaoComentar);

    acoes.appendChild(botoes);
    acoes.appendChild(legenda);
    acoes.appendChild(areaComentario);
    acoes.appendChild(formulario);

    post.appendChild(cabecalho);
    post.appendChild(imagem);
    post.appendChild(acoes);

    document.getElementById("feed").prepend(post);

    document.getElementById("tituloPublicacao").value = "";
    document.getElementById("textoPublicacao").value = "";

    fecharModal();

    window.scrollTo(0, 0);

}


// ========================================
// MEU PERFIL
// ========================================

function mostrarPerfil() {

    alert(
        "MEU PERFIL\n\n" +
        "Aluno: " + usuarioAtual + "\n" +
        "Turma: 1C\n" +
        "Rede Social Escolar"
    );

}


// ========================================
// INÍCIO
// ========================================

function irInicio() {

    window.scrollTo(0, 0);

}


// ========================================
// SAIR DA CONTA
// ========================================

function sair() {

    if (confirm("Deseja sair da sua conta?")) {

        usuarioAtual = null;

        document.getElementById("paginaInicial").style.display = "none";
        document.getElementById("paginaLogin").style.display = "flex";

        document.getElementById("aluno").value = "";

        window.scrollTo(0, 0);

    }

}


// ========================================
// ALTERADO: INICIALIZAÇÃO AUTOMÁTICA
// (pula o login e já monta a página)
// ========================================

document.getElementById("nomeUsuario").textContent = usuarioAtual;

document.getElementById("avatarUsuario").textContent = iniciais(usuarioAtual);

montarStories();
montarSugestoes();