// Lista de pessoas cadastradas
let pessoas = [];

// Selecionar elementos
const formulario = document.getElementById("formulario");
const listaPessoas = document.getElementById("listaPessoas");

// Cadastrar pessoa
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber informações
    let nome = document.getElementById("nome").value.trim();
    let idade = Number(document.getElementById("idade").value);
    let altura = Number(document.getElementById("altura").value);
    let peso = Number(document.getElementById("peso").value);

    // Validar informações
    if (nome.length < 2) {
        alert("Digite um nome válido!");
        return;
    }

    if (idade <= 0 || altura <= 0 || peso <= 0) {
        alert("Informe valores válidos!");
        return;
    }

    // Calcular IMC
    let imc = peso / (altura * altura);

    // Criar pessoa
    let pessoa = {
        id: Date.now(),
        nome: nome,
        idade: idade,
        altura: altura,
        peso: peso,
        imc: imc
    };

    // Adicionar à lista
    pessoas.push(pessoa);

    // Atualizar tabela
    mostrarPessoas();

    // Limpar formulário
    formulario.reset();

});


// Classificação do IMC
function classificarIMC(imc, idade) {

    // Para menores de 20 anos, é necessário
    // considerar curvas de IMC por idade e sexo.
    if (idade < 20) {
        return "Avaliação por idade e sexo";
    }

    if (imc < 18.5) {
        return "Abaixo do peso";
    } 
    else if (imc < 25) {
        return "Peso normal";
    } 
    else if (imc < 30) {
        return "Sobrepeso";
    } 
    else {
        return "Obesidade";
    }

}


// Mostrar pessoas cadastradas
function mostrarPessoas() {

    listaPessoas.innerHTML = "";

    pessoas.forEach(function(pessoa) {

        let linha = document.createElement("tr");

        let dados = [
            pessoa.nome,
            pessoa.idade,
            pessoa.altura.toFixed(2) + " m",
            pessoa.peso.toFixed(1) + " kg",
            pessoa.imc.toFixed(1),
            classificarIMC(pessoa.imc, pessoa.idade)
        ];

        dados.forEach(function(valor) {

            let coluna = document.createElement("td");

            coluna.textContent = valor;

            linha.appendChild(coluna);

        });

        // Botão excluir
        let colunaAcao = document.createElement("td");

        let botao = document.createElement("button");

        botao.textContent = "Excluir";
        botao.className = "excluir";

        botao.addEventListener("click", function() {
            excluirPessoa(pessoa.id);
        });

        colunaAcao.appendChild(botao);

        linha.appendChild(colunaAcao);

        listaPessoas.appendChild(linha);

    });

}


// Excluir pessoa
function excluirPessoa(id) {

    pessoas = pessoas.filter(function(pessoa) {
        return pessoa.id !== id;
    });

    mostrarPessoas();

}