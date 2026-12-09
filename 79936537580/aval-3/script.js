
// BANCO DE RECEITAS

const receitas = {

    bolo: {
        nome: "Bolo de Chocolate 🍫",
        ingredientes: [
            "2 xícaras de farinha de trigo",
            "1 xícara de açúcar",
            "1 xícara de chocolate em pó",
            "3 ovos",
            "1 xícara de leite",
            "1/2 xícara de óleo",
            "1 colher de fermento"
        ],
        preparo: "Misture os ovos, açúcar e óleo. Acrescente o leite, a farinha e o chocolate em pó. Misture até ficar homogêneo e adicione o fermento. Coloque em uma forma untada e leve ao forno preaquecido a 180°C por aproximadamente 35 a 40 minutos. Peça ajuda de um adulto ao manusear o forno."
    },

    morango: {
        nome: "Doce de Morango 🍓",
        ingredientes: [
            "1 caixa de morangos",
            "1 lata de leite condensado",
            "1 caixa de creme de leite",
            "1 colher de manteiga"
        ],
        preparo: "Em uma panela, misture o leite condensado e a manteiga. Mexa até engrossar. Desligue o fogo e acrescente o creme de leite. Espere esfriar e coloque os morangos picados. Leve à geladeira antes de servir."
    },

    empadao: {
        nome: "Empadão Caseiro 🥧",
        ingredientes: [
            "3 xícaras de farinha de trigo",
            "150 g de manteiga",
            "1 ovo",
            "Sal a gosto",
            "Recheio de frango desfiado"
        ],
        preparo: "Misture a farinha, a manteiga, o ovo e o sal até formar uma massa. Forre uma forma, acrescente o recheio de frango já preparado e cubra com o restante da massa. Leve ao forno preaquecido a 180°C por aproximadamente 35 minutos."
    },

    brownie: {
        nome: "Brownie de Chocolate 🍫",
        ingredientes: [
            "200 g de chocolate meio amargo",
            "100 g de manteiga",
            "3 ovos",
            "1 xícara de açúcar",
            "1 xícara de farinha de trigo",
            "2 colheres de chocolate em pó"
        ],
        preparo: "Derreta o chocolate com a manteiga. Em outra tigela, misture os ovos e o açúcar. Acrescente o chocolate derretido e depois a farinha e o chocolate em pó. Coloque em uma forma untada e leve ao forno preaquecido a 180°C por aproximadamente 25 a 30 minutos. Peça ajuda de um adulto para utilizar o forno."
    }
};


// ABRIR RECEITAS

function mostrarReceita(tipo) {

    const receita = receitas[tipo];

    document.getElementById("nome-receita").textContent =
        receita.nome;

    const lista = document.getElementById("ingredientes");

    lista.innerHTML = "";

    receita.ingredientes.forEach(function(item) {

        const li = document.createElement("li");

        li.textContent = item;

        lista.appendChild(li);

    });

    document.getElementById("preparo").textContent =
        receita.preparo;

    document.getElementById("modal").style.display = "flex";
}


// FECHAR RECEITA

function fecharReceita() {

    document.getElementById("modal").style.display = "none";

}


// FILTRAR CATEGORIAS

function filtrar(categoria) {

    const cards = document.querySelectorAll(".receita");

    cards.forEach(function(card) {

        if (
            categoria === "todos" ||
            card.dataset.categoria === categoria
        ) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}


// FAVORITAR RECEITAS

function favoritar(botao) {

    botao.classList.toggle("favoritado");

    if (botao.classList.contains("favoritado")) {

        botao.textContent = "♥ Favoritado";

    } else {

        botao.textContent = "♡ Favoritar";

    }

}


// FECHAR MODAL CLICANDO FORA

document.getElementById("modal").addEventListener("click", function(event) {

    if (event.target === this) {

        fecharReceita();

    }

});
