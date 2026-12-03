
const form = document.getElementById("imcForm");

const nome = document.getElementById("nome");
const peso = document.getElementById("peso");
const altura = document.getElementById("altura");

const emptyState = document.getElementById("emptyState");
const resultContent = document.getElementById("resultContent");

const resultName = document.getElementById("resultName");
const resultValue = document.getElementById("resultValue");
const resultWeight = document.getElementById("resultWeight");
const resultHeight = document.getElementById("resultHeight");
const resultInfo = document.getElementById("resultInfo");

const historyList = document.getElementById("historyList");
const historyCount = document.getElementById("historyCount");

let historico = [];
let ultimoResultado = null;

function formatar(numero) {
    return numero.toFixed(2).replace(".", ",");
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nomePaciente = nome.value.trim();
    const pesoPaciente = Number(peso.value);
    const alturaPaciente = Number(altura.value);

    if (!nomePaciente) {
        alert("Digite o nome do paciente.");
        nome.focus();
        return;
    }

    if (!peso.value || !Number.isFinite(pesoPaciente) ||
        pesoPaciente <= 0 || pesoPaciente > 500) {
        alert("Informe um peso válido.");
        peso.focus();
        return;
    }

    if (!altura.value || !Number.isFinite(alturaPaciente) ||
        alturaPaciente < 0.5 || alturaPaciente > 2.7) {
        alert("Informe uma altura válida em metros. Exemplo: 1.65.");
        altura.focus();
        return;
    }

    // Cálculo do IMC
    const imc = pesoPaciente / (alturaPaciente * alturaPaciente);

    const registro = {
        nome: nomePaciente,
        peso: pesoPaciente,
        altura: alturaPaciente,
        imc: imc,
        data: new Date()
    };

    ultimoResultado = registro;

    // Exibição dos resultados
    resultName.textContent = nomePaciente;
    resultValue.textContent = formatar(imc);
    resultWeight.textContent = formatar(pesoPaciente) + " kg";
    resultHeight.textContent = formatar(alturaPaciente) + " m";

    resultInfo.textContent =
        `O IMC calculado foi ${formatar(imc)} kg/m². 
        O resultado relaciona o peso e a altura do paciente.
        Para uma interpretação adequada, é necessário considerar
        a idade e o sexo, especialmente em crianças e adolescentes.`;

    emptyState.classList.add("hidden");
    resultContent.classList.remove("hidden");

    // Adiciona ao histórico
    historico.unshift(registro);

    if (historico.length > 10) {
        historico.pop();
    }

    atualizarHistorico();
});

function atualizarHistorico() {
    historyList.innerHTML = "";

    historyCount.textContent =
        historico.length + (historico.length === 1 ? " registro" : " registros");

    if (historico.length === 0) {
        historyList.innerHTML =
            '<p class="history-empty">Nenhum registro realizado até o momento.</p>';
        return;
    }

    historico.forEach(function(item) {
        const elemento = document.createElement("div");
        elemento.className = "history-item";

        const detalhes = document.createElement("div");

        const nomePaciente = document.createElement("strong");
        nomePaciente.textContent = item.nome;

        const data = document.createElement("small");
        data.textContent = item.data.toLocaleString("pt-BR");

        detalhes.append(nomePaciente, data);

        const valor = document.createElement("div");
        valor.className = "history-value";
        valor.textContent = formatar(item.imc);

        elemento.append(detalhes, valor);

        historyList.appendChild(elemento);
    });
}

// Limpar campos
form.addEventListener("reset", function() {
    setTimeout(function() {
        nome.focus();
    }, 0);
});

// Copiar resultado
document.getElementById("copyBtn").addEventListener("click", async function() {
    if (!ultimoResultado) return;

    const texto =
`CONTROLE DE IMC
Paciente: ${ultimoResultado.nome}
Peso: ${formatar(ultimoResultado.peso)} kg
Altura: ${formatar(ultimoResultado.altura)} m
IMC: ${formatar(ultimoResultado.imc)} kg/m²`;

    try {
        await navigator.clipboard.writeText(texto);
        alert("Resultado copiado com sucesso!");
    } catch {
        alert("Não foi possível copiar automaticamente.");
    }
});

// Imprimir resultado
document.getElementById("printBtn").addEventListener("click", function() {
    if (!ultimoResultado) return;
    window.print();
});

// Limpar histórico
document.getElementById("clearHistory").addEventListener("click", function() {
    if (historico.length === 0) {
        alert("O histórico já está vazio.");
        return;
    }

    const confirmar = confirm("Deseja realmente apagar todo o histórico?");

    if (confirmar) {
        historico = [];
        atualizarHistorico();
    }
});
