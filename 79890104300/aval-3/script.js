
// LISTA DE PUBLICAÇÕES
const posts = [
    {
        usuario: "frojo_dev",
        local: "Parnaíba-PI",
        avatar: "https://i.pravatar.cc/100?img=12",
        imagem: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000",
        curtidas: 1248,
        descricao: "Um dia incrível para aprender e criar coisas novas! 💻✨",
        horario: "HÁ 2 HORAS"
    },
    {
        usuario: "mariana",
        local: "Praia do Coqueiro",
        avatar: "https://i.pravatar.cc/100?img=32",
        imagem: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000",
        curtidas: 986,
        descricao: "Que lugar maravilhoso! 🌊☀️ #viagem",
        horario: "HÁ 5 HORAS"
    },
    {
        usuario: "joao_dev",
        local: "Teresina-PI",
        avatar: "https://i.pravatar.cc/100?img=48",
        imagem: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1000",
        curtidas: 752,
        descricao: "Projeto novo saindo do papel! 🚀",
        horario: "HÁ 1 DIA"
    }
];

// ELEMENTO DO FEED
const feed = document.getElementById("postagens");

// CRIAR PUBLICAÇÕES
function mostrarPosts(lista) {
    feed.innerHTML = "";

    lista.forEach(post => {
        const article = document.createElement("article");

        article.className = "post";

        article.innerHTML = `
            <div class="post-header">
                <div class="usuario">
                    <img src="${post.avatar}" alt="Foto de perfil">

                    <div>
                        <strong>${post.usuario}</strong>
                        <p>${post.local}</p>
                    </div>
                </div>

                <button aria-label="Mais opções">
                    <i class="bx bx-dots-horizontal-rounded"></i>
                </button>
            </div>

            <img class="post-imagem"
                 src="${post.imagem}"
                 alt="Imagem da publicação">

            <div class="post-conteudo">

                <div class="acoes">
                    <div>
                        <button class="btn-curtir">
                            <i class="bx bx-heart"></i>
                        </button>

                        <button class="btn-comentar">
                            <i class="bx bx-message-rounded"></i>
                        </button>

                        <button>
                            <i class="bx bx-send"></i>
                        </button>
                    </div>

                    <button class="btn-salvar">
                        <i class="bx bx-bookmark"></i>
                    </button>
                </div>

                <p class="curtidas">
                    ${post.curtidas.toLocaleString("pt-BR")} curtidas
                </p>

                <p class="descricao">
                    <strong>${post.usuario}</strong>
                    ${post.descricao}
                </p>

                <button class="comentarios">
                    Ver todos os comentários
                </button>

                <p class="horario">${post.horario}</p>
            </div>
        `;

        feed.appendChild(article);

        // FUNCIONALIDADE DE CURTIR
        const curtir = article.querySelector(".btn-curtir");
        const textoCurtidas = article.querySelector(".curtidas");

        let curtido = false;

        curtir.addEventListener("click", () => {
            curtido = !curtido;

            if (curtido) {
                curtir.innerHTML = '<i class="bx bxs-heart"></i>';
                curtir.classList.add("curtido");
            } else {
                curtir.innerHTML = '<i class="bx bx-heart"></i>';
                curtir.classList.remove("curtido");
            }

            const total = post.curtidas + (curtido ? 1 : 0);

            textoCurtidas.textContent =
                total.toLocaleString("pt-BR") + " curtidas";
        });

        // FUNCIONALIDADE DE SALVAR
        const salvar = article.querySelector(".btn-salvar");

        let salvo = false;

        salvar.addEventListener("click", () => {
            salvo = !salvo;

            salvar.innerHTML = salvo
                ? '<i class="bx bxs-bookmark"></i>'
                : '<i class="bx bx-bookmark"></i>';
        });

        // FUNCIONALIDADE DE COMENTÁRIOS
        const comentar = article.querySelector(".btn-comentar");
        const botaoComentarios = article.querySelector(".comentarios");

        comentar.addEventListener("click", () => {
            botaoComentarios.textContent = "Comentários em breve!";
        });
    });
}

// EXIBIR PUBLICAÇÕES
mostrarPosts(posts);

// PESQUISAR PUBLICAÇÕES
const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("input", () => {
    const valor = pesquisa.value.toLowerCase();

    const filtrados = posts.filter(post => {
        return (
            post.usuario.toLowerCase().includes(valor) ||
            post.local.toLowerCase().includes(valor) ||
            post.descricao.toLowerCase().includes(valor)
        );
    });

    mostrarPosts(filtrados);
});

// FUNCIONALIDADE DE SEGUIR
const botoesSeguir = document.querySelectorAll(".sugestao button");

botoesSeguir.forEach(botao => {
    botao.addEventListener("click", () => {
        if (botao.textContent === "Seguir") {
            botao.textContent = "Seguindo";
            botao.style.color = "#888";
        } else {
            botao.textContent = "Seguir";
            botao.style.color = "#0095f6";
        }
    });
});
