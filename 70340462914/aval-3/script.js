const form = document.getElementById('form-imc');
const tbody = document.getElementById('lista-pessoas');

// Carrega dados salvos ou inicia com o exemplo da imagem
let pessoas = JSON.parse(localStorage.getItem('pessoas_imc')) || [
  {
    id: 1,
    nome: 'Francisco',
    idade: 30,
    altura: 1.70,
    peso: 65.0
  }
];

function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function obterClassificacao(imc) {
  if (imc < 18.5) {
    return { texto: 'Abaixo do peso', classe: 'badge-baixo' };
  } else if (imc < 25) {
    return { texto: 'Peso normal', classe: 'badge-normal' };
  } else if (imc < 30) {
    return { texto: 'Sobrepeso', classe: 'badge-sobrepeso' };
  } else if (imc < 35) {
    return { texto: 'Obesidade Grau I', classe: 'badge-obesidade' };
  } else if (imc < 40) {
    return { texto: 'Obesidade Grau II', classe: 'badge-obesidade' };
  } else {
    return { texto: 'Obesidade Grau III', classe: 'badge-obesidade' };
  }
}

function formatarNumero(valor, casasDecimais) {
  return valor.toFixed(casasDecimais).replace('.', ',');
}

function salvarNoStorage() {
  localStorage.setItem('pessoas_imc', JSON.stringify(pessoas));
}

function renderizarTabela() {
  tbody.innerHTML = '';

  pessoas.forEach((pessoa) => {
    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = obterClassificacao(imc);

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${pessoa.nome}</td>
      <td>${pessoa.idade}</td>
      <td>${formatarNumero(pessoa.altura, 2)} m</td>
      <td>${formatarNumero(pessoa.peso, 1)} kg</td>
      <td>${formatarNumero(imc, 1)}</td>
      <td><span class="badge ${classificacao.classe}">${classificacao.texto}</span></td>
      <td>
        <button class="btn-excluir" onclick="removerPessoa(${pessoa.id})">Excluir</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const idade = parseInt(document.getElementById('idade').value);
  const altura = parseFloat(document.getElementById('altura').value);
  const peso = parseFloat(document.getElementById('peso').value);

  if (!nome || isNaN(idade) || isNaN(altura) || isNaN(peso)) return;

  const novaPessoa = {
    id: Date.now(),
    nome,
    idade,
    altura,
    peso
  };

  pessoas.push(novaPessoa);
  salvarNoStorage();
  renderizarTabela();
  form.reset();
});

function removerPessoa(id) {
  pessoas = pessoas.filter((pessoa) => pessoa.id !== id);
  salvarNoStorage();
  renderizarTabela();
}

// Inicializa a tabela ao abrir a página
renderizarTabela();