const CHAVE = "estoque-supermercado";

// Atalho para pegar elementos pelo ID
const $ = (id) => document.getElementById(id);

// Formata números como dinheiro brasileiro
const moeda = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

let produtos = carregar();

// Lê os dados salvos ou cria exemplos no primeiro acesso
function carregar() {
  const salvos = localStorage.getItem(CHAVE);
  if (salvos) return JSON.parse(salvos);

  return [
    { id: 1, nome: "Arroz 5kg", categoria: "Mercearia", quantidade: 30, minimo: 10, preco: 27.9 },
    { id: 2, nome: "Leite 1L", categoria: "Laticínios", quantidade: 8, minimo: 20, preco: 5.49 },
    { id: 3, nome: "Detergente", categoria: "Limpeza", quantidade: 45, minimo: 15, preco: 2.79 }
  ];
}

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(produtos));
}

// Cria uma célula da tabela com texto
function criarCelula(texto) {
  const td = document.createElement("td");
  td.textContent = texto;
  return td;
}

// Cria um botão que sabe qual ação fazer e em qual produto
function criarBotao(texto, acao, id, classe = "") {
  const botao = document.createElement("button");
  botao.textContent = texto;
  botao.dataset.acao = acao;
  botao.dataset.id = id;
  botao.className = classe;
  return botao;
}

// Desenha a tabela respeitando os filtros
function renderizar() {
  const busca = $("busca").value.trim().toLowerCase();
  const categoria = $("filtro-categoria").value;
  const somenteBaixo = $("filtro-baixo").checked;

  const filtrados = produtos.filter((p) =>
    p.nome.toLowerCase().includes(busca) &&
    (categoria === "" || p.categoria === categoria) &&
    (!somenteBaixo || p.quantidade <= p.minimo)
  );

  $("lista").innerHTML = "";

  filtrados.forEach((p) => {
    const linha = document.createElement("tr");

    const tdQtd = document.createElement("td");
    const controle = document.createElement("div");
    controle.className = "controle-qtd";
    controle.append(
      criarBotao("−", "saida", p.id, "secundario"),
      p.quantidade,
      criarBotao("+", "entrada", p.id)
    );
    tdQtd.append(controle);

    const tdStatus = document.createElement("td");
    const status = document.createElement("span");
    const baixo = p.quantidade <= p.minimo;
    status.className = baixo ? "status baixo" : "status";
    status.textContent = baixo ? "Repor" : "OK";
    tdStatus.append(status);

    const tdAcoes = document.createElement("td");
    const acoes = document.createElement("div");
    acoes.className = "acoes";
    acoes.append(
      criarBotao("Editar", "editar", p.id),
      criarBotao("Excluir", "excluir", p.id, "excluir")
    );
    tdAcoes.append(acoes);

    linha.append(
      criarCelula(p.nome),
      criarCelula(p.categoria),
      tdQtd,
      criarCelula(moeda(p.preco)),
      tdStatus,
      tdAcoes
    );
    $("lista").append(linha);
  });

  $("vazio").hidden = filtrados.length > 0;
  atualizarResumo();
}

function atualizarResumo() {
  $("total-produtos").textContent = produtos.length;
  $("total-itens").textContent = produtos.reduce((soma, p) => soma + p.quantidade, 0);
  $("total-baixo").textContent = produtos.filter((p) => p.quantidade <= p.minimo).length;
  $("valor-total").textContent = moeda(
    produtos.reduce((soma, p) => soma + p.quantidade * p.preco, 0)
  );
}

function limparFormulario() {
  $("formulario").reset();
  $("produto-id").value = ""; // o reset não limpa campos ocultos
  $("titulo-form").textContent = "Novo produto";
  $("btn-salvar").textContent = "Adicionar";
  $("btn-cancelar").hidden = true;
}

// Cadastro e edição
$("formulario").addEventListener("submit", (evento) => {
  evento.preventDefault(); // impede a página de recarregar

  const id = Number($("produto-id").value);
  const produto = {
    id: id || Date.now(),
    nome: $("nome").value.trim(),
    categoria: $("categoria").value,
    quantidade: Number($("quantidade").value),
    minimo: Number($("minimo").value),
    preco: Number($("preco").value)
  };

  if (!produto.nome) return alert("Digite o nome do produto.");

  if (id) {
    produtos = produtos.map((p) => (p.id === id ? produto : p));
  } else {
    produtos.push(produto);
  }

  salvar();
  limparFormulario();
  renderizar();
});

// Um único evento cuida de todos os botões da tabela
$("lista").addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");
  if (!botao) return;

  const id = Number(botao.dataset.id);
  const produto = produtos.find((p) => p.id === id);
  const acao = botao.dataset.acao;

  if (acao === "entrada") produto.quantidade++;

  if (acao === "saida" && produto.quantidade > 0) produto.quantidade--;

  if (acao === "excluir") {
    if (!confirm(`Excluir "${produto.nome}"?`)) return;
    produtos = produtos.filter((p) => p.id !== id);
    limparFormulario();
  }

  if (acao === "editar") {
    $("produto-id").value = produto.id;
    $("nome").value = produto.nome;
    $("categoria").value = produto.categoria;
    $("quantidade").value = produto.quantidade;
    $("minimo").value = produto.minimo;
    $("preco").value = produto.preco;
    $("titulo-form").textContent = "Editar produto";
    $("btn-salvar").textContent = "Salvar";
    $("btn-cancelar").hidden = false;
    $("formulario").scrollIntoView({ behavior: "smooth" });
    return;
  }

  salvar();
  renderizar();
});

$("btn-cancelar").addEventListener("click", limparFormulario);
$("busca").addEventListener("input", renderizar);
$("filtro-categoria").addEventListener("change", renderizar);
$("filtro-baixo").addEventListener("change", renderizar);

// Copia as categorias do formulário para o filtro
[...$("categoria").options].slice(1).forEach((opcao) => {
  $("filtro-categoria").add(new Option(opcao.text));
});

renderizar();