
import {
  carregarProdutos,
  adicionarProduto,
  atualizarProduto,
  excluirProduto
} from "./estoque.js";

const form = document.getElementById("formProduto");
const nomeInput = document.getElementById("nome");
const quantidadeInput = document.getElementById("quantidade");
const precoInput = document.getElementById("preco");
const produtoIdInput = document.getElementById("produtoId");
const btnSalvar = document.getElementById("btnSalvar");
const buscaInput = document.getElementById("busca");
const listaProdutos = document.getElementById("listaProdutos");

const totalProdutos = document.getElementById("totalProdutos");
const totalUnidades = document.getElementById("totalUnidades");
const valorEstoque = document.getElementById("valorEstoque");

const moeda = valor =>
  Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

// Evita que nomes de produtos sejam interpretados como HTML
function escaparHTML(texto) {
  return String(texto).replace(/[&<>"']/g, caractere => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[caractere]));
}

function obterStatus(quantidade) {
  if (quantidade === 0) {
    return { texto: "Esgotado", classe: "esgotado" };
  }

  if (quantidade <= 5) {
    return { texto: "Estoque baixo", classe: "baixo" };
  }

  return { texto: "Normal", classe: "normal" };
}

function renderizar() {
  const produtos = carregarProdutos();
  const termo = buscaInput.value.toLowerCase().trim();

  // Atualiza o resumo
  totalProdutos.textContent = produtos.length;

  totalUnidades.textContent = produtos.reduce(
    (total, produto) => total + produto.quantidade,
    0
  );

  const valorTotal = produtos.reduce(
    (total, produto) =>
      total + produto.quantidade * produto.preco,
    0
  );

  valorEstoque.textContent = moeda(valorTotal);

  // Filtra os produtos
  const filtrados = produtos.filter(produto =>
    produto.nome.toLowerCase().includes(termo)
  );

  // Exibe os produtos
  if (filtrados.length === 0) {
    listaProdutos.innerHTML = `
      <tr>
        <td colspan="5" class="vazio">
          Nenhum produto encontrado.
        </td>
      </tr>
    `;
    return;
  }

  listaProdutos.innerHTML = filtrados.map(produto => {
    const status = obterStatus(produto.quantidade);

    return `
      <tr>
        <td>${escaparHTML(produto.nome)}</td>
        <td>${produto.quantidade}</td>
        <td>${moeda(produto.preco)}</td>
        <td>
          <span class="status ${status.classe}">
            ${status.texto}
          </span>
        </td>
        <td>
          <div class="acoes">
            <button
              class="btn-editar"
              data-acao="editar"
              data-id="${produto.id}"
            >Editar</button>

            <button
              class="btn-excluir"
              data-acao="excluir"
              data-id="${produto.id}"
            >Excluir</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

// Cadastro e edição
form.addEventListener("submit", evento => {
  evento.preventDefault();

  const nome = nomeInput.value.trim();
  const quantidade = Number(quantidadeInput.value);
  const preco = Number(precoInput.value);
  const id = produtoIdInput.value;

  if (
    !nome ||
    quantidade < 0 ||
    preco < 0 ||
    !Number.isFinite(quantidade) ||
    !Number.isFinite(preco)
  ) {
    alert("Confira os dados do produto.");
    return;
  }

  const dados = { nome, quantidade, preco };

  if (id) {
    atualizarProduto(id, dados);
  } else {
    adicionarProduto(dados);
  }

  form.reset();
  produtoIdInput.value = "";
  btnSalvar.textContent = "Cadastrar produto";

  renderizar();
});

// Busca
buscaInput.addEventListener("input", renderizar);

// Editar e excluir
listaProdutos.addEventListener("click", evento => {
  const botao = evento.target.closest("button[data-acao]");

  if (!botao) return;

  const id = botao.dataset.id;
  const acao = botao.dataset.acao;

  if (acao === "excluir") {
    if (confirm("Deseja excluir este produto?")) {
      excluirProduto(id);
      renderizar();
    }
  }

  if (acao === "editar") {
    const produto = carregarProdutos().find(
      item => item.id === id
    );

    if (!produto) return;

    produtoIdInput.value = produto.id;
    nomeInput.value = produto.nome;
    quantidadeInput.value = produto.quantidade;
    precoInput.value = produto.preco;

    btnSalvar.textContent = "Salvar alterações";

    form.scrollIntoView({ behavior: "smooth" });
    nomeInput.focus();
  }
});

// Inicialização
renderizar();
