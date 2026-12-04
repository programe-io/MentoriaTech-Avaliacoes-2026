
// Lista de pessoas cadastradas
let pessoas = [];

// Contador de identificadores
let contador = 0;

// Referência à tabela
const tabelaPessoas = document.getElementById("tabela-pessoas");

// Referência ao formulário
const formPessoa = document.getElementById("form-pessoa");

// Gera o código de cada pessoa
function gerarCodigo() {
    return ++contador;
}

// Cria uma célula da tabela
function criarCelula(conteudo) {
    const td = document.createElement("td");
    td.textContent = conteudo;
    return td;
}

// Cria uma linha da tabela
function criarLinha(pessoa) {
    const tr = document.createElement("tr");

    tr.dataset.id = pessoa.id;

    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(pessoa.idade));
    tr.appendChild(criarCelula(formatar(pessoa.altura, 2) + " m"));
    tr.appendChild(criarCelula(formatar(pessoa.peso, 1) + " kg"));
    tr.appendChild(criarCelula(formatar(pessoa.imc, 2)));
    tr.appendChild(criarCelula(pessoa.classificacao));

    // Coluna de ações
    const tdAcoes = document.createElement("td");

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.classList.add("excluir");

    botaoExcluir.addEventListener("click", function() {
        excluirPessoa(pessoa.id);
    });

    tdAcoes.appendChild(botaoExcluir);
    tr.appendChild(tdAcoes);

    return tr;
}

// Renderiza a tabela
function render() {
    tabelaPessoas.innerHTML = "";

    if (pessoas.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = 7;
        td.classList.add("vazio");
        td.textContent = "Nenhuma pessoa cadastrada ainda";

        tr.appendChild(td);
        tabelaPessoas.appendChild(tr);

        return;
    }

    pessoas.forEach(function(pessoa) {
        tabelaPessoas.appendChild(criarLinha(pessoa));
    });
}

// Calcula o IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classifica o IMC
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

    } else if (imc < 35) {
        return {
            texto: "Obesidade grau I",
            classe: "obesidade"
        };

    } else if (imc < 40) {
        return {
            texto: "Obesidade grau II",
            classe: "obesidade"
        };

    } else {
        return {
            texto: "Obesidade grau III",
            classe: "obesidade"
        };
    }
}

// Formata valores numéricos
function formatar(valor, casas) {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}

// Exclui uma pessoa
function excluirPessoa(id) {
    pessoas = pessoas.filter(function(pessoa) {
        return pessoa.id !== id;
    });

    render();
}

// Cadastra uma pessoa
formPessoa.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const altura = Number(document.getElementById("altura").value);
    const peso = Number(document.getElementById("peso").value);

    const erro = document.getElementById("erro");

    erro.textContent = "";

    if (!nome || idade < 1 || idade > 120 ||
        altura < 0.5 || altura > 2.5 ||
        peso < 1 || peso > 500) {

        erro.textContent = "Preencha todos os campos corretamente.";
        return;
    }

    // Calcula o IMC
    const imc = calcularIMC(peso, altura);

    // Obtém a classificação
    const resultado = classificarIMC(imc);

    // Cria o objeto da pessoa
    const pessoa = {
        id: gerarCodigo(),
        nome: nome,
        idade: idade,
        altura: altura,
        peso: peso,
        imc: imc,
        classificacao: resultado.texto
    };

    // Adiciona à lista
    pessoas.push(pessoa);

    // Atualiza a tabela
    render();

    // Limpa o formulário
    formPessoa.reset();

});

// Primeira renderização
render();
