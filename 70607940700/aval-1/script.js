function calcularIMC() {

    let nome = document.getElementById("nome").value;
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    let resultado = document.getElementById("resultado");

    // Verificar se os campos foram preenchidos
    if (nome === "" || peso <= 0 || altura <= 0) {
        resultado.innerHTML = "Preencha todos os campos corretamente!";
        return;
    \}

    // Calcular o IMC
    let imc = peso / (altura * altura);

    // Mostrar o resultado
    resultado.innerHTML = `
        Aluno: \${nome\}<br>
        Seu IMC é: \${imc.toFixed(2)\}
    `;
\}

$0