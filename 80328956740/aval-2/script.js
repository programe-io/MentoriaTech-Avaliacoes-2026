
const themeBtn = document.getElementById("themeBtn");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const articles = document.querySelectorAll(".article-card");
const emptyMessage = document.getElementById("emptyMessage");

const modal = document.getElementById("articleModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");

// Modo claro e escuro
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const darkMode = document.body.classList.contains("dark");

    themeBtn.textContent = darkMode ? "☀️" : "🌙";

    localStorage.setItem("tema", darkMode ? "dark" : "light");
});

// Recuperar tema salvo
if (localStorage.getItem("tema") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
}

// Menu para celular
menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});

document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});

// Pesquisa de artigos
function pesquisarArtigos() {
    const termo = searchInput.value.toLowerCase().trim();
    let encontrados = 0;

    articles.forEach(article => {
        const titulo = article.dataset.title.toLowerCase();
        const conteudo = article.textContent.toLowerCase();

        const corresponde =
            titulo.includes(termo) || conteudo.includes(termo);

        article.style.display = corresponde ? "block" : "none";

        if (corresponde) encontrados++;
    });

    emptyMessage.hidden = encontrados !== 0;
}

searchBtn.addEventListener("click", pesquisarArtigos);

searchInput.addEventListener("input", pesquisarArtigos);

// Filtrar categorias
const categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        const categoria = button.dataset.category;
        let encontrados = 0;

        articles.forEach(article => {
            const corresponde =
                categoria === "all" ||
                article.dataset.title.includes(categoria);

            article.style.display = corresponde ? "block" : "none";

            if (corresponde) encontrados++;
        });

        searchInput.value = "";
        emptyMessage.hidden = encontrados !== 0;
    });
});

// Conteúdo dos artigos
const textos = {
    tecnologia: {
        titulo: "A importância da tecnologia no cotidiano",
        texto: `A tecnologia está presente em praticamente todas as atividades
        do nosso dia a dia. Ela facilita a comunicação, amplia o acesso à
        informação e transforma a maneira como estudamos e trabalhamos.
        Com o avanço das ferramentas digitais, surgem novas oportunidades
        de aprendizado e inovação. Por isso, compreender a tecnologia é
        cada vez mais importante para a sociedade.`
    },

    educacao: {
        titulo: "Educação: o caminho para o conhecimento",
        texto: `A educação é uma das principais ferramentas para o desenvolvimento
        da sociedade. Por meio dela, as pessoas adquirem conhecimentos,
        desenvolvem habilidades e aprendem a pensar de maneira crítica.
        Investir na educação significa construir novas oportunidades
        e contribuir para um futuro melhor.`
    },

    criatividade: {
        titulo: "Criatividade e inovação no mundo atual",
        texto: `A criatividade permite desenvolver novas ideias e encontrar
        soluções para diferentes desafios. Quando combinada com a inovação,
        ela ajuda a transformar projetos e melhorar atividades do cotidiano.
        Desenvolver a criatividade é importante em qualquer área de estudo
        ou profissão.`
    },

    desenvolvimento: {
        titulo: "Primeiros passos no desenvolvimento web",
        texto: `O desenvolvimento web permite criar páginas e sistemas
        utilizados na internet. HTML é responsável pela estrutura,
        CSS pela aparência e JavaScript pelas interações.
        Aprender essas três tecnologias é um excelente começo para
        quem deseja conhecer o mundo da programação.`
    }
};

// Abrir artigo
document.querySelectorAll(".read-more").forEach(button => {
    button.addEventListener("click", () => {
        const artigo = textos[button.dataset.article];

        if (!artigo) return;

        modalTitle.textContent = artigo.titulo;
        modalText.textContent = artigo.texto;

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
    });
});

// Fechar artigo
function fecharModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
}

closeModal.addEventListener("click", fecharModal);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        fecharModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        fecharModal();
    }
});

// Cadastro demonstrativo de e-mail
const newsletterForm = document.getElementById("newsletterForm");
const emailInput = document.getElementById("emailInput");
const newsletterMessage = document.getElementById("newsletterMessage");

newsletterForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!emailInput.value.trim()) return;

    newsletterMessage.textContent =
        "Cadastro realizado com sucesso! (Demonstração)";

    newsletterMessage.style.color = "#22a06b";

    emailInput.value = "";
});
