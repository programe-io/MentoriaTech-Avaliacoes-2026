const CHAVE = "estoqueEletroMoveis";
const LIMITE_BAIXO = 5;

let produtos = JSON.parse(localStorage.getItem(CHAVE)) || [];

// Elementos
const form = document.getElementById("formProduto");
const campoId = document.getElementById("produtoId");
const campoNome = document.getElementById("nome");
const campoCategoria = document.getElementById("categoria");
const campoPreco = document.getElementById("preco");
const campoQuantidade = document.getElementById("quantidade");
const tituloForm = document.getElementById("tituloForm");
const btnCancelar = document.getElementById("btnCancelar");
const corpoTabela = document.getElementById("corpoTabela");
const vazio = document.getElementById("vazio");
const busca = document.getElementById("busca");
const filtroCategoria = document.getElementById("filtroCategoria");

// Utilitários
function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(produtos));
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

// Resumo
function atualizarResumo() {
  const totalUnidades = produtos.reduce((soma, p) => soma + p.quantidade, 0);
  const valorTotal = produtos.reduce((soma, p) => soma + p.preco * p.quantidade, 0);
  const baixo = produtos.filter(p => p.quantidade <= LIMITE_BAIXO).length;

  document.getElementById("totalProdutos").textContent = produtos.length;
  document.getElementById("totalUnidades").textContent = totalUnidades;
  document.getElementById("valorTotal").textContent = formatarMoeda(valorTotal);
  document.getElementById("estoqueBaixo").textContent = baixo;
}

// Listagem
function renderizar() {
  const termo = busca.value.trim().toLowerCase();
  const cat = filtroCategoria.value;

  const filtrados = produtos.filter(p =>
    p.nome.toLowerCase().includes(termo) && (cat === "" || p.categoria === cat)
  );

  corpoTabela.innerHTML = "";
  vazio.hidden = filtrados.length > 0;

  filtrados.forEach(p => {
    const tr = document.createElement("tr");
    const classeQtd = p.quantidade <= LIMITE_BAIXO ? "qtd-baixa" : "";

    tr.innerHTML = `
      <td>${escapar(p.nome)}</td>
      <td>${escapar(p.categoria)}</td>
      <td>${formatarMoeda(p.preco)}</td>
      <td class="${classeQtd}">${p.quantidade}</td>
      <td>
        <div class="mov">
          <input type="number" min="1" value="1" id="mov-${p.id}">
          <button class="btn-entrada" onclick="movimentar(${p.id}, 'entrada')">+</button>
          <button class="btn-saida" onclick="movimentar(${p.id}, 'saida')">−</button>
        </div>
      </td>
      <td>
        <div class="acoes">
          <button class="btn-editar" onclick="editar(${p.id})">Editar</button>
          <button class="btn-excluir" onclick="excluir(${p.id})">Excluir</button>
        </div>
      </td>
    `;
    corpoTabela.appendChild(tr);
  });

  atualizarResumo();
}

// Cadastro / edição
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const dados = {
    nome: campoNome.value.trim(),
    categoria: campoCategoria.value,
    preco: parseFloat(campoPreco.value),
    quantidade: parseInt(campoQuantidade.value, 10)
  };

  if (!dados.nome || isNaN(dados.preco) || isNaN(dados.quantidade)) {
    alert("Preencha todos os campos corretamente.");
    return;
  }

  if (campoId.value) {
    const p = produtos.find(item => item.id === Number(campoId.value));
    Object.assign(p, dados);
  } else {
    produtos.push({ id: Date.now(), ...dados });
  }

  salvar();
  limparFormulario();
  renderizar();
});

function editar(id) {
  const p = produtos.find(item => item.id === id);
  campoId.value = p.id;
  campoNome.value = p.nome;
  campoCategoria.value = p.categoria;
  campoPreco.value = p.preco;
  campoQuantidade.value = p.quantidade;

  tituloForm.textContent = "Editar produto";
  btnCancelar.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function limparFormulario() {
  form.reset();
  campoId.value = "";
  tituloForm.textContent = "Cadastrar produto";
  btnCancelar.hidden = true;
}

btnCancelar.addEventListener("click", limparFormulario);

// Excluir
function excluir(id) {
  if (!confirm("Deseja realmente excluir este produto?")) return;
  produtos = produtos.filter(p => p.id !== id);
  salvar();
  renderizar();
}

// Entrada e saída de estoque
function movimentar(id, tipo) {
  const campo = document.getElementById("mov-" + id);
  const valor = parseInt(campo.value, 10);

  if (isNaN(valor) || valor <= 0) {
    alert("Informe uma quantidade válida.");
    return;
  }

  const p = produtos.find(item => item.id === id);

  if (tipo === "saida" && valor > p.quantidade) {
    alert("Estoque insuficiente para essa saída.");
    return;
  }

  p.quantidade += tipo === "entrada" ? valor : -valor;
  salvar();
  renderizar();
}

// Filtros
busca.addEventListener("input", renderizar);
filtroCategoria.addEventListener("change", renderizar);

// Início
renderizar();