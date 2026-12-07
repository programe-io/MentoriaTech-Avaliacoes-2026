// ELEMENTOS
const formulario = document.getElementById("formulario");

const nome = document.getElementById("nome");
const peso = document.getElementById("peso");
const altura = document.getElementById("altura");

const resultadoVazio = document.getElementById("resultado-vazio");
const resultadoConteudo = document.getElementById("resultado-conteudo");

const listaRegistros = document.getElementById("lista-registros");
const contador = document.getElementById("contador");

const botaoCopiar = document.getElementById("copiar");
const botaoImprimir = document.getElementById("imprimir");
const botaoLimparHistorico = document.getElementById("limpar-historico");

let historico = [];

let ultimoResultado = null;


// CALCULAR IMC
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nomePaciente = nome.value.trim();
    const pesoPaciente = Number(peso.value);
    const alturaPaciente = Number(altura.value);

    // VALIDAR DADOS
    if (
        nomePaciente === "" ||
        !Number.isFinite(pesoPaciente) ||
        !Number.isFinite(alturaPaciente) ||
        pesoPaciente <= 0 ||
        alturaPaciente <= 0
    ) {
        alert("Preencha todos os campos com informações válidas!");
        return;
    }

    if (alturaPaciente > 3 || pesoPaciente > 500) {
        alert("Confira os valores informados.");
        return;
    }

    // FÓRMULA DO IMC
    const imc = pesoPaciente / (alturaPaciente * alturaPaciente);

    const imcFormatado = imc.toFixed(2).replace(".", ",");

    // SALVAR RESULTADO
    ultimoResultado = {
        nome: nomePaciente,
        peso: pesoPaciente,
        altura: alturaPaciente,
        imc: imcFormatado,
        data: new Date().toLocaleString("pt-BR")
    };

    // MOSTRAR RESULTADO
    document.getElementById("nome-resultado").textContent = nomePaciente;

    document.getElementById("valor-imc").textContent = imcFormatado;

    document.getElementById("peso-resultado").textContent =
        pesoPaciente.toFixed(2).replace(".", ",") + " kg";

    document.getElementById("altura-resultado").textContent =
        alturaPaciente.toFixed(2).replace(".", ",") + " m";

    document.getElementById("mensagem-resultado").textContent =
        `O IMC calculado foi ${imcFormatado} kg/m². Esse valor relaciona o peso e a altura do paciente. Para uma interpretação adequada, é necessário considerar a idade e o sexo, especialmente em crianças e adolescentes.`;

    resultadoVazio.classList.add("escondido");

    resultadoConteudo.classList.remove("escondido");

    // ADICIONAR AO HISTÓRICO
    historico.unshift(ultimoResultado);

    atualizarHistorico();

});


// ATUALIZAR HISTÓRICO
function atualizarHistorico() {

    listaRegistros.innerHTML = "";

    contador.textContent = historico.length +
        (historico.length === 1 ? " registro" : " registros");

    if (historico.length === 0) {

        listaRegistros.innerHTML =
            '<p class="vazio">Nenhum registro realizado até o momento.</p>';

        return;
    }

    historico.forEach(function(registro) {

        const item = document.createElement("div");

        item.classList.add("registro");

        const informacoes = document.createElement("div");
        informacoes.classList.add("registro-info");

        const nomeRegistro = document.createElement("strong");
        nomeRegistro.textContent = registro.nome;

        const dataRegistro = document.createElement("small");
        dataRegistro.textContent =
            registro.data + " | " +
            registro.peso.toFixed(2).replace(".", ",") + " kg";

        const valor = document.createElement("strong");
        valor.classList.add("registro-valor");
        valor.textContent = registro.imc;

        informacoes.appendChild(nomeRegistro);
        informacoes.appendChild(dataRegistro);

        item.appendChild(informacoes);
        item.appendChild(valor);

        listaRegistros.appendChild(item);

    });

}


// COPIAR RESULTADO
botaoCopiar.addEventListener("click", async function() {

    if (!ultimoResultado) {
        alert("Nenhum resultado disponível!");
        return;
    }

    const texto = `
CONTROLE DE IMC

Paciente: ${ultimoResultado.nome}
Peso: ${ultimoResultado.peso} kg
Altura: ${ultimoResultado.altura} m
IMC: ${ultimoResultado.imc} kg/m²

Data: ${ultimoResultado.data}

Observação: o IMC isoladamente não determina a condição de saúde.
    `;

    try {
        await navigator.clipboard.writeText(texto);
        alert("Resultado copiado com sucesso!");
    } catch (erro) {
        alert("Não foi possível copiar. Tente novamente.");
    }

});


// IMPRIMIR RESULTADO
botaoImprimir.addEventListener("click", function() {

    if (!ultimoResultado) {
        alert("Nenhum resultado disponível!");
        return;
    }

    window.print();

});


// LIMPAR CAMPOS
formulario.addEventListener("reset", function() {

    resultadoConteudo.classList.add("escondido");

    resultadoVazio.classList.remove("escondido");

    ultimoResultado = null;

});


// LIMPAR HISTÓRICO
botaoLimparHistorico.addEventListener("click", function() {

    if (historico.length === 0) {
        alert("O histórico já está vazio!");
        return;
    }

    const confirmar = confirm(
        "Tem certeza que deseja apagar todos os registros?"
    );

    if (confirmar) {

        historico = [];

        atualizarHistorico();

    }

});