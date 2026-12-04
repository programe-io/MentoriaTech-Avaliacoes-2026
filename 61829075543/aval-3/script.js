
// ELEMENTOS DO HTML

const formulario = document.getElementById("formulario");

const nomeInput = document.getElementById("nome");

const pesoInput = document.getElementById("peso");

const alturaInput = document.getElementById("altura");

const resultado = document.getElementById("resultado");

const listaHistorico = document.getElementById("listaHistorico");


// ARRAY PARA ARMAZENAR OS REGISTROS

let historico = [];


// FUNÇÃO PRINCIPAL

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // RECEBER OS DADOS

    let nome = nomeInput.value.trim();

    let peso = Number(pesoInput.value);

    let altura = Number(alturaInput.value);


    // VALIDAR OS DADOS

    if (
        nome === "" ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {

        alert("Por favor, preencha todos os campos corretamente!");

        return;

    }


    // CALCULAR O IMC

    let imc = peso / (altura * altura);


    // CRIAR OBJETO DO PACIENTE

    let paciente = {

        nome: nome,

        peso: peso,

        altura: altura,

        imc: imc.toFixed(2)

    };


    // ADICIONAR AO ARRAY

    historico.push(paciente);


    // MOSTRAR O RESULTADO

    mostrarResultado(paciente);


    // ATUALIZAR HISTÓRICO

    mostrarHistorico();


});


// FUNÇÃO PARA MOSTRAR O RESULTADO

function mostrarResultado(paciente) {

    resultado.innerHTML = `

        <div class="icone-resultado">
            🐶🍮
        </div>

        <h2>Resultado do Paciente</h2>

        <p>
            Que bom ter você aqui, ${paciente.nome}!
        </p>

        <p>
            <strong>Peso:</strong> ${paciente.peso} kg
        </p>

        <p>
            <strong>Altura:</strong> ${paciente.altura} metros
        </p>

        <div class="valor-imc">
            ${paciente.imc}
        </div>

        <p>
            <strong>Seu IMC calculado foi:</strong>
            ${paciente.imc}
        </p>

        <div class="aviso">

            🍮 Este resultado é apenas um cálculo
            matemático. Para crianças e adolescentes,
            a interpretação depende da idade e de
            curvas de crescimento, devendo ser feita
            por um profissional de saúde.

        </div>

    `;

}


// FUNÇÃO PARA MOSTRAR O HISTÓRICO

function mostrarHistorico() {

    listaHistorico.innerHTML = "";


    // VERIFICAR SE EXISTEM REGISTROS

    if (historico.length === 0) {

        listaHistorico.innerHTML = `
            <p class="vazio">
                Nenhum registro realizado ainda.
            </p>
        `;

        return;

    }


    // PERCORRER O ARRAY

    historico.forEach(function(paciente, indice) {

        let registro = document.createElement("div");

        registro.classList.add("registro");

        let nomeSeguro = document.createElement("strong");

        nomeSeguro.textContent = paciente.nome;

        let dados = document.createElement("p");

        dados.textContent =
            `Peso: ${paciente.peso} kg | ` +
            `Altura: ${paciente.altura} m`;

        let valor = document.createElement("p");

        valor.textContent = `IMC: ${paciente.imc}`;

        let numero = document.createElement("small");

        numero.textContent = `Registro nº ${indice + 1}`;


        registro.appendChild(nomeSeguro);

        registro.appendChild(dados);

        registro.appendChild(valor);

        registro.appendChild(numero);


        listaHistorico.appendChild(registro);

    });

}


// LIMPAR O FORMULÁRIO

formulario.addEventListener("reset", function() {

    resultado.innerHTML = `

        <div class="icone-resultado">
            🍮
        </div>

        <h2>Seu resultado aparecerá aqui!</h2>

        <p>
            Preencha seus dados e clique no botão
            para realizar o cálculo.
        </p>

    `;

});
