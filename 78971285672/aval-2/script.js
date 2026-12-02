
const noticias = [
    {
        titulo: "O segredo de uma pele iluminada",
        categoria: "Skincare",
        imagem: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700",
        descricao: "Descubra como criar uma rotina de skincare para conquistar uma pele saudável e radiante."
    },
    {
        titulo: "As tendências de maquiagem do momento",
        categoria: "Maquiagem",
        imagem: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700",
        descricao: "Cores suaves, blush marcante e muita luminosidade estão conquistando o universo da maquiagem."
    },
    {
        titulo: "Cabelos brilhantes e saudáveis",
        categoria: "Cabelos",
        imagem: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700",
        descricao: "Confira cuidados e hábitos que ajudam a manter os fios bonitos e hidratados."
    },
    {
        titulo: "O universo clean girl",
        categoria: "Tendências",
        imagem: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=700",
        descricao: "A estética minimalista continua em alta, valorizando a beleza natural e delicada."
    },
    {
        titulo: "Cuidados essenciais antes da maquiagem",
        categoria: "Skincare",
        imagem: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700",
        descricao: "Preparar a pele é um dos passos mais importantes para uma maquiagem bonita."
    },
    {
        titulo: "Batom rosa: um clássico que voltou",
        categoria: "Maquiagem",
        imagem: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=700",
        descricao: "O rosa aparece em diferentes tonalidades para deixar a produção ainda mais charmosa."
    }
];

const feed = document.getElementById("feed");
const pesquisa = document.getElementById("pesquisa");
const botoes = document.querySelectorAll(".categorias button");

let categoriaAtual = "Todas";

function mostrarNoticias() {
    const termo = pesquisa.value.toLowerCase();

    const filtradas = noticias.filter(noticia => {
        const combinaCategoria =
            categoriaAtual === "Todas" ||
            noticia.categoria === categoriaAtual;

        const combinaPesquisa =
            noticia.titulo.toLowerCase().includes(termo) ||
            noticia.descricao.toLowerCase().includes(termo);

        return combinaCategoria && combinaPesquisa;
    });

    feed.innerHTML = "";

    if (filtradas.length === 0) {
        feed.innerHTML = "<p>Nenhuma notícia encontrada ♡</p>";
        return;
    }

    filtradas.forEach(noticia => {
        const card = document.createElement("article");
        card.className = "card";

        const imagem = document.createElement("img");
        imagem.src = noticia.imagem;
        imagem.alt = noticia.titulo;
        imagem.loading = "lazy";

        const conteudo = document.createElement("div");
        conteudo.className = "card-content";

        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = noticia.categoria.toUpperCase();

        const titulo = document.createElement("h3");
        titulo.textContent = noticia.titulo;

        const descricao = document.createElement("p");
        descricao.textContent = noticia.descricao;

        const botao = document.createElement("button");
        botao.textContent = "Ler mais ♡";
        botao.addEventListener("click", () => {
            alert(noticia.titulo + "\n\n" + noticia.descricao);
        });

        conteudo.append(tag, titulo, descricao, botao);
        card.append(imagem, conteudo);
        feed.appendChild(card);
    });
}

botoes.forEach(botao => {
    botao.addEventListener("click", () => {
        botoes.forEach(b => b.classList.remove("active"));

        botao.classList.add("active");
        categoriaAtual = botao.dataset.category;

        mostrarNoticias();
    });
});

pesquisa.addEventListener("input", mostrarNoticias);

mostrarNoticias();
