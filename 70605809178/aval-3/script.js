
const formulario = document.getElementById("formulario");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    if (peso <= 0 || altura <= 0) {
        resultado.innerHTML = "Digite valores válidos!";
        return;
    }

    const imc = peso / (altura * altura);

    resultado.innerHTML = `
        <h3>Resultado</h3>
        <p>Nome: ${nome}</p>
        <p>Seu IMC: ${imc.toFixed(2)}</p>
    `;
});
