// 1. INICIAR O SISTEMA
function iniciarSistema() {

  // Conectar os campos do HTML
  const campoNome = document.getElementById("nome");
  const campoIdade = document.getElementById("idade");
  const campoAltura = document.getElementById("altura");
  const campoPeso = document.getElementById("peso");

  const botaoCadastrar =
    document.getElementById("btnCadastrar");

  const listaPacientes =
    document.getElementById("listaPacientes");

  // Carregar pacientes salvos
  let pacientes = [];

  try {
    pacientes = JSON.parse(
      localStorage.getItem("pacientes")
    ) || [];
  } catch (erro) {
    pacientes = [];
  }


  // 2. CLASSIFICAR O IMC
  function classificarIMC(imc) {
    if (imc < 18.5) return "Abaixo do peso";
    if (imc < 25) return "Peso normal";
    if (imc < 30) return "Sobrepeso";
    if (imc < 35) return "Obesidade grau I";
    if (imc < 40) return "Obesidade grau II";

    return "Obesidade grau III";
  }


  // 3. SALVAR OS DADOS
  function salvarDados() {
    localStorage.setItem(
      "pacientes",
      JSON.stringify(pacientes)
    );
  }


  // 4. LIMPAR O FORMULÁRIO
  function limparFormulario() {
    campoNome.value = "";
    campoIdade.value = "";
    campoAltura.value = "";
    campoPeso.value = "";
  }


  // 5. MOSTRAR OS PACIENTES
  function mostrarPacientes() {
    listaPacientes.innerHTML = "";

    pacientes.forEach(function(paciente, indice) {
      const linha = document.createElement("tr");

      const valores = [
        paciente.nome,
        paciente.idade,
        paciente.imc,
        paciente.classificacao
      ];

      valores.forEach(function(valor) {
        const coluna = document.createElement("td");
        coluna.textContent = valor;
        linha.appendChild(coluna);
      });

      const colunaAcao = document.createElement("td");
      const botaoExcluir = document.createElement("button");

      botaoExcluir.textContent = "Excluir";
      botaoExcluir.type = "button";

      botaoExcluir.addEventListener("click", function() {
        excluirPaciente(indice);
      });

      colunaAcao.appendChild(botaoExcluir);
      linha.appendChild(colunaAcao);

      listaPacientes.appendChild(linha);
    });
  }


  // 6. CADASTRAR PACIENTE
  function cadastrarPaciente() {
    const nome = campoNome.value.trim();
    const idadeTexto = campoIdade.value;
    const alturaTexto = campoAltura.value;
    const pesoTexto = campoPeso.value;

    if (
      nome === "" ||
      idadeTexto === "" ||
      alturaTexto === "" ||
      pesoTexto === ""
    ) {
      alert("Preencha todos os campos!");
      return;
    }

    const idade = Number(idadeTexto);
    const altura = Number(alturaTexto);
    const peso = Number(pesoTexto);

    if (
      !Number.isFinite(idade) ||
      !Number.isFinite(altura) ||
      !Number.isFinite(peso) ||
      idade <= 0 ||
      altura <= 0 ||
      peso <= 0
    ) {
      alert("Digite valores válidos!");
      return;
    }

    const imc = peso / (altura * altura);

    const paciente = {
      nome: nome,
      idade: idade,
      altura: altura,
      peso: peso,
      imc: imc.toFixed(2),
      classificacao: classificarIMC(imc)
    };

    pacientes.push(paciente);

    salvarDados();
    mostrarPacientes();
    limparFormulario();

    alert("Paciente cadastrado com sucesso!");
  }


  // 7. EXCLUIR PACIENTE
  function excluirPaciente(indice) {
    pacientes.splice(indice, 1);

    salvarDados();
    mostrarPacientes();
  }


  // 8. CONECTAR O BOTÃO AO CADASTRO
  botaoCadastrar.addEventListener(
    "click",
    cadastrarPaciente
  );


  // 9. EXIBIR OS PACIENTES AO ABRIR
  mostrarPacientes();
}


// 10. GARANTIR QUE O HTML ESTEJA CARREGADO
if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    iniciarSistema
  );
} else {
  iniciarSistema();
}