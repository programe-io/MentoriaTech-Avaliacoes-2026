let  nome = prompt("Nome do paciente:");
let peso = Number(prompt("Digite seu peso (kg):"));
let altura = Number(prompt("Digite sua altura (m)"));

if (nome ==="" || peso<= 0 || altura <= 0) {
    alert("Preencha os dados corretamente!");
} else {
    let imc = peso / (altura * altura);
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
}

alert("CONTROLE DE IMC");
alert("Paciente: " + nome);
alert("Peso: " + peso + "kg");
alert("Altura: " + altura + "m");
alert("IMC: " + IMC. toFixed(2));
alert("Classificação: " +  classificacao);

console.log("Cadastro realizado!");
console.log("Paciente: " + nome);
console.log("Resultado: " + imc.toFixed(2));
console.log("Classificação:" + classificacao);