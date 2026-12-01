let registros = [];
let proximoCodigo = 1;

const form = document.getElementById("form-imc");
const inputNome = document.getElementById("nome");
const inputPeso = document.getElementById("peso");
const inputAltura = document.getElementById("altura");
const listaRegistros = document.getElementById("lista-registros");
const mensagem = document.getElementById("mensagem");

function exibirMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = tipo;
}

function classificarIMC(imc) {
  if (imc < 18.5) return "Abaixo do peso";
  if (imc < 25) return "Peso normal";
  if (imc < 30) return "Sobrepeso";
  if (imc < 35) return "Obesidade Grau I";
  if (imc < 40) return "Obesidade Grau II";
  return "Obesidade Grau III";
}

function cadastrarRegistro(nome, peso, altura) {
  if (!nome || nome.trim().length < 3) {
    exibirMensagem("Erro: O nome deve ter no mínimo 3 caracteres.", "erro");
    return;
  }

  if (isNaN(peso) || peso <= 0 || peso > 500) {
    exibirMensagem("Erro: Informe um peso válido (entre 1 e 500 kg).", "erro");
    return;
  }

  if (isNaN(altura) || altura <= 0.5 || altura > 2.5) {
    exibirMensagem("Erro: Informe uma altura válida em metros (ex: 1.75).", "erro");
    return;
  }

  const imcCalculado = peso / (altura * altura);
  const classificacao = classificarIMC(imcCalculado);

  const novoRegistro = {
    codigo: proximoCodigo++,
    nome: nome.trim(),
    peso: peso,
    altura: altura,
    imc: imcCalculado.toFixed(2),
    classificacao: classificacao
  };

  registros.push(novoRegistro);
  exibirMensagem(`IMC de ${novoRegistro.nome} calculado: ${novoRegistro.imc} (${classificacao}).`, "sucesso");
  listarRegistros();
}

function listarRegistros() {
  listaRegistros.innerHTML = "";

  if (registros.length === 0) {
    listaRegistros.innerHTML = `<tr><td colspan="6">Nenhum registro cadastrado.</td></tr>`;
    return;
  }

  registros.forEach((reg) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>#${reg.codigo}</td>
      <td>${reg.nome}</td>
      <td>${reg.peso.toFixed(1)} kg</td>
      <td>${reg.altura.toFixed(2)} m</td>
      <td><strong>${reg.imc}</strong></td>
      <td>${reg.classificacao}</td>
    `;
    listaRegistros.appendChild(tr);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const nome = inputNome.value;
  const peso = parseFloat(inputPeso.value);
  const altura = parseFloat(inputAltura.value);

  cadastrarRegistro(nome, peso, altura);

  inputNome.value = "";
  inputPeso.value = "";
  inputAltura.value = "";
  inputNome.focus();
});

listarRegistros();
