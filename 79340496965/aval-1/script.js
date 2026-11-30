
// FILTRO DE ESPÉCIES

const filtros = document.querySelectorAll(".filtro");
const cards = document.querySelectorAll(".card");

filtros.forEach(botao => {
    botao.addEventListener("click", () => {

        filtros.forEach(f => f.classList.remove("ativo"));
        botao.classList.add("ativo");

        const categoria = botao.dataset.filter;

        cards.forEach(card => {

            if (
                categoria === "todas" ||
                card.dataset.color === categoria
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });
    });
});


// MODAL DE INFORMAÇÕES

const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modal-titulo");
const modalTexto = document.getElementById("modal-texto");
const fechar = document.getElementById("fechar");

document.querySelectorAll(".saiba-mais").forEach(botao => {

    botao.addEventListener("click", () => {

        modalTitulo.textContent = botao.dataset.name;
        modalTexto.textContent = botao.dataset.info;

        modal.classList.add("ativo");
    });

});

fechar.addEventListener("click", () => {
    modal.classList.remove("ativo");
});

modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
        modal.classList.remove("ativo");
    }
});


// CURIOSIDADES ALEATÓRIAS

const curiosidades = [
    "As borboletas adultas possuem quatro asas.",
    "As borboletas sentem sabores principalmente com os pés.",
    "Muitas borboletas se alimentam do néctar das flores.",
    "A metamorfose possui quatro etapas principais.",
    "As cores das asas podem ajudar na camuflagem.",
    "Algumas borboletas conseguem realizar longas migrações.",
    "As borboletas pertencem à ordem dos Lepidópteros.",
    "As borboletas possuem olhos compostos."
];

const texto = document.getElementById("curiosidade-texto");
const botaoCuriosidade = document.getElementById("curiosidade-btn");

botaoCuriosidade.addEventListener("click", () => {

    const indice = Math.floor(
        Math.random() * curiosidades.length
    );

    texto.textContent = curiosidades[indice];

});


// MENSAGEM NO CONSOLE

console.log("🦋 Bem-vindo ao Butterfly World!");
console.log("Explore e conheça a beleza das borboletas!");
