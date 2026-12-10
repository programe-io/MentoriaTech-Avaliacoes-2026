
const formulario = document.getElementById("formulario");
const listaPessoas = document.getElementById("lista-pessoas");

let pessoas = [];

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const idade = Number(document.getElementById("idade").value);
    const altura = Number(document.getElementById("altura").value);
    const peso = Number(document.getElementById("peso").value);

    if (altura <= 0 || peso <= 0 || idade <= 0) {
        alert("Digite valores válidos!");
        return;
    }

    const imc = peso / (altura * altura);

    const pessoa = {
        nome: nome,
        idade: idade,
        altura: altura,
        peso: peso,
        imc: imc
    };

    pessoas.push(pessoa);

    atualizarTabela();

    formulario.reset();

});

function classificarIMC(imc) {

    if (imc < 18.5) {
        return {
            texto: "Abaixo do peso",
            classe: "abaixo"
        };

    } else if (imc < 25) {
        return {
            texto: "Peso normal",
            classe: "normal"
        };

    } else if (imc < 30) {
        return {
            texto: "Sobrepeso",
            classe: "sobrepeso"
        };

    } else {
        return {
            texto: "Obesidade",
            classe: "obesidade"
        };
    }

}

function atualizarTabela() {

    listaPessoas.innerHTML = "";

    pessoas.forEach(function(pessoa, index) {

        const classificacao = classificarIMC(pessoa.imc);

        const linha = document.createElement("tr");

        const dados = [
            pessoa.nome,
            pessoa.idade,
            pessoa.altura.toFixed(2).replace(".", ",") + " m",
            pessoa.peso.toFixed(1).replace(".", ",") + " kg",
            pessoa.imc.toFixed(1).replace(".", ",")
        ];

        dados.forEach(function(valor) {

            const coluna = document.createElement("td");

            coluna.textContent = valor;

            linha.appendChild(coluna);

        });

        const colunaClassificacao = document.createElement("td");

        const etiqueta = document.createElement("span");

        etiqueta.className = "classificacao " + classificacao.classe;

        etiqueta.textContent = classificacao.texto;

        colunaClassificacao.appendChild(etiqueta);

        linha.appendChild(colunaClassificacao);

        const colunaAcoes = document.createElement("td");

        const botaoExcluir = document.createElement("button");

        botaoExcluir.textContent = "Excluir";

        botaoExcluir.className = "btn-excluir";

        botaoExcluir.addEventListener("click", function() {

            pessoas.splice(index, 1);

            atualizarTabela();

        });

        colunaAcoes.appendChild(botaoExcluir);

        linha.appendChild(colunaAcoes);

        listaPessoas.appendChild(linha);

    });

}
