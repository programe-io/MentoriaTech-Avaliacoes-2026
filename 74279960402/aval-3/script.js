
// =====================================
// LA CASITA - FUNCIONALIDADES DO SITE
// =====================================

// Banco de receitas
const receitas = {

    salada: {
        nome: "Salada Colorida",
        ingredientes: [
            "Alface",
            "Tomate",
            "Cenoura",
            "Pepino",
            "Azeite"
        ],
        preparo: [
            "Lave bem todos os ingredientes.",
            "Corte os legumes em pedaços.",
            "Misture tudo em uma tigela.",
            "Tempere com azeite e sal."
        ]
    },

    bruschetta: {
        nome: "Bruschetta",
        ingredientes: [
            "Pão italiano",
            "Tomate",
            "Manjericão",
            "Azeite"
        ],
        preparo: [
            "Corte o pão em fatias.",
            "Pique os tomates.",
            "Tempere com azeite e manjericão.",
            "Coloque a mistura sobre o pão e sirva."
        ]
    },

    macarrao: {
        nome: "Macarrão Especial",
        ingredientes: [
            "Macarrão",
            "Molho de tomate",
            "Creme de leite",
            "Alho",
            "Queijo"
        ],
        preparo: [
            "Cozinhe o macarrão.",
            "Refogue o alho.",
            "Adicione o molho e o creme de leite.",
            "Misture com a massa e finalize com queijo."
        ]
    },

    saudavel: {
        nome: "Prato Saudável",
        ingredientes: [
            "Arroz",
            "Frango",
            "Brócolis",
            "Cenoura"
        ],
        preparo: [
            "Cozinhe o arroz.",
            "Prepare o frango.",
            "Cozinhe os legumes.",
            "Monte o prato e sirva."
        ]
    },

    bolo: {
        nome: "Bolo de Chocolate",
        ingredientes: [
            "2 ovos",
            "1 xícara de açúcar",
            "1 xícara de leite",
            "2 xícaras de farinha",
            "Chocolate em pó",
            "Fermento"
        ],
        preparo: [
            "Misture os ovos e o açúcar.",
            "Acrescente o leite e os ingredientes secos.",
            "Coloque em uma forma untada.",
            "Asse a 180°C por aproximadamente 35 minutos."
        ]
    },

    mousse: {
        nome: "Mousse de Morango",
        ingredientes: [
            "1 caixa de leite condensado",
            "1 caixa de creme de leite",
            "1 pacote de gelatina de morango"
        ],
        preparo: [
            "Prepare a gelatina.",
            "Bata todos os ingredientes no liquidificador.",
            "Coloque em uma travessa.",
            "Leve à geladeira até firmar."
        ]
    },

    suco: {
        nome: "Suco Natural",
        ingredientes: [
            "2 laranjas",
            "1 copo de água",
            "Açúcar a gosto",
            "Gelo"
        ],
        preparo: [
            "Esprema as laranjas.",
            "Misture o suco com a água.",
            "Adoce a gosto.",
            "Acrescente gelo e sirva."
        ]
    }
};


// =====================================
// FUNÇÃO PARA MOSTRAR UMA RECEITA
// =====================================

function mostrar(nome) {

    const receita = receitas[nome];

    if (!receita) {
        alert("Receita não encontrada!");
        return;
    }

    const area = document.getElementById("detalhes");

    area.style.display = "block";

    area.innerHTML = `
        <h3>🍴 ${receita.nome}</h3>

        <h4>Ingredientes:</h4>

        <ul>
            ${receita.ingredientes
                .map(item => `<li>${item}</li>`)
                .join("")}
        </ul>

        <h4>Modo de preparo:</h4>

        <ol>
            ${receita.preparo
                .map(item => `<li>${item}</li>`)
                .join("")}
        </ol>

        <button onclick="fecharReceita()">
            Fechar receita
        </button>
    `;

    area.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// =====================================
// FUNÇÃO PARA FECHAR A RECEITA
// =====================================

function fecharReceita() {

    const area = document.getElementById("detalhes");

    area.style.display = "none";

}


// =====================================
// MENSAGEM DE BOAS-VINDAS
// =====================================

window.addEventListener("load", function() {

    console.log(
        "Bem-vindo ao La Casita! Receitas feitas com amor ♥"
    );

});


// =====================================
// NAVEGAÇÃO DO MENU
// =====================================

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function() {

        console.log(
            "Você acessou: " + this.textContent
        );

    });

});
