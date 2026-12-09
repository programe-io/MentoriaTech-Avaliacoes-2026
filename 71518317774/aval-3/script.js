
// Selecionar os elementos HTML

const nome = document.getElementById("nome");
const peso = document.getElementById("peso");
const altura = document.getElementById("altura");

const resultado = document.getElementById("resultado");
const erro = document.getElementById("erro");

const btnCalcular = document.getElementById("btnCalcular");
const btnLimpar = document.getElementById("btnLimpar");


// Função para calcular o IMC

function calcularIMC() {

    // Receber os dados do paciente

    let nomePaciente = nome.value.trim();

    let pesoPaciente = Number(peso.value);

    let alturaPaciente = Number(altura.value);


    // Validar o nome

    if (nomePaciente.length < 3) {

        erro.innerText = "Digite um nome válido com pelo menos 3 caracteres.";

        nome.focus();

        return;
    }


    // Validar o peso

    if (peso.value === "" || !Number.isFinite(pesoPaciente) || pesoPaciente <= 0) {

        erro.innerText = "Digite um peso válido.";

        peso.focus();

        return;
    }


    // Validar a altura

    if (altura.value === "" || !Number.isFinite(alturaPaciente) || alturaPaciente <= 0) {

        erro.innerText = "Digite uma altura válida.";

        altura.focus();

        return;
    }


    // Calcular o IMC

    let imc = pesoPaciente / (alturaPaciente * alturaPaciente);


    // Variáveis da classificação

    let classificacao = "";

    let classe = "";

    let orientacao = "";


    // Identificar a classificação do IMC

    if (imc < 18.5) {

        classificacao = "Abaixo do peso";

        classe = "abaixo";

        orientacao = "O resultado está abaixo da faixa de referência para adultos.";

    }

    else if (imc < 25) {

        classificacao = "Peso normal";

        classe = "normal";

        orientacao = "O resultado está dentro da faixa de referência para adultos.";

    }

    else if (imc < 30) {

        classificacao = "Sobrepeso";

        classe = "sobrepeso";

        orientacao = "O resultado está acima da faixa de referência para adultos.";

    }

    else if (imc < 35) {

        classificacao = "Obesidade grau I";

        classe = "obesidade";

        orientacao = "O resultado indica obesidade grau I pela classificação de IMC para adultos.";

    }

    else if (imc < 40) {

        classificacao = "Obesidade grau II";

        classe = "obesidade";

        orientacao = "O resultado indica obesidade grau II pela classificação de IMC para adultos.";

    }

    else {

        classificacao = "Obesidade grau III";

        classe = "obesidade";

        orientacao = "O resultado indica obesidade grau III pela classificação de IMC para adultos.";

    }


    // Limpar mensagens de erro

    erro.innerText = "";


    // Exibir o resultado na tela

    resultado.innerHTML = `

        <h2>Resultado da Avaliação</h2>

        <div class="dados-paciente">

            <p><strong>Paciente:</strong> ${escaparHTML(nomePaciente)}</p>

            <p><strong>Peso:</strong> ${pesoPaciente.toFixed(2)} kg</p>

            <p><strong>Altura:</strong> ${alturaPaciente.toFixed(2)} m</p>

        </div>

        <p>Seu Índice de Massa Corporal é:</p>

        <div class="valor-imc">

            ${imc.toFixed(2).replace(".", ",")}

        </div>

        <p>Classificação:</p>

        <div class="classificacao ${classe}">

            ${classificacao}

        </div>

        <p class="orientacao">

            ${orientacao}

        </p>

    `;

}


// Escapar caracteres especiais no nome para evitar interpretar HTML digitado

function escaparHTML(texto) {

    return texto.replace(/[&<>"']/g, function (caractere) {

        const caracteres = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return caracteres[caractere];

    });

}


// Função para limpar os campos

function limparCampos() {

    nome.value = "";

    peso.value = "";

    altura.value = "";

    erro.innerText = "";

    resultado.innerHTML = `

        <h2>Resultado da Avaliação</h2>

        <p class="mensagem-inicial">

            Preencha os dados do paciente para calcular o IMC.

        </p>

    `;

    nome.focus();

}


// Eventos dos botões

btnCalcular.addEventListener("click", calcularIMC);

btnLimpar.addEventListener("click", limparCampos);
