const produtos = [
  {
    id: 1,
    nome: "Tênis Nike Air",
    categoria: "Tênis",
    preco: 299.90,
    imagem: "https://placehold.co/400x300?text=Nike+Air"
  },
  {
    id: 2,
    nome: "Tênis Casual",
    categoria: "Casual",
    preco: 189.90,
    imagem: "https://placehold.co/400x300?text=Casual"
  },
  {
    id: 3,
    nome: "Sapato Social",
    categoria: "Social",
    preco: 249.90,
    imagem: "https://placehold.co/400x300?text=Social"
  },
  {
    id: 4,
    nome: "Tênis Esportivo",
    categoria: "Esportivo",
    preco: 219.90,
    imagem: "https://placehold.co/400x300?text=Esportivo"
  },
  {
    id: 5,
    nome: "Tênis Branco",
    categoria: "Tênis",
    preco: 159.90,
    imagem: "https://placehold.co/400x300?text=Branco"
  },
  {
    id: 6,
    nome: "Sapato Casual",
    categoria: "Casual",
    preco: 199.90,
    imagem: "https://placehold.co/400x300?text=Sapato"
  }
];

let carrinho = [];
let categoriaAtual = "Todos";

const app = document.querySelector("#app");

// ESTRUTURA DA LOJA
function iniciarLoja() {
  app.innerHTML = `
    <header>
      <div class="logo">URBAN SHOES</div>

      <nav>
        <a href="#inicio">Início</a>
        <a href="#produtos">Produtos</a>
        <a href="#carrinho">Carrinho 🛒</a>
      </nav>
    </header>

    <section class="banner" id="inicio">
      <h1>SEU ESTILO COMEÇA AQUI</h1>
      <p>Encontre o sapato perfeito para você.</p>

      <button onclick="document.querySelector('#produtos').scrollIntoView()">
        Comprar agora
      </button>
    </section>

    <main class="container" id="produtos">
      <h2>Nossos produtos</h2>

      <div class="categorias" id="categorias">
      </div>

      <div class="grade" id="grade">
      </div>

      <section class="carrinho" id="carrinho">
        <h2>🛒 Meu carrinho</h2>

        <div id="itens"></div>

        <div class="total">
          Total: R$ <span id="total">0.00</span>
        </div>
      </section>
    </main>

    <footer>
      Urban Shoes - Todos os direitos reservados.
    </footer>
  `;

  mostrarCategorias();
  mostrarProdutos();
  atualizarCarrinho();
}

// CATEGORIAS
function mostrarCategorias() {
  const categorias = [
    "Todos",
    "Tênis",
    "Casual",
    "Social",
    "Esportivo"
  ];

  document.querySelector("#categorias").innerHTML =
    categorias.map(cat => `
      <button
        class="${categoriaAtual === cat ? 'ativa' : ''}"
        onclick="filtrar('${cat}')">
        ${cat}
      </button>
    `).join("");
}

// FILTRAR PRODUTOS
function filtrar(categoria) {
  categoriaAtual = categoria;

  mostrarCategorias();
  mostrarProdutos();
}

// MOSTRAR PRODUTOS
function mostrarProdutos() {
  const grade = document.querySelector("#grade");

  const lista = categoriaAtual === "Todos"
    ? produtos
    : produtos.filter(p => p.categoria === categoriaAtual);

  grade.innerHTML = lista.map(produto => `
    <div class="produto">

      <img src="${produto.imagem}" alt="${produto.nome}">

      <h3>${produto.nome}</h3>

      <p>${produto.categoria}</p>

      <div class="preco">
        R$ ${produto.preco.toFixed(2)}
      </div>

      <select id="tamanho-${produto.id}">
        <option value="">Escolha o tamanho</option>
        ${[35,36,37,38,39,40,41,42,43,44].map(t => `
          <option value="${t}">${t}</option>
        `).join("")}
      </select>

      <button onclick="adicionar(${produto.id})">
        Adicionar ao carrinho
      </button>

    </div>
  `).join("");
}

// ADICIONAR AO CARRINHO
function adicionar(id) {
  const produto = produtos.find(p => p.id === id);

  const tamanho = document.querySelector(
    `#tamanho-${id}`
  ).value;

  if (!tamanho) {
    alert("Escolha um tamanho!");
    return;
  }

  const existente = carrinho.find(
    p => p.id === id && p.tamanho === tamanho
  );

  if (existente) {
    existente.quantidade++;
  } else {
    carrinho.push({
      ...produto,
      tamanho,
      quantidade: 1
    });
  }

  atualizarCarrinho();
}

// REMOVER PRODUTO
function remover(id, tamanho) {
  carrinho = carrinho.filter(
    p => !(p.id === id && p.tamanho === tamanho)
  );

  atualizarCarrinho();
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
  const itens = document.querySelector("#itens");
  const totalElemento = document.querySelector("#total");

  if (!itens || !totalElemento) return;

  let total = 0;

  if (carrinho.length === 0) {
    itens.innerHTML = "<p>Seu carrinho está vazio.</p>";
  } else {
    itens.innerHTML = carrinho.map(p => {
      const subtotal = p.preco * p.quantidade;

      total += subtotal;

      return `
        <div class="item">
          <span>
            ${p.nome} | Tam. ${p.tamanho}
            | ${p.quantidade}x
            | R$ ${subtotal.toFixed(2)}
          </span>

          <button onclick="remover(${p.id}, '${p.tamanho}')">
            Remover
          </button>
        </div>
      `;
    }).join("");
  }

  totalElemento.textContent = total.toFixed(2);
}

// INICIALIZAR
iniciarLoja();