
const produtos = [
    {
        nome: "Camiseta Green",
        descricao: "Camiseta temática",
        preco: 79.90,
        imagem: "https://placehold.co/300x200/102515/39ff70?text=Camiseta"
    },
    {
        nome: "Boné Green",
        descricao: "Boné de coleção",
        preco: 59.90,
        imagem: "https://placehold.co/300x200/102515/39ff70?text=Bone"
    },
    {
        nome: "Adesivos",
        descricao: "Kit de adesivos decorativos",
        preco: 19.90,
        imagem: "https://placehold.co/300x200/102515/39ff70?text=Adesivos"
    },
    {
        nome: "Bolsa Green",
        descricao: "Bolsa temática",
        preco: 89.90,
        imagem: "https://placehold.co/300x200/102515/39ff70?text=Bolsa"
    }
];

const lista = document.getElementById("listaProdutos");

produtos.forEach(produto => {
    lista.innerHTML += `
        <div class="card">
            <img src="${produto.imagem}" alt="${produto.nome}">
            <h3>${produto.nome}</h3>
            <p>${produto.descricao}</p>
            <br>
            <button class="botao" onclick="alert('Catálogo demonstrativo')">
                Ver produto
            </button>
        </div>
    `;
});
