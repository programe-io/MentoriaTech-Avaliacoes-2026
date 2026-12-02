const catalogo = [
  { id: 1, nome: "Cadeira Gamer Benjamim Pro", categoria: "Setup", preco: 899.90, estoque: 8 },
  { id: 2, nome: "Teclado Mecânico Compacto", categoria: "Setup", preco: 279.00, estoque: 15 },
  { id: 3, nome: "Fone Headset Sem Fio", categoria: "Áudio", preco: 349.50, estoque: 10 },
  { id: 4, nome: "Microfone de Mesa USB", categoria: "Áudio", preco: 219.90, estoque: 6 },
  { id: 5, nome: "Mousepad Speed XL", categoria: "Acessórios", preco: 89.90, estoque: 25 },
  { id: 6, nome: "Suporte Articulado para Monitor", categoria: "Acessórios", preco: 159.00, estoque: 12 }
];

let carrinho = [];
let categoriaAtiva = "Todos";
let termoBusca = "";

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function mostrarAviso(mensagem, tipo = "sucesso") {
  const aviso = document.getElementById("aviso");
  aviso.textContent = mensagem;
  aviso.className = `aviso ${tipo}`;
}

function buscarProduto(idProduto) {
  return catalogo.find((item) => item.id === idProduto);
}

function adicionarAoCarrinho(idProduto) {
  const produto = buscarProduto(idProduto);
  if (!produto) return;

  const itemExistente = carrinho.find((item) => item.id === idProduto);
  const qtdAtual = itemExistente ? itemExistente.quantidade : 0;

  if (qtdAtual + 1 > produto.estoque) {
    mostrarAviso(`Estoque máximo atingido para "${produto.nome}".`, "erro");
    return;
  }

  if (itemExistente) {
    itemExistente.quantidade += 1;
  } else {
    carrinho.push({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: 1
    });
  }

  mostrarAviso(`"${produto.nome}" adicionado ao carrinho.`, "sucesso");
  renderizarCarrinho();
}

function alterarQuantidadeCarrinho(idProduto, delta) {
  const item = carrinho.find((i) => i.id === idProduto);
  const produto = buscarProduto(idProduto);
  if (!item || !produto) return;

  const novaQtd = item.quantidade + delta;

  if (novaQtd <= 0) {
    removerDoCarrinho(idProduto);
    return;
  }

  if (novaQtd > produto.estoque) {
    mostrarAviso(`Só há ${produto.estoque} unidade(s) de "${produto.nome}" em estoque.`, "erro");
    return;
  }

  item.quantidade = novaQtd;
  renderizarCarrinho();
}

function removerDoCarrinho(idProduto) {
  carrinho = carrinho.filter((item) => item.id !== idProduto);
  renderizarCarrinho();
}

function finalizarCompra() {
  if (carrinho.length === 0) {
    mostrarAviso("Seu carrinho está vazio.", "erro");
    return;
  }

  carrinho.forEach((itemCarrinho) => {
    const produto = buscarProduto(itemCarrinho.id);
    if (produto) {
      produto.estoque -= itemCarrinho.quantidade;
    }
  });

  const totalPago = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
  carrinho = [];

  renderizarVitrine();
  renderizarCarrinho();
  mostrarAviso(`Compra finalizada na Loja do Benjamim! Total: ${formatarMoeda(totalPago)}.`, "sucesso");
}

function renderizarVitrine() {
  const vitrine = document.getElementById("vitrine");

  const filtrados = catalogo.filter((prod) => {
    const bateCategoria = categoriaAtiva === "Todos" || prod.categoria === categoriaAtiva;
    const bateBusca = prod.nome.toLowerCase().includes(termoBusca.toLowerCase().trim());
    return bateCategoria && bateBusca;
  });

  if (filtrados.length === 0) {
    vitrine.innerHTML = `<div class="vazio-vitrine">Nenhum produto encontrado com esse filtro.</div>`;
    return;
  }

  vitrine.innerHTML = filtrados
    .map(
      (prod) => `
      <article class="card-produto">
        <div>
          <span class="tag-categoria">${prod.categoria}</span>
          <h3>${prod.nome}</h3>
          <p class="estoque-info">
            ${prod.estoque > 0 ? `${prod.estoque} em estoque` : "Esgotado"}
          </p>
        </div>
        <div>
          <p class="preco">${formatarMoeda(prod.preco)}</p>
          <button
            class="btn-adicionar"
            type="button"
            ${prod.estoque === 0 ? "disabled" : ""}
            onclick="adicionarAoCarrinho(${prod.id})"
          >
            ${prod.estoque === 0 ? "Sem Estoque" : "Adicionar ao Carrinho"}
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function renderizarCarrinho() {
  const container = document.getElementById("itens-carrinho");
  const contador = document.getElementById("contador-carrinho");
  const totalEl = document.getElementById("valor-total");

  const totalUnidades = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
  const totalReais = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);

  contador.textContent = totalUnidades;
  totalEl.textContent = formatarMoeda(totalReais);

  if (carrinho.length === 0) {
    container.innerHTML = `<p class="estoque-info">Seu carrinho está vazio no momento.</p>`;
    return;
  }

  container.innerHTML = carrinho
    .map(
      (item) => `
      <div class="item-carrinho">
        <div>
          <strong>${item.nome}</strong>
          <p class="estoque-info">${formatarMoeda(item.preco)} cada</p>
        </div>
        <div class="controles-qtd">
          <button class="btn-qtd" type="button" onclick="alterarQuantidadeCarrinho(${item.id}, -1)">-</button>
          <span>${item.quantidade}</span>
          <button class="btn-qtd" type="button" onclick="alterarQuantidadeCarrinho(${item.id}, 1)">+</button>
          <button class="btn-remover" type="button" onclick="removerDoCarrinho(${item.id})">Remover</button>
        </div>
      </div>
    `
    )
    .join("");
}

// Eventos
document.getElementById("campo-busca").addEventListener("input", (e) => {
  termoBusca = e.target.value;
  renderizarVitrine();
});

document.getElementById("lista-categorias").addEventListener("click", (e) => {
  if (!e.target.classList.contains("chip")) return;

  document.querySelectorAll(".chip").forEach((btn) => btn.classList.remove("ativo"));
  e.target.classList.add("ativo");
  categoriaAtiva = e.target.dataset.categoria;
  renderizarVitrine();
});

document.getElementById("btn-abrir-carrinho").addEventListener("click", () => {
  document.getElementById("secao-carrinho").classList.remove("oculto");
});

document.getElementById("btn-fechar-carrinho").addEventListener("click", () => {
  document.getElementById("secao-carrinho").classList.add("oculto");
});

document.getElementById("btn-finalizar").addEventListener("click", finalizarCompra);

// Inicialização
renderizarVitrine();
renderizarCarrinho();