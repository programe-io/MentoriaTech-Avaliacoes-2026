let registros = [];
let idEditando = null;

const form = document.getElementById("formImc");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputPeso = document.getElementById("peso");
const inputAltura = document.getElementById("altura");
const btnSalvar = document.getElementById("btnSalvar");
const btnCancelar = document.getElementById("btnCancelar");
const pErro = document.getElementById("erro");
const tbody = document.getElementById("tabelaCorpo");

// Calcula IMC e retorna texto + classe do selo CSS
function classificarIMC(peso, altura) {
  const imc = peso / (altura * altura);
  let texto = "";
  let classe = "";

  if (imc < 18.5) {
    texto = "Abaixo do peso";
    classe = "abaixo";
  } else if (imc < 25) {
    texto = "Peso normal";
    classe = "normal";
  } else if (imc < 30) {
    texto = "Sobrepeso";
    classe = "sobrepeso";
  } else {
    texto = "Obesidade";
    classe = "obesidade";
  }

  return {
    valor: imc.toFixed(1),
    texto,
    classe
  };
}

// Limpa mensagens e bordas vermelhas (.invalido)
function limparErros() {
  pErro.textContent = "";
  [inputNome, inputIdade, inputPeso, inputAltura].forEach((el) =>
    el.classList.remove("invalido")
  );
}

// Valida os campos do formulário
function validarCampos() {
  limparErros();
  let valido = true;

  const nome = inputNome.value.trim();
  const idade = parseInt(inputIdade.value, 10);
  const peso = parseFloat(inputPeso.value);
  const altura = parseFloat(inputAltura.value);

  if (!nome || nome.length < 2) {
    inputNome.classList.add("invalido");
    valido = false;
  }
  if (isNaN(idade) || idade <= 0 || idade > 130) {
    inputIdade.classList.add("invalido");
    valido = false;
  }
  if (isNaN(peso) || peso <= 0 || peso > 500) {
    inputPeso.classList.add("invalido");
    valido = false;
  }
  if (isNaN(altura) || altura <= 0.3 || altura > 2.6) {
    inputAltura.classList.add("invalido");
    valido = false;
  }

  if (!valido) {
    pErro.textContent = "Preencha todos os campos corretamente (ex: Altura 1.75).";
  }

  return valido ? { nome, idade, peso, altura } : null;
}

// Renderiza a tabela
function renderizarTabela() {
  tbody.innerHTML = "";

  if (registros.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="vazio">Nenhum cálculo registrado ainda.</td>
      </tr>
    `;
    return;
  }

  registros.forEach((item) => {
    const tr = document.createElement("tr");
    if (item.id === idEditando) {
      tr.classList.add("em-edicao");
    }

    tr.innerHTML = `
      <td>${item.nome}</td>
      <td>${item.idade} anos</td>
      <td>${item.peso.toFixed(1)} kg</td>
      <td>${item.altura.toFixed(2)} m</td>
      <td><strong>${item.imc.valor}</strong></td>
      <td><span class="selo ${item.imc.classe}">${item.imc.texto}</span></td>
      <td class="acoes">
        <button type="button" onclick="editarRegistro(${item.id})">Editar</button>
        <button type="button" class="remover" onclick="removerRegistro(${item.id})">Remover</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

// Preenche o formulário para edição
window.editarRegistro = function (id) {
  const item = registros.find((r) => r.id === id);
  if (!item) return;

  limparErros();
  idEditando = id;

  inputNome.value = item.nome;
  inputIdade.value = item.idade;
  inputPeso.value = item.peso;
  inputAltura.value = item.altura;

  btnSalvar.textContent = "Atualizar";
  btnCancelar.hidden = false;
  renderizarTabela();
};

// Remove um item da lista
window.removerRegistro = function (id) {
  registros = registros.filter((r) => r.id !== id);
  if (idEditando === id) cancelarEdicao();
  renderizarTabela();
};

// Cancela o modo de edição
function cancelarEdicao() {
  idEditando = null;
  form.reset();
  limparErros();
  btnSalvar.textContent = "Calcular";
  btnCancelar.hidden = true;
  renderizarTabela();
}

btnCancelar.addEventListener("click", cancelarEdicao);

// Envio do formulário (Novo ou Edição)
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const dados = validarCampos();
  if (!dados) return;

  const imc = classificarIMC(dados.peso, dados.altura);

  if (idEditando !== null) {
    const index = registros.findIndex((r) => r.id === idEditando);
    if (index !== -1) {
      registros[index] = { id: idEditando, ...dados, imc };
    }
    cancelarEdicao();
  } else {
    registros.push({
      id: Date.now(),
      ...dados,
      imc
    });
    form.reset();
    renderizarTabela();
  }
});

// Inicializa tabela vazia
renderizarTabela();
