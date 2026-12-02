/* =========================================
   1. BANCO DE DADOS SIMULADO (PRODUTOS)
   ========================================= */
const produtos = [
  {
    id: 1,
    nome: "Fone Bluetooth Noise Cancelling Pro",
    categoria: "eletronicos",
    preco: 349.90,
    precoAntigo: 499.90,
    desconto: "30% OFF",
    imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80"
  },
  {
    id: 2,
    nome: "Smartwatch Esportivo GPS AMOLED",
    categoria: "eletronicos",
    preco: 589.00,
    precoAntigo: 720.00,
    desconto: "18% OFF",
    imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80"
  },
  {
    id: 3,
    nome: "Tênis Running Ultraleve Masculino",
    categoria: "roupas",
    preco: 279.90,
    precoAntigo: null,
    desconto: null,
    imagem: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80"
  },
  {
    id: 4,
    nome: "Mochila Executiva Impermeável Notebook",
    categoria: "acessorios",
    preco: 189.90,
    precoAntigo: 249.90,
    desconto: "24% OFF",
    imagem: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80"
  },
  {
    id: 5,
    nome: "Cafeteira Expresso Automática Inox",
    categoria: "casa",
    preco: 849.00,
    precoAntigo: 999.00,
    desconto: "15% OFF",
    imagem: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&q=80"
  },
  {
    id: 6,
    nome: "Óculos de Sol Polarizado Clássico",
    categoria: "acessorios",
    preco: 149.90,
    precoAntigo: null,
    desconto: null,
    imagem: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80"
  }
];

/* =========================================
   2. ESTADO DA APLICAÇÃO
   ========================================= */
let carrinho = JSON.parse(localStorage.getItem("novastore_carrinho")) || [];
let categoriaAtual = "todos";
let termoBusca = "";
const META_FRETE_GRATIS = 299.00;

/* =========================================
   3. UTILITÁRIOS
   ========================================= */
const formatarMoeda = (valor) => {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
};

const salvarCarrinho = () => {
  localStorage.setItem("novastore_carrinho", JSON.stringify(carrinho));
};

/* =========================================
   4. RENDERIZAÇÃO DO CATÁLOGO E FILTROS
   ========================================= */
function renderizarProdutos() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  const filtrados = produtos.filter((produto) => {
    const bateCategoria =
      categoriaAtual === "todos" || produto.categoria === categoriaAtual;
    const bateBusca = produto.nome
      .toLowerCase()
      .includes(termoBusca.toLowerCase());
    return bateCategoria && bateBusca;
  });

  if (filtrados.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align