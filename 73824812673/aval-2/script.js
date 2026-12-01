let transacoes = [
  { id: 1, descricao: "Bolsa / Salário", valor: 1500.00, tipo: "receita" },
  { id: 2, descricao: "Conta de Internet", valor: 120.00, tipo: "despesa" }
];

const form = document.getElementById("form-transacao");
const inputDescricao = document.getElementById("descricao");
const inputValor = document.getElementById("valor");
const selectTipo = document.getElementById("tipo");
const listaEl = document.getElementById("lista-transacoes");

const elSaldo = document.getElementById("valor-saldo");
const elReceitas = document.getElementById("valor-receitas");
const elDespesas = document.getElementById("valor-despesas");

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function atualizarPainel() {
  let totalReceitas = 0;
  let totalDespesas = 0;

  transacoes.forEach(item => {
    if (item.tipo === "receita") {
      totalReceitas += item.valor;
    } else {
      totalDespesas += item.valor;
    }
  });

  const saldo = totalReceitas - totalDespesas;

  elReceitas.textContent = formatarMoeda(totalReceitas);
  elDespesas.textContent = formatarMoeda(totalDespesas);
  elSaldo.textContent = formatarMoeda(saldo);
}

function renderizarLista() {
  listaEl.innerHTML = "";

  transacoes.forEach(item => {
    const li = document.createElement("li");
    li.className = `item-transacao ${item.tipo}`;

    const sinal = item.tipo === "receita" ? "+" : "-";

    li.innerHTML = `
      <div class="item-info">
        <strong>${item.descricao}</strong>
        <small>${sinal} ${formatarMoeda(item.valor)}</small>
      </div>
      <button class="btn-remover" onclick="removerTransacao(${item.id})" title="Remover">✕</button>
    `;

    listaEl.appendChild(li);
  });

  atualizarPainel();
}

function removerTransacao(id) {
  transacoes = transacoes.filter(item => item.id !== id);
  renderizarLista();
}

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const descricao = inputDescricao.value.trim();
  const valor = parseFloat(inputValor.value);
  const tipo = selectTipo.value;

  if (!descricao || isNaN(valor) || valor <= 0) return;

  const novaTransacao = {
    id: Date.now(),
    descricao,
    valor,
    tipo
  };

  transacoes.push(novaTransacao);
  form.reset();
  renderizarLista();
});

// Inicializa a aplicação com exemplos
renderizarLista();
