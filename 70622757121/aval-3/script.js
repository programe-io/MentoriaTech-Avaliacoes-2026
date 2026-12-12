
const form = document.getElementById("form-pessoa");
const campoNome = document.getElementById("input-nome");
const campoIdade = document.getElementById("input-idade");
const campoAltura = document.getElementById("input-altura");
const campoPeso = document.getElementById("input-peso");
const tabela = document.getElementById("tabela-pessoas");
const mensagem = document.getElementById("mensagem");

let pessoas = [];

// CARREGAR CADASTROS DO LOCAL STORAGE
function carregarPessoas() {
    try {
        const dados = localStorage.getItem("pessoas");

        pessoas = dados ? JSON.parse(dados) : [];

        if (!Array.isArray(pessoas)) {
            pessoas = [];
        }
    } catch (erro) {
        console.error("Erro ao carregar pessoas:", erro);
        pessoas = [];
    }
}

// SALVAR CADASTROS NO LOCAL STORAGE
function salvarPessoas() {
    try {
        localStorage.setItem("pessoas", JSON.stringify(pessoas));
        return true;
    } catch (erro) {
        console.error("Erro ao salvar pessoas:", erro);
        mensagem.textContent = "Erro ao salvar os cadastros.";
        return false;
    }
}

// CALCULAR IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// CLASSIFICAR IMC
function classificarIMC(imc) {
    if (imc < 18.5) {
        return "Abaixo do peso";
    } else if (imc < 25) {
        return "Faixa normal";
    } else if (imc < 30) {
        return "Sobrepeso";
    } else if (imc < 35) {
        return "Obesidade I";
    } else if (imc < 40) {
        return "Obesidade II";
    } else {
        return "Obesidade III";
    }
}

// CRIAR CÉLULAS DA TABELA
function criarCelula(linha, texto) {
    const celula = document.createElement("td");
    celula.textContent = texto;
    linha.appendChild(celula);
}

// MOSTRAR PESSOAS CADASTRADAS
function renderizarPessoas() {
    tabela.innerHTML = "";

    pessoas.forEach(function(pessoa, indice) {
        const linha = document.createElement("tr");

        criarCelula(linha, pessoa.nome);
        criarCelula(linha, pessoa.idade);
        criarCelula(linha, pessoa.altura.toFixed(2) + " m");
        criarCelula(linha, pessoa.peso.toFixed(1) + " kg");
        criarCelula(linha, pessoa.imc.toFixed(2));
        criarCelula(linha, pessoa.classificacao);

        // COLUNA DE AÇÕES
        const celulaAcoes = document.createElement("td");
        const botaoRemover = document.createElement("button");

        botaoRemover.textContent = "Remover";
        botaoRemover.className = "botao-remover";
        botaoRemover.type = "button";

        botaoRemover.addEventListener("click", function() {
            removerPessoa(indice);
        });

        celulaAcoes.appendChild(botaoRemover);
        linha.appendChild(celulaAcoes);

        tabela.appendChild(linha);
    });
}

// REMOVER PESSOA
function removerPessoa(indice) {
    pessoas.splice(indice, 1);

    if (salvarPessoas()) {
        renderizarPessoas();
        mensagem.textContent = "Cadastro removido com sucesso!";
    }
}

// CADASTRAR PESSOA
form.addEventListener("submit", function(event) {
    event.preventDefault();

    mensagem.textContent = "";

    const nome = campoNome.value.trim();
    const idade = Number(campoIdade.value);
    const altura = Number(campoAltura.value);
    const peso = Number(campoPeso.value);

    if (nome.length < 2) {
        mensagem.textContent = "Digite um nome válido.";
        return;
    }

    if (!Number.isInteger(idade) || idade <= 0) {
        mensagem.textContent = "Digite uma idade válida.";
        return;
    }

    if (!Number.isFinite(altura) || altura <= 0 ||
        !Number.isFinite(peso) || peso <= 0) {
        mensagem.textContent = "Digite altura e peso válidos.";
        return;
    }

    const imc = calcularIMC(peso, altura);

    const pessoa = {
        nome: nome,
        idade: idade,
        altura: altura,
        peso: peso,
        imc: imc,
        classificacao: classificarIMC(imc)
    };

    pessoas.push(pessoa);

    if (salvarPessoas()) {
        renderizarPessoas();
        form.reset();
        mensagem.textContent = "Pessoa cadastrada com sucesso!";
    } else {
        pessoas.pop();
    }
});

// INICIALIZAR A PÁGINA
carregarPessoas();
renderizarPessoas();
