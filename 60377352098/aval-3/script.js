
let historico = [];

function calcularIMC() {
    let nome = document.getElementById("nome").value.trim();
    let pesoTexto = document.getElementById("peso").value;
    let alturaTexto = document.getElementById("altura").value;

    let peso = Number(pesoTexto);
    let altura = Number(alturaTexto);

    if (
        nome === "" ||
        pesoTexto === "" ||
        alturaTexto === "" ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    let imc = peso / (altura * altura);
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso adequado";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

    let registro = {
        id: Date.now() + Math.random(),
        nome: nome,
        peso: peso,
        altura: altura,
        imc: imc,
        classificacao: classificacao
    };

    historico.push(registro);

    exibirResultado(registro);
    atualizarHistorico();
    atualizarEstatisticas();
}

function exibirResultado(registro) {
    let resultado = document.getElementById("resultado");

    let posicao = Math.max(
        0,
        Math.min(100, ((registro.imc - 15) / 25) * 100)
    );

    resultado.innerHTML = `
        <h2>Resultado do paciente</h2>
        <p>Nome: ${registro.nome}</p>
        <div class="valor-imc">${registro.imc.toFixed(2)}</div>
        <p class="classificacao">${registro.classificacao}</p>

        <div class="barra">
            <div class="marcador" style="left:${posicao}%"></div>
        </div>

        <div class="legenda">
            <span>15</span>
            <span>25</span>
            <span>40</span>
        </div>

        <p>Referência geral para adultos.</p>

        <button class="imprimir" id="btnRelatorioResultado">
            Visualizar relatório
        </button>
    `;

    document.getElementById("btnRelatorioResultado")
        .addEventListener("click", function() {
            gerarRelatorio(registro.id);
        });
}

function atualizarHistorico() {
    let lista = document.getElementById("listaHistorico");
    let busca = document.getElementById("busca")
        .value.trim().toLowerCase();

    lista.innerHTML = "";

    let filtrados = historico.filter(function(registro) {
        return registro.nome.toLowerCase().includes(busca);
    });

    if (filtrados.length === 0) {
        lista.textContent = "Nenhum registro encontrado.";
        return;
    }

    filtrados.forEach(function(registro) {
        let item = document.createElement("div");
        item.className = "registro";

        let texto = document.createElement("p");
        texto.textContent =
            "Paciente: " + registro.nome +
            " | IMC: " + registro.imc.toFixed(2) +
            " | " + registro.classificacao;

        let excluir = document.createElement("button");
        excluir.className = "excluir";
        excluir.textContent = "Excluir registro";

        excluir.addEventListener("click", function() {
            excluirRegistro(registro.id);
        });

        let relatorio = document.createElement("button");
        relatorio.className = "imprimir";
        relatorio.textContent = "Visualizar relatório";

        relatorio.addEventListener("click", function() {
            gerarRelatorio(registro.id);
        });

        item.appendChild(texto);
        item.appendChild(excluir);
        item.appendChild(relatorio);

        lista.appendChild(item);
    });
}

function excluirRegistro(id) {
    if (!confirm("Deseja realmente excluir este registro?")) {
        return;
    }

    historico = historico.filter(function(registro) {
        return registro.id !== id;
    });

    atualizarHistorico();
    atualizarEstatisticas();

    document.getElementById("resultado").innerHTML =
        "<p>Registro excluído. Selecione outro paciente para visualizar.</p>";
}

function atualizarEstatisticas() {
    document.getElementById("totalRegistros").textContent =
        historico.length;

    if (historico.length === 0) {
        document.getElementById("mediaIMC").textContent = "0.00";
        return;
    }

    let soma = 0;

    historico.forEach(function(registro) {
        soma += registro.imc;
    });

    let media = soma / historico.length;

    document.getElementById("mediaIMC").textContent =
        media.toFixed(2);
}

function gerarRelatorio(id) {
    let registro = historico.find(function(item) {
        return item.id === id;
    });

    if (!registro) {
        alert("Registro não encontrado!");
        return;
    }

    let area = document.getElementById("areaRelatorio");

    if (!area) {
        area = document.createElement("div");
        area.id = "areaRelatorio";
        area.className = "resultado";
        document.querySelector(".container").appendChild(area);
    }

    area.innerHTML = `
        <h2>RELATÓRIO DE IMC</h2>
        <hr>
        <p><strong>Paciente:</strong> ${registro.nome}</p>
        <p><strong>Peso:</strong> ${registro.peso} kg</p>
        <p><strong>Altura:</strong> ${registro.altura} m</p>
        <h2>IMC: ${registro.imc.toFixed(2)}</h2>
        <h3>Classificação: ${registro.classificacao}</h3>
        <p>Referência geral para adultos.</p>
        <button id="btnImprimirAgora" class="imprimir">
            Imprimir relatório
        </button>
    `;

    area.scrollIntoView({ behavior: "smooth" });

    document.getElementById("btnImprimirAgora")
        .addEventListener("click", function() {
            window.print();
        });
}

function limparCampos() {
    document.getElementById("nome").value = "";
    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";

    document.getElementById("resultado").innerHTML =
        "<p>Preencha os dados para calcular o IMC.</p>";
}

document.getElementById("btnCalcular")
    .addEventListener("click", calcularIMC);

document.getElementById("btnLimpar")
    .addEventListener("click", limparCampos);

document.getElementById("busca")
    .addEventListener("input", atualizarHistorico);
