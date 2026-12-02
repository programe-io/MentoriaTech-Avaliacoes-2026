"use strict";

/* ========= Configuração ========= */
const CHAVE_PRODUTOS = "otica_produtos";
const CHAVE_MOV = "otica_movimentacoes";
const CATEGORIAS = [
  "Armação de grau",
  "Óculos de sol",
  "Lente",
  "Lente de contato",
  "Acessório",
  "Líquido / Limpeza",
  "Estojo",
];

/* ========= Estado ========= */
let produtos = carregar(CHAVE_PRODUTOS);
let movimentacoes = carregar(CHAVE_MOV);

if (produtos.length === 0) {
  produtos = [
    novoProduto("ARM001", "Armação Acetato Redonda", "Armação de grau", "Ray-Ban", 8, 3, 180, 450),
    novoProduto("SOL001", "Óculos de Sol Aviador", "Óculos de sol", "Ray-Ban", 5, 2, 220, 590),
    novoProduto("LEN001", "Lente Multifocal 1.67", "Lente", "Essilor", 2, 4, 150, 480),
    novoProduto("LIQ001", "Spray Limpa-Lentes 60ml", "Líquido / Limpeza", "Visionnaire", 25, 10, 3.5, 12),
  ];
  salvar(CHAVE_PRODUTOS, produtos);
}

/* ========= Elementos ========= */
const $ = (id) => document.getElementById(id);
const tbody = $("tbody");
const dlgProduto = $("dlgProduto");
const dlgMov = $("dlgMov");

/* ========= Utilidades ========= */
function carregar(chave) {
  try {
    return JSON.parse(localStorage.getItem(chave)) || [];
  } catch {
    return [];
  }
}

function salvar(chave, dados) {
  localStorage.setItem(chave, JSON.stringify(dados));
}

function gerarId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function novoProduto(codigo, nome, categoria, marca, qtd, min, custo, venda) {
  return { id: gerarId(), codigo, nome, categoria, marca, qtd, min, custo, venda };
}

function moeda(valor) {
  return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function esc(texto) {
  const d = document.createElement("div");
  d.textContent = texto ?? "";
  return d.innerHTML;
}

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (t.hidden = true), 2500);
}

function mostrarErro(id, msg) {
  const el = $(id);
  el.textContent = msg;
  el.hidden = !msg;
}

/* ========= Renderização ========= */
function render() {
  const termo = $("busca").value.trim().toLowerCase();
  const cat = $("filtroCategoria").value;
  const soBaixo = $("filtroBaixo").checked;

  const lista = produtos.filter((p) => {
    const bate =
      !termo ||
      p.nome.toLowerCase().includes(termo) ||
      p.codigo.toLowerCase().includes(termo) ||
      (p.marca || "").toLowerCase().includes(termo);
    return bate && (!cat || p.categoria === cat) && (!soBaixo || p.qtd <= p.min);
  });

  tbody.innerHTML = lista
    .map((p) => {
      const classe = p.qtd === 0 ? "zerado" : p.qtd <= p.min ? "baixo" : "";
      return `
      <tr>
        <td>${esc(p.codigo)}</td>
        <td>${esc(p.nome)}</td>
        <td>${esc(p.categoria)}</td>
        <td>${esc(p.marca)}</td>
        <td class="num"><span class="badge ${classe}">${p.qtd}</span></td>
        <td class="num">${moeda(p.custo)}</td>
        <td class="num">${moeda(p.venda)}</td>
        <td class="acoes">
          <button class="mini" data-acao="mov" data-id="${p.id}">Movimentar</button>
          <button class="mini" data-acao="editar" data-id="${p.id}">Editar</button>
          <button class="mini perigo" data-acao="excluir" data-id="${p.id}">Excluir</button>
        </td>
      </tr>`;
    })
    .join("");

  $("vazio").hidden = lista.length > 0;
  renderResumo();
  renderHistorico();
}

function renderResumo() {
  $("resTotal").textContent = produtos.length;
  $("resItens").textContent = produtos.reduce((s, p) => s + p.qtd, 0);
  $("resCusto").textContent = moeda(produtos.reduce((s, p) => s + p.qtd * p.custo, 0));
  $("resBaixo").textContent = produtos.filter((p) => p.qtd <= p.min).length;
}

function renderHistorico() {
  const ul = $("listaMov");
  const ultimas = movimentacoes.slice(-8).reverse();
  if (ultimas.length === 0) {
    ul.innerHTML = '<li><small>Nenhuma movimentação registrada.</small></li>';
    return;
  }
  ul.innerHTML = ultimas
    .map(
      (m) => `
    <li>
      <span><span class="${m.tipo}">${m.tipo === "entrada" ? "+" : "−"}${m.qtd}</span>
        ${esc(m.produto)} ${m.obs ? `<small>(${esc(m.obs)})</small>` : ""}</span>
      <small>${new Date(m.data).toLocaleString("pt-BR")}</small>
    </li>`
    )
    .join("");
}

function preencherCategorias() {
  const opcoes = CATEGORIAS.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
  $("pCategoria").innerHTML = opcoes;
  $("filtroCategoria").innerHTML = '<option value="">Todas as categorias</option>' + opcoes;
}

/* ========= Produto: criar / editar ========= */
function abrirProduto(produto) {
  mostrarErro("erroProduto", "");
  $("formProduto").reset();
  $("tituloProduto").textContent = produto ? "Editar produto" : "Novo produto";
  $("pId").value = produto ? produto.id : "";
  if (produto) {
    $("pCodigo").value = produto.codigo;
    $("pNome").value = produto.nome;
    $("pCategoria").value = produto.categoria;
    $("pMarca").value = produto.marca || "";
    $("pQtd").value = produto.qtd;
    $("pMin").value = produto.min;
    $("pCusto").value = produto.custo;
    $("pVenda").value = produto.venda;
  }
  dlgProduto.showModal();
}

$("formProduto").addEventListener("submit", (e) => {
  const id = $("pId").value;
  const codigo = $("pCodigo").value.trim().toUpperCase();
  const dados = {
    codigo,
    nome: $("pNome").value.trim(),
    categoria: $("pCategoria").value,
    marca: $("pMarca").value.trim(),
    qtd: parseInt($("pQtd").value, 10),
    min: parseInt($("pMin").value, 10),
    custo: parseFloat($("pCusto").value),
    venda: parseFloat($("pVenda").value),
  };

  let erro = "";
  if (!dados.codigo || !dados.nome) erro = "Informe código e nome.";
  else if ([dados.qtd, dados.min, dados.custo, dados.venda].some((n) => isNaN(n) || n < 0))
    erro = "Quantidades e preços devem ser números maiores ou iguais a zero.";
  else if (produtos.some((p) => p.codigo === codigo && p.id !== id))
    erro = "Já existe um produto com esse código.";

  if (erro) {
    e.preventDefault(); // mantém o modal aberto
    mostrarErro("erroProduto", erro);
    return;
  }

  if (id) {
    Object.assign(produtos.find((p) => p.id === id), dados);
    toast("Produto atualizado.");
  } else {
    produtos.push({ id: gerarId(), ...dados });
    toast("Produto cadastrado.");
  }
  salvar(CHAVE_PRODUTOS, produtos);
  render();
});

/* ========= Movimentação ========= */
function abrirMov(produto) {
  mostrarErro("erroMov", "");
  $("formMov").reset();
  $("mId").value = produto.id;
  $("tituloMov").textContent = `Movimentar: ${produto.nome} (atual: ${produto.qtd})`;
  dlgMov.showModal();
}

$("formMov").addEventListener("submit", (e) => {
  const produto = produtos.find((p) => p.id === $("mId").value);
  const tipo = $("mTipo").value;
  const qtd = parseInt($("mQtd").value, 10);

  if (!produto || isNaN(qtd) || qtd < 1) {
    e.preventDefault();
    mostrarErro("erroMov", "Informe uma quantidade válida.");
    return;
  }
  if (tipo === "saida" && qtd > produto.qtd) {
    e.preventDefault();
    mostrarErro("erroMov", `Estoque insuficiente (disponível: ${produto.qtd}).`);
    return;
  }

  produto.qtd += tipo === "entrada" ? qtd : -qtd;
  movimentacoes.push({
    tipo,
    qtd,
    produto: `${produto.codigo} - ${produto.nome}`,
    obs: $("mObs").value.trim(),
    data: new Date().toISOString(),
  });
  movimentacoes = movimentacoes.slice(-200);

  salvar(CHAVE_PRODUTOS, produtos);
  salvar(CHAVE_MOV, movimentacoes);
  render();
  toast(tipo === "entrada" ? "Entrada registrada." : "Saída registrada.");
});

/* ========= Excluir ========= */
function excluir(produto) {
  if (!confirm(`Excluir "${produto.nome}"? Esta ação não pode ser desfeita.`)) return;
  produtos = produtos.filter((p) => p.id !== produto.id);
  salvar(CHAVE_PRODUTOS, produtos);
  render();
  toast("Produto excluído.");
}

/* ========= Exportar CSV ========= */
function exportarCSV() {
  const cab = ["Código", "Produto", "Categoria", "Marca", "Quantidade", "Mínimo", "Custo", "Venda"];
  const campo = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const linhas = produtos.map((p) =>
    [p.codigo, p.nome, p.categoria, p.marca, p.qtd, p.min, p.custo, p.venda].map(campo).join(";")
  );
  const csv = "\uFEFF" + [cab.map(campo).join(";"), ...linhas].join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  link.download = "estoque-otica.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

/* ========= Eventos ========= */
$("btnNovo").addEventListener("click", () => abrirProduto(null));
$("btnExportar").addEventListener("click", exportarCSV);
$("busca").addEventListener("input", render);
$("filtroCategoria").addEventListener("change", render);
$("filtroBaixo").addEventListener("change", render);

tbody.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-acao]");
  if (!btn) return;
  const produto = produtos.find((p) => p.id === btn.dataset.id);
  if (!produto) return;
  if (btn.dataset.acao === "editar") abrirProduto(produto);
  if (btn.dataset.acao === "mov") abrirMov(produto);
  if (btn.dataset.acao === "excluir") excluir(produto);
});

document.querySelectorAll("[data-fechar]").forEach((b) =>
  b.addEventListener("click", () => $(b.dataset.fechar).close())
);

/* ========= Início ========= */
preencherCategorias();
render();