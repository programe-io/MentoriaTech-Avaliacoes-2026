const formulario = document.getElementById("formulario");
const lista = document.getElementById("lista");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const idade = Number(document.getElementById("idade").value);
    const altura = Number(document.getElementById("altura").value);
    const peso = Number(document.getElementById("peso").value);

    if (idade <= 0 || altura <= 0 || peso <= 0) {
        alert("Preencha os dados corretamente.");
        return;
    }

    const imc = peso / (altura * altura);

    let classificacao;

    if (idade < 18) {
        classificacao = "Avaliação por idade";
    } else if (imc < 18.5) {
        classificacao = "Abaixo da referência";
    } else if (imc < 25) {
        classificacao = "Faixa de referência";
    } else if (imc < 30) {
        classificacao = "Acima da referência";
    } else {
        classificacao = "Necessita avaliação";
    }

    const linha = document.createElement("tr");

    linha.innerHTML = `
        <td>${nome}</td>
        <td>${idade}</td>
        <td>${altura.toFixed(2)} m</td>
        <td>${peso.toFixed(1)} kg</td>
        <td>${imc.toFixed(1)}</td>
        <td>${classificacao}</td>
        <td>
            <button class="excluir">Excluir</button>
        </td>
    `;

    linha.querySelector(".excluir").addEventListener("click", function() {
        linha.remove();
    });

    lista.appendChild(linha);

    formulario.reset();
});