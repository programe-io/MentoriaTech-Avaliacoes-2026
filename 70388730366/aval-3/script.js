document.addEventListener("DOMContentLoaded", function () {
  // ==========================================================================
  // CONSTANTES E ELEMENTOS DO DOM
  // ==========================================================================
  const CHAVE_STORAGE = "ficha_anamnese_pacientes_v1";

  const formPaciente = document.getElementById("form-paciente");
  const tabelaPacientes = document.getElementById("tabela-pacientes");
  const divMensagensErro = document.getElementById("mensagens-erro");
  const btnLimparDados = document.getElementById("btn-limpar-dados");

  let pacientes = [];
  let proximoCodigo = 1;

  // ==========================================================================
  // CÁLCULO, CLASSIFICAÇÃO E FORMATAÇÃO (3, 4 e 5)
  // ==========================================================================
  function calcularIMC(peso, altura) {
    return peso / (altura * altura);
  }

  function classificarIMC(imc) {
    if (imc < 18.5) return "Abaixo do peso";
    if (imc < 25.0) return "Peso normal";
    if (imc < 30.0) return "Sobrepeso";
    if (imc < 35.0) return "Obesidade Grau I";
    if (imc < 40.0) return "Obesidade Grau II";
    return "Obesidade Grau III";
  }

  function obterClasseBadge(classificacao) {
    if (classificacao === "Peso normal") return "badge-normal";
    if (classificacao === "Abaixo do peso" || classificacao === "Sobrepeso") {
      return "badge-alerta";
    }
    return "badge-perigo";
  }

  function formatarPeso(peso) {
    return `${peso.toFixed(1).replace(".", ",")} kg`;
  }

  function formatarAltura(altura) {
    return `${altura.toFixed(2).replace(".", ",")} m`;
  }

  function formatarIMC(imc) {
    return imc.toFixed(2).replace(".", ",");
  }

  // ==========================================================================
  // CRIAÇÃO DE LINHA E RENDERIZAÇÃO DA TABELA (2, 4 e 5)
  // ==========================================================================
  function criarCelula(texto, negrito = false) {
    const td = document.createElement("td");
    if (negrito) {
      const strong = document.createElement("strong");
      strong.textContent = texto;
      td.appendChild(strong);
    } else {
      td.textContent = texto;
    }
    return td;
  }

  function criarLinha(pessoa) {
    const tr = document.createElement("tr");

    // Constantes exigidas na etapa 2
    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);
    const classeBadge = obterClasseBadge(classificacao);

    tr.appendChild(criarCelula(`#${String(pessoa.codigo).padStart(3, "0")}`));
    tr.appendChild(criarCelula(pessoa.nome, true));
    tr.appendChild(criarCelula(`${pessoa.idade} anos`));
    tr.appendChild(criarCelula(formatarPeso(pessoa.peso)));
    tr.appendChild(criarCelula(formatarAltura(pessoa.altura)));
    tr.appendChild(criarCelula(formatarIMC(imc), true));

    const tdClassificacao = document.createElement("td");
    const spanBadge = document.createElement("span");
    spanBadge.className = `badge ${classeBadge}`;
    spanBadge.textContent = classificacao;
    tdClassificacao.appendChild(spanBadge);
    tr.appendChild(tdClassificacao);

    return tr;
  }

  function render() {
    tabelaPacientes.innerHTML = "";

    if (pacientes.length === 0) {
      const trVazia = document.createElement("tr");
      const tdVazia = document.createElement("td");
      tdVazia.colSpan = 7;
      tdVazia.className = "linha-vazia";
      tdVazia.textContent = "Nenhum paciente cadastrado ainda.";
      trVazia.appendChild(tdVazia);
      tabelaPacientes.appendChild(trVazia);
      return;
    }

    pacientes.forEach(function (pessoa) {
      const linha = criarLinha(pessoa);
      tabelaPacientes.appendChild(linha);
    });
  }

  // ==========================================================================
  // CAPTURA DOS DADOS DO FORMULÁRIO (6)
  // ==========================================================================
  function converterNumeroDecimal(valorTexto) {
    if (!valorTexto) return NaN;
    const normalizado = valorTexto.trim().replace(",", ".");
    return Number(normalizado);
  }

  function obterDadosFormulario() {
    const nome = document.getElementById("nome").value.trim();
    const idadeTexto = document.getElementById("idade").value.trim();
    const pesoTexto = document.getElementById("peso").value;
    const alturaTexto = document.getElementById("altura").value;

    return {
      nome: nome,
      idade: /^\d+$/.test(idadeTexto) ? parseInt(idadeTexto, 10) : NaN,
      peso: converterNumeroDecimal(pesoTexto),
      altura: converterNumeroDecimal(alturaTexto)
    };
  }

  // ==========================================================================
  // VALIDAÇÃO E MENSAGENS DE ERRO (9 e 10)
  // ==========================================================================
  function validarDados(dados) {
    const erros = [];

    if (!dados.nome || dados.nome.length < 2) {
      erros.push("O nome deve conter pelo menos 2 caracteres.");
    }

    if (!Number.isInteger(dados.idade) || dados.idade < 1 || dados.idade > 130) {
      erros.push("Informe uma idade válida (número inteiro entre 1 e 130 anos).");
    }

    if (!Number.isFinite(dados.peso) || dados.peso <= 0 || dados.peso > 500) {
      erros.push("Informe um peso válido em kg (ex: 68,5).");
    }

    if (!Number.isFinite(dados.altura) || dados.altura < 0.4 || dados.altura > 2.6) {
      erros.push("Informe uma altura válida em metros (ex: 1,65).");
    }

    return erros;
  }

  function exibirErros(erros) {
    divMensagensErro.innerHTML = "";
    const ul = document.createElement("ul");

    erros.forEach(function (erro) {
      const li = document.createElement("li");
      li.textContent = erro;
      ul.appendChild(li);
    });

    divMensagensErro.appendChild(ul);
    divMensagensErro.classList.remove("oculto");
  }

  function limparErros() {
    divMensagensErro.innerHTML = "";
    divMensagensErro.classList.add("oculto");
  }

  // ==========================================================================
  // ARMAZENAMENTO, CARREGAMENTO E CONTADOR DE CÓDIGO (12, 13 e 14)
  // ==========================================================================
  function salvarNoStorage() {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(pacientes));
  }

  function atualizarContadorCodigo() {
    if (pacientes.length === 0) {
      proximoCodigo = 1;
      return;
    }

    const maiorCodigo = pacientes.reduce(function (maior, pessoa) {
      return pessoa.codigo > maior ? pessoa.codigo : maior;
    }, 0);

    proximoCodigo = maiorCodigo + 1;
  }

  function carregarDoStorage() {
    try {
      const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);
      if (!dadosSalvos) return;

      const lista = JSON.parse(dadosSalvos);
      if (Array.isArray(lista)) {
        pacientes = lista;
        atualizarContadorCodigo();
      }
    } catch (erro) {
      pacientes = [];
      proximoCodigo = 1;
      localStorage.removeItem(CHAVE_STORAGE);
    }
  }

  // ==========================================================================
  // ADIÇÃO DE PESSOA E EVENTOS DE INTEGRAÇÃO (7, 8, 11 e 15)
  // ==========================================================================
  function adicionarPessoa(dados) {
    const novaPessoa = {
      codigo: proximoCodigo,
      nome: dados.nome,
      idade: dados.idade,
      peso: dados.peso,
      altura: dados.altura
    };

    pacientes.push(novaPessoa);
    proximoCodigo += 1;

    salvarNoStorage();
    render();
  }

  formPaciente.addEventListener("submit", function (evento) {
    evento.preventDefault();
    limparErros();

    const dados = obterDadosFormulario();
    const erros = validarDados(dados);

    if (erros.length > 0) {
      exibirErros(erros);
      return;
    }

    adicionarPessoa(dados);
    formPaciente.reset();
    document.getElementById("nome").focus();
  });

  btnLimparDados.addEventListener("click", function () {
    if (pacientes.length === 0) return;

    const confirmou = window.confirm("Deseja realmente apagar todos os registros salvos?");
    if (confirmou) {
      pacientes = [];
      localStorage.removeItem(CHAVE_STORAGE);
      atualizarContadorCodigo();
      limparErros();
      render();
    }
  });

  // Inicialização
  carregarDoStorage();
  render();
});