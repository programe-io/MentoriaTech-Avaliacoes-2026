
/* =====================================
   FICHA DE ANAMNESE - CALCULADORA IMC
===================================== */

// ARRAY DE PACIENTES

let pacientes = carregarPacientes();

// ELEMENTOS DO HTML

const form = document.getElementById("formPaciente");

const campoCodigo = document.getElementById("codigo");
const campoNome = document.getElementById("nome");
const campoIdade = document.getElementById("idade");
const campoAltura = document.getElementById("altura");
const campoPeso = document.getElementById("peso");

const listaPacientes = document.getElementById("listaPacientes");

const mensagemErro = document.getElementById("mensagemErro");

const btnSalvar = document.getElementById("btnSalvar");
const btnCancelar = document.getElementById("btnCancelar");

const estadoVazio = document.getElementById("estadoVazio");


// =====================================
// ARMAZENAMENTO LOCAL
// =====================================

function carregarPacientes() {

    try {

        const dados = localStorage.getItem("pacientesIMC");

        if (!dados) {
            return [];
        }

        const registros = JSON.parse(dados);

        return Array.isArray(registros) ? registros : [];

    } catch (erro) {

        console.error("Erro ao carregar pacientes:", erro);

        return [];

    }

}


function salvarNoStorage() {

    try {

        localStorage.setItem(
            "pacientesIMC",
            JSON.stringify(pacientes)
        );

        return true;

    } catch (erro) {

        console.error("Erro ao salvar pacientes:", erro);

        mostrarErro(
            "Não foi possível salvar os dados no navegador."
        );

        return false;

    }

}


// =====================================
// GERAR CÓDIGO AUTOMÁTICO
// =====================================

function gerarCodigo() {

    let maiorCodigo = 0;

    pacientes.forEach(paciente => {

        const numero = Number(
            String(paciente.codigo).replace("PAC-", "")
        );

        if (Number.isFinite(numero) && numero > maiorCodigo) {
            maiorCodigo = numero;
        }

    });

    return "PAC-" + String(maiorCodigo + 1).padStart(4, "0");

}


// =====================================
// CALCULAR IMC
// =====================================

function calcularIMC(peso, altura) {

    return peso / (altura * altura);

}


// =====================================
// CLASSIFICAR IMC
// =====================================

function classificarIMC(imc) {

    if (imc < 18.5) {

        return {
            classificacao: "Abaixo do peso",
            classe: "badge-abaixo"
        };

    }

    if (imc < 25) {

        return {
            classificacao: "Peso normal",
            classe: "badge-normal"
        };

    }

    if (imc < 30) {

        return {
            classificacao: "Sobrepeso",
            classe: "badge-sobrepeso"
        };

    }

    return {
        classificacao: "Obesidade",
        classe: "badge-obesidade"
    };

}


// =====================================
// VALIDAR FORMULÁRIO
// =====================================

function validarFormulario() {

    const nome = campoNome.value.trim();

    const idade = campoIdade.value.trim();
    const altura = campoAltura.value.trim();
    const peso = campoPeso.value.trim();

    if (nome.length < 2) {

        return "O nome deve possuir pelo menos 2 caracteres.";

    }

    if (
        idade === "" ||
        !Number.isInteger(Number(idade)) ||
        Number(idade) < 1 ||
        Number(idade) > 120
    ) {

        return "A idade deve ser um número inteiro entre 1 e 120 anos.";

    }

    if (
        altura === "" ||
        !Number.isFinite(Number(altura)) ||
        Number(altura) < 0.5 ||
        Number(altura) > 2.5
    ) {

        return "A altura deve estar entre 0,5 e 2,5 metros.";

    }

    if (
        peso === "" ||
        !Number.isFinite(Number(peso)) ||
        Number(peso) < 2 ||
        Number(peso) > 500
    ) {

        return "O peso deve estar entre 2 e 500 kg.";

    }

    return null;

}


// =====================================
// MOSTRAR MENSAGEM DE ERRO
// =====================================

function mostrarErro(mensagem) {

    mensagemErro.textContent = mensagem;

    mensagemErro.classList.add("visible");

}


function limparErro() {

    mensagemErro.textContent = "";

    mensagemErro.classList.remove("visible");

}


// =====================================
// CADASTRAR OU ATUALIZAR PACIENTE
// =====================================

form.addEventListener("submit", function(event) {

    event.preventDefault();

    limparErro();

    const erro = validarFormulario();

    if (erro) {

        mostrarErro(erro);

        return;

    }

    const altura = Number(campoAltura.value);

    const peso = Number(campoPeso.value);

    const imc = calcularIMC(peso, altura);

    const dadosPaciente = {

        nome: campoNome.value.trim(),

        idade: Number(campoIdade.value),

        altura: altura,

        peso: peso,

        imc: Number(imc.toFixed(2))

    };

    // VERIFICA SE ESTÁ EDITANDO OU CADASTRANDO

    const codigoEdicao = campoCodigo.value;

    if (codigoEdicao) {

        const indice = pacientes.findIndex(
            paciente => paciente.codigo === codigoEdicao
        );

        if (indice === -1) {

            mostrarErro("Paciente não encontrado.");

            return;

        }

        pacientes[indice] = {

            ...pacientes[indice],

            ...dadosPaciente

        };

    } else {

        const novoPaciente = {

            codigo: gerarCodigo(),

            ...dadosPaciente

        };

        pacientes.push(novoPaciente);

    }

    // SALVAR E ATUALIZAR

    if (!salvarNoStorage()) {
        return;
    }

    render();

    limparFormulario();

});


// =====================================
// FUNÇÃO RENDER()
// ATUALIZA TODA A INTERFACE
// =====================================

function render() {

    listaPacientes.innerHTML = "";

    // ATUALIZAR CARDS DE RESUMO

    document.getElementById("totalPacientes").textContent =
        pacientes.length;

    const quantidadeNormal = pacientes.filter(paciente => {

        return classificarIMC(paciente.imc).classificacao === "Peso normal";

    }).length;

    document.getElementById("imcNormal").textContent =
        quantidadeNormal;

    document.getElementById("imcAlterado").textContent =
        pacientes.length - quantidadeNormal;


    // EXIBIR ESTADO VAZIO

    estadoVazio.style.display =
        pacientes.length === 0 ? "block" : "none";


    // PERCORRER PACIENTES

    pacientes.forEach(paciente => {

        const resultado = classificarIMC(paciente.imc);

        const linha = document.createElement("tr");

        // CÉLULAS DA TABELA

        const valores = [

            paciente.codigo,

            paciente.nome,

            paciente.idade + " anos",

            paciente.altura.toFixed(2).replace(".", ",") + " m",

            paciente.peso.toFixed(2).replace(".", ",") + " kg",

            paciente.imc.toFixed(2).replace(".", ",")

        ];

        valores.forEach((valor, indice) => {

            const celula = document.createElement("td");

            celula.textContent = valor;

            if (indice === 0) {
                celula.classList.add("code");
            }

            if (indice === 1) {
                celula.classList.add("patient-name");
            }

            linha.appendChild(celula);

        });


        // CLASSIFICAÇÃO DO IMC

        const celulaClassificacao = document.createElement("td");

        const etiqueta = document.createElement("span");

        etiqueta.className =
            "badge-imc " + resultado.classe;

        etiqueta.textContent = resultado.classificacao;

        celulaClassificacao.appendChild(etiqueta);

        linha.appendChild(celulaClassificacao);


        // BOTÕES DE AÇÃO

        const celulaAcoes = document.createElement("td");

        const divAcoes = document.createElement("div");

        divAcoes.className = "actions";


        // BOTÃO EDITAR

        const btnEditar = document.createElement("button");

        btnEditar.type = "button";

        btnEditar.className = "btn-edit";

        btnEditar.textContent = "Editar";

        btnEditar.addEventListener("click", function() {

            editarPaciente(paciente.codigo);

        });


        // BOTÃO EXCLUIR

        const btnExcluir = document.createElement("button");

        btnExcluir.type = "button";

        btnExcluir.className = "btn-delete";

        btnExcluir.textContent = "Excluir";

        btnExcluir.addEventListener("click", function() {

            excluirPaciente(paciente.codigo);

        });


        divAcoes.appendChild(btnEditar);

        divAcoes.appendChild(btnExcluir);

        celulaAcoes.appendChild(divAcoes);

        linha.appendChild(celulaAcoes);


        // ADICIONAR LINHA

        listaPacientes.appendChild(linha);

    });

}


// =====================================
// EDITAR PACIENTE
// =====================================

function editarPaciente(codigo) {

    const paciente = pacientes.find(
        item => item.codigo === codigo
    );

    if (!paciente) {

        mostrarErro("Paciente não encontrado.");

        return;

    }

    campoCodigo.value = paciente.codigo;

    campoNome.value = paciente.nome;

    campoIdade.value = paciente.idade;

    campoAltura.value = paciente.altura;

    campoPeso.value = paciente.peso;

    btnSalvar.innerHTML = "Salvar alterações";

    btnCancelar.hidden = false;

    limparErro();

    // LEVAR ATÉ O FORMULÁRIO

    form.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

}


// =====================================
// EXCLUIR PACIENTE
// =====================================

function excluirPaciente(codigo) {

    const paciente = pacientes.find(
        item => item.codigo === codigo
    );

    if (!paciente) {
        return;
    }

    const confirmar = confirm(
        "Deseja realmente excluir o paciente " +
        paciente.nome + "?"
    );

    if (!confirmar) {
        return;
    }

    const pacientesAnteriores = [...pacientes];

    pacientes = pacientes.filter(
        item => item.codigo !== codigo
    );

    if (!salvarNoStorage()) {

        pacientes = pacientesAnteriores;

        render();

        return;

    }

    render();

    if (campoCodigo.value === codigo) {

        limparFormulario();

    }

}


// =====================================
// CANCELAR E LIMPAR FORMULÁRIO
// =====================================

function limparFormulario() {

    form.reset();

    campoCodigo.value = "";

    btnSalvar.innerHTML = "<span>＋</span> Salvar paciente";

    btnCancelar.hidden = true;

    limparErro();

}


btnCancelar.addEventListener("click", function() {

    limparFormulario();

});


// =====================================
// LIMPAR ERRO AO DIGITAR
// =====================================

form.addEventListener("input", function() {

    limparErro();

});


// =====================================
// INICIALIZAR SISTEMA
// =====================================

// Carrega os pacientes salvos e atualiza a tela.

render();
