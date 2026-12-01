
const formulario = document.getElementById("formulario");
const lista = document.getElementById("listaPessoas");
const mensagem = document.getElementById("mensagem");

let pessoas = [];

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber os dados
    const nome = document.getElementById("nome").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const altura = Number(document.getElementById("altura").value);
    const peso = Number(document.getElementById("peso").value);

    // Validar os campos
    if (
        nome === "" ||
        !Number.isFinite(idade) ||
        !Number.isFinite(altura) ||
        !Number.isFinite(peso) ||
        idade <= 0 ||
        altura <= 0 ||
        peso <= 0
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Calcular IMC
    const imc = peso / (altura * altura);

    // Classificação de referência para adultos
    let classificacao;

    if (idade < 20) {
        classificacao = "Avaliação por idade";
    } else if (imc < 18.5) {
        classificacao = "Abaixo da referência";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade I";
    } else if (imc < 40) {
        classificacao = "Obesidade II";
    } else {
        classificacao = "Obesidade III";
    }

    // Criar cadastro
    const pessoa = {
        id: Date.now() + Math.random(),
        nome: nome,
        idade: idade,
        altura: altura,
        peso: peso,
        imc: imc,
        classificacao: classificacao
    };

    pessoas.push(pessoa);

    // Atualizar tabela
    mostrarPessoas();

    // Limpar formulário
    formulario.reset();

});

// Mostrar pessoas cadastradas
function mostrarPessoas() {

    lista.innerHTML = "";

    mensagem.style.display =
        pessoas.length === 0 ? "block" : "none";

    pessoas.forEach(function(pessoa) {

        const linha = document.createElement("tr");

        const dados = [
            pessoa.nome,
            pessoa.idade,
            pessoa.altura.toFixed(2) + " m",
            pessoa.peso.toFixed(1) + " kg",
            pessoa.imc.toFixed(1)
        ];

        dados.forEach(function(dado) {

            const coluna = document.createElement("td");
            coluna.textContent = dado;
            linha.appendChild(coluna);

        });

        // Classificação
        const colunaStatus = document.createElement("td");

        const status = document.createElement("span");
        status.className = "status";
        status.textContent = pessoa.classificacao;

        colunaStatus.appendChild(status);
        linha.appendChild(colunaStatus);

        // Excluir cadastro
        const colunaAcao = document.createElement("td");

        const botao = document.createElement("button");
        botao.textContent = "Excluir";
        botao.className = "excluir";

        botao.addEventListener("click", function() {
            excluirPessoa(pessoa.id);
        });

        colunaAcao.appendChild(botao);
        linha.appendChild(colunaAcao);

        lista.appendChild(linha);

    });

}

// Excluir pessoa
function excluirPessoa(id) {

    pessoas = pessoas.filter(function(pessoa) {
        return pessoa.id !== id;
    });

    mostrarPessoas();

}
