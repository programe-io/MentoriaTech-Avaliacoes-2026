const formConta = document.getElementById("form-conta");
const inputValor = document.getElementById("valor-conta");
const selectGorjeta = document.getElementById("percentual-gorjeta");
const inputPessoas = document.getElementById("qtd-pessoas");
const btnLimpar = document.getElementById("btn-limpar");

const elGorjeta = document.getElementById("valor-gorjeta");
const elTotal = document.getElementById("valor-total");
const elPessoa = document.getElementById("valor-pessoa");

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function calcularConta() {
  const conta = parseFloat(inputValor.value) || 0;
  const percentual = parseFloat(selectGorjeta.value) || 0;
  const pessoas = Math.max(1, parseInt(inputPessoas.value, 10) || 1);

  const gorjeta = conta * (percentual / 100);
  const total = conta + gorjeta;
  const porPessoa = total / pessoas;

  elGorjeta.textContent = formatarMoeda(gorjeta);
  elTotal.textContent = formatarMoeda(total);
  elPessoa.textContent = formatarMoeda(porPessoa);
}

formConta.addEventListener("submit", (event) => {
  event.preventDefault();
  calcularConta();
});

btnLimpar.addEventListener("click", () => {
  formConta.reset();
  selectGorjeta.value = "10";
  inputPessoas.value = "1";
  calcularConta();
});

calcularConta();