
let pessoas = [];
let proximoCodigo = 1;

const formulario = document.getElementById("formulario");
const tabela = document.getElementById("tabelaPessoas");
const mensagem = document.getElementById("mensagemVazia");

// CADASTRAR PESSOA
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const altura = Number(document.getElementById("altura").value);
    const peso = Number(document.getElementById("peso").value);

    // VALIDAR CAMPOS
    if (nome.length < 2) {
        alert("Digite um nome válido.");
        return;
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        alert("Digite uma idade válida.");
        return;
    }

    if (!Number.isFinite(altura) || altura <= 0 ||
        !Number.isFinite(peso) || peso <= 0) {
        alert("Digite uma altura e um peso válidos.");
        return;
    }

    // CALCULAR IMC
    const imc = peso / (altura * altura);

    const pessoa = {
        codigo: proximoCodigo,
        nome: nome,
        idade: idade,
        altura: altura,
        peso: peso,
        imc: imc
    };

    pessoas.push(pessoa);
    proximoCodigo++;

    formulario.reset();

    listarPessoas();
});

// CLASSIFICAR IMC
function classificarIMC(imc) {
    if (imc < 18.5) {
        return {
            nome: "Abaixo do peso",
            classe: "abaixo"
        };
    } else if (imc < 25) {
        return {
            nome: "Peso normal",
            classe: "normal"
        };
    } else if (imc < 30) {
        return {
            nome: "Sobrepeso",
            classe: "sobrepeso"
        };
    } else {
        return {
            nome: "Obesidade",
            classe: "obesidade"
        };
    }
}

// LISTAR PESSOAS
function listarPessoas() {
    tabela.innerHTML = "";

    mensagem.style.display =
        pessoas.length === 0 ? "block" : "none";

    pessoas.forEach(function(pessoa) {

        const linha = document.createElement("tr");

        const classificacao = pessoa.idade >= 18
            ? classificarIMC(pessoa.imc)
            : {
                nome: "Avaliação por idade",
                classe: "nao-avaliado"
            };

        const dados = [
            pessoa.nome,
            pessoa.idade,
            pessoa.altura.toFixed(2).replace(".", ",") + " m",
            pessoa.peso.toFixed(1).replace(".", ",") + " kg",
            pessoa.imc.toFixed(1).replace(".", ",")
        ];

        dados.forEach(function(valor) {
            const celula = document.createElement("td");
            celula.textContent = valor;
            linha.appendChild(celula);
        });

        // CLASSIFICAÇÃO
        const celulaClassificacao = document.createElement("td");

        const etiqueta = document.createElement("span");
        etiqueta.className = "classificacao " + classificacao.classe;
        etiqueta.textContent = classificacao.nome;

        celulaClassificacao.appendChild(etiqueta);
        linha.appendChild(celulaClassificacao);

        // BOTÃO EXCLUIR
        const celulaAcao = document.createElement("td");

        const botao = document.createElement("button");
        botao.textContent = "Excluir";
        botao.className = "excluir";

        botao.addEventListener("click", function() {
            excluirPessoa(pessoa.codigo);
        });

        celulaAcao.appendChild(botao);
        linha.appendChild(celulaAcao);

        tabela.appendChild(linha);
    });
}

// EXCLUIR PESSOA
function excluirPessoa(codigo) {
    pessoas = pessoas.filter(function(pessoa) {
        return pessoa.codigo !== codigo;
    });

    listarPessoas();
}

// INICIAR SISTEMA
listarPessoas();
