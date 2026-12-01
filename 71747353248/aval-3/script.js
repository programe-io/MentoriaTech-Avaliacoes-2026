
// Capturar o formulário
document.getElementById("formIMC").addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber os dados do paciente
    let nome = document.getElementById("nome").value.trim();

    let peso = Number(document.getElementById("peso").value);

    let altura = Number(document.getElementById("altura").value);

    let resultado = document.getElementById("resultado");

    // Validar os dados
    if (nome.length < 2 || peso <= 0 || altura <= 0 ||
        !Number.isFinite(peso) || !Number.isFinite(altura)) {

        resultado.className = "erro";
        resultado.innerHTML = "Preencha os dados corretamente!";
        return;
    }

    // Calcular IMC
    let imc = peso / (altura * altura);

    // Exibir informações
    resultado.className = "sucesso";

    resultado.innerHTML = `
        <h2>Resultado do Paciente</h2>

        <p><strong>Nome:</strong> ${nome}</p>

        <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>

        <p>O cálculo foi realizado com sucesso!</p>

        <p>
            O IMC é um indicador geral e não avalia sozinho
            a saúde ou o estado nutricional de uma pessoa.
        </p>
    `;

});
