function calcularMedia() {
    let nome = document.getElementById("nome").value;
    let media1 = Number(document.getElementById("media1").value);
    let media2 = Number(document.getElementById("media2").value);
    let media3 = Number(document.getElementById("media3").value);
    let media4 = Number(document.getElementById("media4").value);

    const resultado = document.getElementById("resultado");

    if (
        nome.trim() === "" ||
        document.getElementById("media1").value === "" ||
        document.getElementById("media2").value === "" ||
        document.getElementById("media3").value === "" ||
        document.getElementById("media4").value === ""
    ) {
        resultado.textContent = "Preencha todos os campos!";
        return;
    }

    let mediaFinal = (media1 + media2 + media3 + media4) / 4;

    let situacao = mediaFinal >= 7 ? "Aprovado" : "Em recuperação";

    resultado.innerHTML = `
        <h3>Resultado</h3>
        <p>Aluno: ${nome}</p>
        <p>Média final: ${mediaFinal.toFixed(2)}</p>
        <p>Situação: ${situacao}</p>
    `;

    console.log(`Aluno: ${nome}`);
    console.log(`Média final: ${mediaFinal}`);
}