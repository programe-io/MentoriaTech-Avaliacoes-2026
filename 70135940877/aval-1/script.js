
let nome = prompt("Digite o nome do paciente:");

let peso = Number(prompt("Digite o peso do paciente em KG:"));

let altura = Number(prompt("Digite a altura do paciente em metros:"));

// Verificar os dados informados
if (nome.trim() === "" || peso <= 0 || altura <= 0 ||
    !Number.isFinite(peso) || !Number.isFinite(altura)) {

    alert("Dados inválidos! Preencha as informações corretamente.");

} else {

    // Calcular o IMC
    let imc = peso / (altura * altura);

    let classificacao;

    // Classificar o IMC
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    }
    else if (imc < 25) {
        classificacao = "Peso adequado";
    }
    else if (imc < 30) {
        classificacao = "Sobrepeso";
    }
    else if (imc < 35) {
        classificacao = "Obesidade grau I";
    }
    else if (imc < 40) {
        classificacao = "Obesidade grau II";
    }
    else {
        classificacao = "Obesidade grau III";
    }

    // Exibir informações do paciente
    alert(
        "=== RESULTADO DO IMC ===\n\n" +
        "Nome: " + nome + "\n" +
        "Peso: " + peso + " kg\n" +
        "Altura: " + altura + " m\n" +
        "IMC: " + imc.toFixed(2) + "\n" +
        "Classificação: " + classificacao
    );

}


