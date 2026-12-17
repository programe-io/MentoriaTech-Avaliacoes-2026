// Produtos da loja
let produtos = [
    {
        nome: "Relógio Masculino",
        categoria: "Relógios",
        descricao: "Design moderno e elegante.",
        imagem: "https://placehold.co/400x300?text=Relogio"
    },
    {
        nome: "Fone Bluetooth",
        categoria: "Eletrônicos",
        descricao: "Som de qualidade e conforto.",
        imagem: "https://placehold.co/400x300?text=Fone"
    },
    {
        nome: "Relógio Digital",
        categoria: "Relógios",
        descricao: "Tecnologia para seu dia a dia.",
        imagem: "https://placehold.co/400x300?text=Digital"
    }
];

// Mostrar produtos
function mostrarProdutos(lista = produtos) {
    const vitrine = document.querySelector(".produtos");

    vitrine.innerHTML = "";

    lista.forEach(produto => {
        vitrine.innerHTML += `
            <div class="produto">
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p>${produto.descricao}</p>
                <button onclick="contato('${produto.nome}')">
                    Tenho interesse
                </button>
            </div>
        `;
    });
}

// Pesquisar produtos
function pesquisarProdutos() {
    const pesquisa = document
        .getElementById("pesquisa")
        .value.toLowerCase();

    const resultado = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(pesquisa) ||
        produto.categoria.toLowerCase().includes(pesquisa)
    );

    mostrarProdutos(resultado);
}

// Demonstrar interesse
function contato(nome) {
    alert("Você demonstrou interesse em " + nome +
    ". Entre em contato com a JCN!");
}

// Iniciar vitrine
mostrarProdutos();