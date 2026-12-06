var historico = [];

function normalizarNumero(valor) {
  return parseFloat(String(valor).trim().replace(",", "."));
}

function classificarIMC(imc) {
  if (imc < 18.5) {
    return {
      categoria: "Abaixo do peso",
      cor: "#0284c7",
      fundo: "#f0f9ff",
      orientacao: "Índice abaixo da faixa de referência para adultos. Recomenda-se avaliação nutricional."
    };
  }
  if (imc < 25) {
    return {
      categoria: "Peso normal",
      cor: "#16a34a",
      fundo: "#f0fdf4",
      orientacao: "Índice dentro da faixa considerada saudável para adultos, associada a menor risco metabólico."
    };
  }
  if (imc < 30) {
    return {
      categoria: "Sobrepeso",
      cor: "#d97706",
      fundo: "#fffbeb",
      orientacao: "Índice acima da faixa ideal. Ajustes na alimentação e atividade física ajudam a prevenir progressão."
    };
  }
  if (imc < 35) {
    return {
      categoria: "Obesidade Grau I",
      cor: "#ea580c",
      fundo: "#fff7ed",
      orientacao: "Indica obesidade inicial. Recomenda-se acompanhamento médico e nutricional."
    };
  }
  if (imc < 40) {
    return {
      categoria: "Obesidade Grau II",
      cor: "#dc2626",
      fundo: "#fef2f2",
      orientacao: "Indica obesidade moderada. Acompanhamento multiprofissional é fortemente indicado."
    };
  }
  return {
    categoria: "Obesidade Grau III",
    cor: "#991b1b",
    fundo: "#fef2f2",
    orientacao: "Indica obesidade grave. Requer acompanhamento médico especializado."
  };
}

function calcularIMC() {
  var nome = document.getElementById("nome").value.trim();
  var peso = normalizarNumero(document.getElementById("peso").value);
  var altura = normalizarNumero(document.getElementById("altura").value);
  var resultadoSecao = document.getElementById("resultado");

  if (altura > 3) {
    altura = altura / 100;
  }

  resultadoSecao.style.display = "block";

  if (!nome || isNaN(peso) || isNaN(altura) || peso < 2 || peso > 500 || altura < 0.4 || altura > 2.6) {
    resultadoSecao.style.borderLeftColor = "#dc2626";
    resultadoSecao.style.backgroundColor = "#fef2f2";
    resultadoSecao.innerHTML = "<p><strong>Dados inválidos:</strong> preencha o nome, peso (ex: 70) e altura (ex: 1.75 ou 175).</p>";
    return;
  }

  var imc = peso / (altura * altura);
  var imcFormatado = imc.toFixed(2);
  var analise = classificarIMC(imc);

  var pesoMinIdeal = (18.5 * altura * altura).toFixed(1);
  var pesoMaxIdeal = (24.9 * altura * altura).toFixed(1);

  resultadoSecao.style.borderLeftColor = analise.cor;
  resultadoSecao.style.backgroundColor = analise.fundo;

  resultadoSecao.innerHTML =
    '<div class="resultado-cabecalho">' +
      '<h2>' + nome + '</h2>' +
      '<span class="badge" style="background:' + analise.cor + '">' + analise.categoria + '</span>' +
    '</div>' +
    '<div class="imc-numero" style="color:' + analise.cor + '">' +
      imcFormatado + ' <span>kg/m²</span>' +
    '</div>' +
    '<div class="detalhes">' +
      '<p><strong>Medidas:</strong> ' + peso.toFixed(1) + ' kg e ' + altura.toFixed(2) + ' m</p>' +
      '<p><strong>Peso saudável estimado:</strong> ' + pesoMinIdeal + ' kg a ' + pesoMaxIdeal + ' kg</p>' +
      '<p><strong>Avaliação:</strong> ' + analise.orientacao + '</p>' +
    '</div>' +
    '<p class="aviso">Nota: O IMC é um indicador inicial para adultos e não substitui avaliação clínica.</p>';

  historico.unshift({
    nome: nome,
    peso: peso.toFixed(1),
    altura: altura.toFixed(2),
    imc: imcFormatado,
    categoria: analise.categoria,
    cor: analise.cor
  });

  if (historico.length > 5) {
    historico.pop();
  }

  atualizarHistorico();
}

function atualizarHistorico() {
  var historicoSecao = document.getElementById("historicoSecao");
  var listaHistorico = document.getElementById("listaHistorico");

  if (historico.length === 0) {
    historicoSecao.style.display = "none";
    return;
  }

  historicoSecao.style.display = "block";
  var html = "";

  for (var i = 0; i < historico.length; i++) {
    var item = historico[i];
    html +=
      '<li>' +
        '<div><strong>' + item.nome + '</strong><br><span style="color:#64748b">' + item.peso + ' kg • ' + item.altura + ' m</span></div>' +
        '<div style="text-align:right"><strong style="color:' + item.cor + '">' + item.imc + '</strong><br><span style="font-size:0.78rem;color:#475569">' + item.categoria + '</span></div>' +
      '</li>';
  }

  listaHistorico.innerHTML = html;
}

function limparCampos() {
  document.getElementById("nome").value = "";
  document.getElementById("peso").value = "";
  document.getElementById("altura").value = "";
  document.getElementById("resultado").style.display = "none";
  document.getElementById("nome").focus();
}

function limparHistorico() {
  historico = [];
  atualizarHistorico();
}