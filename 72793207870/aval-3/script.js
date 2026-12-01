const formulario = document.getElementById("formulario");
const listaPessoas = document.getElementById("lista-pessoas");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const idade = Number(document.getElementById("idade").value);
    const altura = Number(document.getElementById("altura").value);
    const peso = Number(document.getElementById("peso").value);

    if (idade <= 0 || altura <= 0 || peso <= 0) {
        alert("Digite valores válidos.");
        return;
    }

    const imc = peso / (altura * altura);

    let informacao;

    if (idade < 18) {
        informacao = "Avaliação por idade";
    } else if (imc < 18.5) {
        informacao = "Abaixo da referência";
    } else if (imc < 25) {
        informacao = "Faixa de referência";
    } else if (imc < 30) {
        informacao = "Acima da referência";
    } else {
        informacao = "Necessita avaliação";
    }

    const linha = document.createElement("tr");

    linha.innerHTML = `
        <td>${nome}</td>
        <td>${idade}</td>
        <td>${altura.toFixed(2)} m</td>
        <td>${peso.toFixed(1)} kg</td>
        <td>${imc.toFixed(1)}</td>
        <td>${informacao}</td>
        <td>
            <button class="excluir">Excluir</button>
        </td>
    `;

    const botaoExcluir = linha.querySelector(".excluir");

    botaoExcluir.addEventListener("click", function() {
        linha.remove();
    });

    listaPessoas.appendChild(linha);

    formulario.reset();
});