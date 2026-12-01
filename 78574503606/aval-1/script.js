// ==========================================
// LISTA DOS ALUNOS
// Para adicionar ou remover alunos, edite aqui.
// ==========================================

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

// ==========================================
// DADOS E ARMAZENAMENTO
// ==========================================

let alunoAtual = null;

let blogs = {};

try {
    blogs = JSON.parse(localStorage.getItem("blogsDaTurma")) || {};
} catch (erro) {
    blogs = {};
}

// ==========================================
// CRIAR CARTÕES DOS ALUNOS
// ==========================================

function mostrarAlunos() {

    const lista = document.getElementById("listaAlunos");

    lista.innerHTML = "";

    alunos.forEach(function(nome) {

        const cartao = document.createElement("div");
        cartao.className = "aluno-card";

        const avatar = document.createElement("div");
        avatar.className = "avatar";

        avatar.textContent = nome
            .split(" ")
            .slice(0, 2)
            .map(palavra => palavra[0])
            .join("");

        const titulo = document.createElement("h3");
        titulo.textContent = nome;

        const link = document.createElement("span");
        link.textContent = "Acessar blog →";

        cartao.appendChild(avatar);
        cartao.appendChild(titulo);
        cartao.appendChild(link);

        cartao.addEventListener("click", function() {
            abrirBlog(nome);
        });

        lista.appendChild(cartao);
    });
}

// ==========================================
// ABRIR BLOG DO ALUNO
// ==========================================

function abrirBlog(nome) {

    alunoAtual = nome;

    document.getElementById("paginaInicial").classList.add("oculto");
    document.getElementById("paginaAluno").classList.remove("oculto");

    document.getElementById("nomeAluno").textContent = nome;

    document.getElementById("avatarAluno").textContent = nome
        .split(" ")
        .slice(0, 2)
        .map(palavra => palavra[0])
        .join("");

    document.getElementById("tituloPost").value = "";
    document.getElementById("textoPost").value = "";

    mostrarPublicacoes();
    window.scrollTo(0, 0);
}

// ==========================================
// VOLTAR PARA A PÁGINA INICIAL
// ==========================================

function voltarInicio() {

    alunoAtual = null;

    document.getElementById("paginaAluno").classList.add("oculto");
    document.getElementById("paginaInicial").classList.remove("oculto");

    window.scrollTo(0, 0);
}

// ==========================================
// PUBLICAR TEXTO
// ==========================================

function publicar() {

    const titulo = document.getElementById("tituloPost").value.trim();
    const texto = document.getElementById("textoPost").value.trim();

    if (!titulo || !texto) {
        alert("Preencha o título e o conteúdo da publicação!");
        return;
    }

    if (!alunoAtual) return;

    if (!blogs[alunoAtual]) {
        blogs[alunoAtual] = [];
    }

    const novaPublicacao = {
        titulo: titulo,
        texto: texto,
        data: new Date().toLocaleDateString("pt-BR")
    };

    blogs[alunoAtual].unshift(novaPublicacao);

    salvarBlogs();

    document.getElementById("tituloPost").value = "";
    document.getElementById("textoPost").value = "";

    mostrarPublicacoes();
}

// ==========================================
// SALVAR BLOGS NO NAVEGADOR
// ==========================================

function salvarBlogs() {

    localStorage.setItem(
        "blogsDaTurma",
        JSON.stringify(blogs)
    );
}

// ==========================================
// MOSTRAR PUBLICAÇÕES DO ALUNO
// ==========================================

function mostrarPublicacoes() {

    const lista = document.getElementById("listaPublicacoes");

    lista.innerHTML = "";

    const publicacoes = blogs[alunoAtual] || [];

    if (publicacoes.length === 0) {

        const mensagem = document.createElement("p");

        mensagem.className = "vazio";
        mensagem.textContent = "Este aluno ainda não possui publicações.";

        lista.appendChild(mensagem);

        return;
    }

    publicacoes.forEach(function(post, indice) {

        const artigo = document.createElement("article");
        artigo.className = "publicacao";

        const titulo = document.createElement("h3");
        titulo.textContent = post.titulo;

        const data = document.createElement("p");
        data.className = "data";
        data.textContent = "Publicado em " + post.data;

        const conteudo = document.createElement("p");
        conteudo.className = "conteudo";
        conteudo.textContent = post.texto;

        const botao = document.createElement("button");
        botao.className = "excluir";
        botao.textContent = "Excluir publicação";

        botao.addEventListener("click", function() {
            excluirPublicacao(indice);
        });

        artigo.appendChild(titulo);
        artigo.appendChild(data);
        artigo.appendChild(conteudo);
        artigo.appendChild(botao);

        lista.appendChild(artigo);
    });
}

// ==========================================
// EXCLUIR PUBLICAÇÃO
// ==========================================

function excluirPublicacao(indice) {

    if (confirm("Deseja excluir esta publicação?")) {

        blogs[alunoAtual].splice(indice, 1);

        salvarBlogs();
        mostrarPublicacoes();
    }
}

// ==========================================
// EVENTOS DOS BOTÕES
// ==========================================

document.getElementById("botaoVoltar")
    .addEventListener("click", voltarInicio);

document.getElementById("botaoPublicar")
    .addEventListener("click", publicar);

document.getElementById("linkInicio")
    .addEventListener("click", function(evento) {
        evento.preventDefault();
        voltarInicio();
    });

document.getElementById("linkAlunos")
    .addEventListener("click", function(evento) {
        evento.preventDefault();
        voltarInicio();
        document.getElementById("alunos").scrollIntoView();
    });

// ==========================================
// INICIAR O BLOG
// ==========================================

mostrarAlunos();