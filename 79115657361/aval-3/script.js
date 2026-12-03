
// ==========================================
// PROJETO INSTADEV
// Clone educacional do Instagram
// HTML + Tailwind CSS + JavaScript
// ==========================================


// 1. SELEÇÃO DOS ELEMENTOS HTML

const feed = document.querySelector("#feed");
const stories = document.querySelector("#stories");
const composer = document.querySelector("#composer");
const search = document.querySelector("#search");
const suggestions = document.querySelector("#suggestions");
const status = document.querySelector("#status");

const usuario = "frojo_dev";
const chave = "instadev-v1";

let somenteFavoritos = false;
let pesquisa = "";


// 2. ARRAY DE PUBLICAÇÕES INICIAIS

const publicacoesIniciais = [

    {
        id: 1,
        name: "frojo_dev",
        text: "Meu projeto de desenvolvimento web! #programacao",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
        likes: 1000,
        liked: false,
        saved: false,
        comments: [],
        own: false
    },

    {
        id: 2,
        name: "joao_dev",
        text: "Aprendendo HTML, CSS e JavaScript! #tecnologia",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
        likes: 42,
        liked: false,
        saved: false,
        comments: [],
        own: false
    },

    {
        id: 3,
        name: "ana_dev",
        text: "Apreciando as belezas da natureza! #paisagem",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
        likes: 80,
        liked: false,
        saved: false,
        comments: [],
        own: false
    }

];


// 3. RECUPERAR DADOS DO LOCALSTORAGE

let publicacoes;

try {

    const dados = JSON.parse(localStorage.getItem(chave));

    publicacoes = Array.isArray(dados)
        ? dados
        : publicacoesIniciais;

} catch (erro) {

    publicacoes = publicacoesIniciais;

}


// 4. SALVAR PUBLICAÇÕES

function salvarDados() {

    try {

        localStorage.setItem(
            chave,
            JSON.stringify(publicacoes)
        );

    } catch (erro) {

        status.textContent =
            "Não foi possível salvar os dados.";

    }

}


// 5. FUNÇÃO PARA CRIAR ELEMENTOS HTML

function criarElemento(tag, classe = "", texto) {

    const elemento = document.createElement(tag);

    elemento.className = classe;

    // textContent evita interpretar mensagens como HTML.

    if (texto !== undefined) {

        elemento.textContent = texto;

    }

    return elemento;

}


// 6. FUNÇÃO PARA CRIAR BOTÕES COM ÍCONES

function criarBotao(titulo, icone, acao) {

    const botao = criarElemento("button", "text-2xl");

    botao.type = "button";
    botao.title = titulo;

    botao.setAttribute("aria-label", titulo);

    const elementoIcone = criarElemento("i", icone);

    botao.appendChild(elementoIcone);

    botao.addEventListener("click", acao);

    return botao;

}


// 7. CRIAR AVATAR DO USUÁRIO

function criarAvatar(nome) {

    return criarElemento(

        "div",

        "shrink-0 w-10 h-10 rounded-full " +
        "bg-gradient-to-tr from-yellow-400 " +
        "via-pink-500 to-purple-600 text-white " +
        "grid place-items-center font-bold",

        nome.charAt(0).toUpperCase()

    );

}


// 8. EXIBIR PUBLICAÇÕES NO FEED

function renderizarFeed() {

    // Limpa as publicações anteriores.

    feed.replaceChildren();

    // Filtra publicações pela pesquisa e favoritos.

    const filtradas = publicacoes.filter(post => {

        const correspondePesquisa =
            (post.name + " " + post.text)
                .toLowerCase()
                .includes(pesquisa);

        const correspondeFavoritos =
            !somenteFavoritos || post.saved;

        return correspondePesquisa &&
               correspondeFavoritos;

    });


    // Percorre todas as publicações filtradas.

    filtradas.forEach(post => {

        const card = criarElemento(
            "article",
            "bg-white border rounded-xl overflow-hidden mb-5"
        );


        // CABEÇALHO DA PUBLICAÇÃO

        const cabecalho = criarElemento(
            "header",
            "flex items-center gap-3 p-3"
        );

        const avatar = criarAvatar(post.name);

        const informacoes = criarElemento("div", "flex-1");

        informacoes.append(

            criarElemento(
                "p",
                "text-sm font-semibold",
                post.name
            ),

            criarElemento(
                "p",
                "text-xs text-gray-500",
                "Parnaíba-PI"
            )

        );


        // Botão de opções da publicação.

        const opcoes = criarBotao(

            "Opções",

            "bx bx-dots-horizontal-rounded",

            () => excluirPublicacao(post.id)

        );

        cabecalho.append(avatar, informacoes, opcoes);

        card.appendChild(cabecalho);


        // IMAGEM DA PUBLICAÇÃO

        if (post.image) {

            const imagem = criarElemento(

                "img",

                "w-full aspect-square object-cover bg-gray-100"

            );

            imagem.src = post.image;

            imagem.alt = "Publicação de " + post.name;

            imagem.addEventListener("error", () => {

                imagem.replaceWith(

                    criarElemento(
                        "p",
                        "p-4 text-gray-500",
                        "Imagem indisponível."
                    )

                );

            });

            card.appendChild(imagem);

        }


        // ÁREA DE CONTEÚDO

        const conteudo = criarElemento("div", "p-3");

        const acoes = criarElemento(

            "div",

            "flex items-center justify-between mb-3"

        );

        const grupo = criarElemento(
            "div",
            "flex items-center gap-4"
        );


        // ÁREA DE COMENTÁRIOS

        const areaComentarios = criarElemento(
            "div",
            "space-y-2 mt-3"
        );

        areaComentarios.hidden = true;


        // BOTÃO CURTIR

        const botaoCurtir = criarBotao(

            "Curtir",

            post.liked
                ? "bx bxs-heart text-red-500"
                : "bx bx-heart",

            () => curtirPublicacao(post.id)

        );

        botaoCurtir.setAttribute(
            "aria-pressed",
            String(post.liked)
        );


        // BOTÃO COMENTAR

        const botaoComentar = criarBotao(

            "Comentar",

            "bx bx-message-rounded",

            () => {

                areaComentarios.hidden =
                    !areaComentarios.hidden;

            }

        );


        // BOTÃO COMPARTILHAR

        const botaoCompartilhar = criarBotao(

            "Compartilhar",

            "bx bx-send",

            () => compartilharPublicacao(post.id)

        );


        // BOTÃO FAVORITAR

        const botaoFavoritar = criarBotao(

            "Favoritar",

            post.saved
                ? "bx bxs-bookmark"
                : "bx bx-bookmark",

            () => favoritarPublicacao(post.id)

        );

        botaoFavoritar.setAttribute(
            "aria-pressed",
            String(post.saved)
        );


        // Agrupamento dos botões.

        grupo.append(

            botaoCurtir,
            botaoComentar,
            botaoCompartilhar

        );

        acoes.append(grupo, botaoFavoritar);

        conteudo.appendChild(acoes);


        // CONTADOR DE CURTIDAS

        const quantidade = post.likes + Number(post.liked);

        const curtidas = criarElemento(

            "p",

            "font-semibold text-sm mb-2",

            quantidade + " curtidas"

        );

        conteudo.appendChild(curtidas);


        // DESCRIÇÃO DA PUBLICAÇÃO

        const descricao = criarElemento(
            "p",
            "text-sm break-words"
        );

        const nome = criarElemento(
            "strong",
            "font-semibold",
            post.name
        );

        descricao.append(

            nome,

            document.createTextNode(" " + post.text)

        );

        conteudo.appendChild(descricao);


        // VISUALIZAR COMENTÁRIOS

        const verComentarios = criarElemento(

            "button",

            "text-sm text-gray-500 mt-1",

            "Ver comentários (" + post.comments.length + ")"

        );

        verComentarios.type = "button";

        verComentarios.onclick = () => {

            areaComentarios.hidden =
                !areaComentarios.hidden;

        };

        conteudo.appendChild(verComentarios);


        // HORÁRIO DA PUBLICAÇÃO

        const horario = criarElemento(

            "p",

            "text-xs text-gray-500 mt-2 uppercase",

            post.own
                ? "Publicação recente"
                : "Há duas horas"

        );

        conteudo.appendChild(horario);


        // EXIBIR COMENTÁRIOS EXISTENTES

        post.comments.forEach(comentario => {

            const elemento = criarElemento(

                "p",

                "comment text-sm",

                comentario

            );

            areaComentarios.appendChild(elemento);

        });


        // FORMULÁRIO PARA NOVOS COMENTÁRIOS

        const formulario = criarElemento(
            "form",
            "flex gap-2"
        );

        const campoComentario = criarElemento(

            "input",

            "border rounded p-2 min-w-0 flex-1"

        );

        campoComentario.placeholder = "Escreva um comentário";

        campoComentario.required = true;
        campoComentario.maxLength = 300;

        campoComentario.setAttribute(
            "aria-label",
            "Novo comentário"
        );

        const enviar = criarElemento(

            "button",

            "text-blue-600 font-semibold",

            "Enviar"

        );

        enviar.type = "submit";

        formulario.append(campoComentario, enviar);


        // Evento de envio do comentário.

        formulario.addEventListener("submit", evento => {

            evento.preventDefault();

            const texto = campoComentario.value.trim();

            if (texto === "") {

                return;

            }

            post.comments.push(texto);

            salvarDados();

            const comentario = criarElemento(
                "p",
                "comment text-sm",
                texto
            );

            areaComentarios.insertBefore(
                comentario,
                formulario
            );

            verComentarios.textContent =

                "Ver comentários (" +
                post.comments.length + ")";

            campoComentario.value = "";

        });


        // Adiciona os componentes ao card.

        areaComentarios.appendChild(formulario);

        conteudo.appendChild(areaComentarios);

        card.appendChild(conteudo);

        feed.appendChild(card);

    });


    // Mensagem quando não existem publicações.

    if (filtradas.length === 0) {

        feed.appendChild(

            criarElemento(
                "p",
                "p-4 text-gray-500",
                "Nenhuma publicação encontrada."
            )

        );

    }

}


// 9. CRIAR NOVA PUBLICAÇÃO

composer.addEventListener("submit", evento => {

    evento.preventDefault();

    const campoMensagem =
        document.querySelector("#message");

    const campoImagem =
        document.querySelector("#photo");

    const texto = campoMensagem.value.trim();

    const imagem = campoImagem.value.trim();


    // Validação do campo de texto.

    if (texto === "") {

        alert("Digite uma mensagem!");

        return;

    }


    // Validação do endereço da imagem.

    if (imagem !== "") {

        try {

            const url = new URL(imagem);

            if (!["http:", "https:"].includes(url.protocol)) {

                throw new Error("Protocolo inválido");

            }

        } catch (erro) {

            alert("Informe uma URL HTTP ou HTTPS válida.");

            return;

        }

    }


    // Objeto que representa a nova publicação.

    const nova = {

        id: Date.now(),
        name: usuario,
        text: texto,
        image: imagem,
        likes: 0,
        liked: false,
        saved: false,
        comments: [],
        own: true

    };


    // Insere a publicação no início do array.

    publicacoes.unshift(nova);

    somenteFavoritos = false;
    pesquisa = "";
    search.value = "";

    salvarDados();

    composer.reset();

    renderizarFeed();

    status.textContent = "Publicação criada com sucesso!";

});


// 10. FUNÇÃO CURTIR E DESCURTIR

function curtirPublicacao(id) {

    const post = publicacoes.find(
        item => item.id === id
    );

    if (!post) {

        return;

    }

    post.liked = !post.liked;

    salvarDados();

    renderizarFeed();

}


// 11. FUNÇÃO FAVORITAR

function favoritarPublicacao(id) {

    const post = publicacoes.find(
        item => item.id === id
    );

    if (!post) {

        return;

    }

    post.saved = !post.saved;

    salvarDados();

    renderizarFeed();

}


// 12. EXIBIR PUBLICAÇÕES FAVORITAS

function toggleSaved() {

    somenteFavoritos = !somenteFavoritos;

    status.textContent = somenteFavoritos

        ? "Exibindo publicações favoritas."

        : "Exibindo todas as publicações.";

    renderizarFeed();

}


// 13. EXCLUIR PUBLICAÇÃO

function excluirPublicacao(id) {

    const post = publicacoes.find(
        item => item.id === id
    );

    if (!post) {

        return;

    }

    // Permite excluir apenas publicações criadas localmente.

    if (!post.own) {

        alert("Esta é uma publicação demonstrativa.");

        return;

    }

    const confirmar = confirm(

        "Deseja realmente excluir esta publicação?"

    );

    if (confirmar) {

        publicacoes = publicacoes.filter(

            item => item.id !== id

        );

        salvarDados();

        renderizarFeed();

        status.textContent = "Publicação excluída.";

    }

}


// 14. COMPARTILHAR PUBLICAÇÃO

async function compartilharPublicacao(id) {

    const post = publicacoes.find(
        item => item.id === id
    );

    if (!post) {

        return;

    }

    try {

        if (navigator.share) {

            await navigator.share({

                title: "InstaDev",

                text: post.text

            });

        } else if (navigator.clipboard) {

            await navigator.clipboard.writeText(post.text);

            alert("Legenda copiada com sucesso!");

        } else {

            alert("Compartilhamento indisponível.");

        }

    } catch (erro) {

        if (erro.name !== "AbortError") {

            alert("Não foi possível compartilhar.");

        }

    }

}


// 15. PESQUISAR PUBLICAÇÕES NO DESKTOP

search.addEventListener("input", evento => {

    pesquisa = evento.target.value.toLowerCase().trim();

    renderizarFeed();

});


// 16. PESQUISAR PUBLICAÇÕES NO CELULAR

function mobileSearch() {

    const texto = prompt(

        "Pesquisar publicações:",

        pesquisa

    );

    if (texto !== null) {

        pesquisa = texto.toLowerCase().trim();

        search.value = texto;

        renderizarFeed();

    }

}


// 17. CRIAR STORIES

const usuariosStories = [

    "frojo_dev",
    "João",
    "Ana",
    "Lucas",
    "Maria",
    "Pedro"

];

function renderizarStories() {

    stories.replaceChildren();

    usuariosStories.forEach(nome => {

        const botao = criarElemento(

            "button",

            "shrink-0 flex flex-col items-center gap-1 text-xs"

        );

        botao.type = "button";

        const avatar = criarAvatar(nome);

        avatar.className += " !w-16 !h-16 md:!w-20 md:!h-20";

        const legenda = criarElemento(

            "span",

            "text-xs font-semibold",

            nome

        );

        botao.append(avatar, legenda);

        botao.addEventListener("click", () => {

            alert("Story demonstrativo de " + nome);

        });

        stories.appendChild(botao);

    });

}


// 18. SUGESTÕES DE PERFIS

const usuariosSugeridos = [

    "João",
    "Ana",
    "Lucas"

];

function renderizarSugestoes() {

    suggestions.replaceChildren();

    usuariosSugeridos.forEach(nome => {

        const linha = criarElemento(

            "div",

            "flex items-center gap-3 mb-4"

        );

        const avatar = criarAvatar(nome);

        const informacoes = criarElemento(
            "div",
            "flex-1"
        );

        informacoes.append(

            criarElemento("b", "text-sm", nome),

            criarElemento(

                "p",

                "text-xs text-gray-500",

                "Sugerido para você"

            )

        );

        const seguir = criarElemento(

            "button",

            "text-blue-600 text-sm font-semibold",

            "Seguir"

        );

        seguir.type = "button";

        seguir.addEventListener("click", () => {

            seguir.textContent =

                seguir.textContent === "Seguir"

                    ? "Seguindo"

                    : "Seguir";

        });

        linha.append(avatar, informacoes, seguir);

        suggestions.appendChild(linha);

    });

}


// 19. ACESSAR FORMULÁRIO DE PUBLICAÇÃO

function novaPublicacao() {

    composer.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

    document.querySelector("#message").focus({

        preventScroll: true

    });

}


// 20. EXIBIR PERFIL

function mostrarPerfil() {

    alert(

        "Usuário: frojo_dev\n" +

        "Nome: Jonathan William\n" +

        "Perfil educacional do InstaDev"

    );

}


// 21. INICIALIZAR O SISTEMA

renderizarStories();

renderizarSugestoes();

renderizarFeed();
