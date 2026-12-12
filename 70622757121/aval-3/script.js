
const form = document.getElementById("form-pessoa");
const campoNome = document.getElementById("input-nome");
const campoIdade = document.getElementById("input-idade");
const campoAltura = document.getElementById("input-altura");
const campoPeso = document.getElementById("input-peso");
const tabela = document.getElementById("tabela-pessoas");
const mensagem = document.getElementById("mensagem");

let pessoas = [];

function carregarPessoas() {
    try {
        const dados = localStorage.getItem("pessoas");

        pessoas = dados ? JSON.parse(dados) : [];

        if (!Array.isArray(pessoas)) {
            pessoas = [];
        }
    } catch (erro) {
        pessoas = [];
        mensagem.textContent = "Erro ao carregar os cadastros.";
    }
}

function salvarPessoas() {
    try {
        localStorage.setItem("pessoas", JSON.stringify(pessoas));
        return true;
    } catch (erro) {
        mensagem.textContent = "Não foi possível salvar os dados.";
        return false;
    }
}

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 18.5) {
        return "Abaixo do peso";
    }

    if (imc < 25) {
        return "Faixa normal";
    }

    if (imc < 30) {
        return "Sobrepeso";
    }

    if (imc < 35) {
        return "Obesidade I";
    }

    if (imc < 40) {
        return "Obesidade II";
    }

    return "Obesidade III";
}

function criarCelula(linha, texto) {
    const celula = document.createElement("td");
    celula.textContent = texto;
    linha.appendChild(celula);
}

function renderizarPessoas() {
    tabela.innerHTML = "";

    pessoas.forEach(function(pessoa, indice) {
        const linha = document.createElement("tr");

        criarCelula(linha, pessoa.nome);
        criarCelula(linha, pessoa.idade);
        criarCelula(linha, pessoa.altura.toFixed(2));
        criarCelula(linha, pessoa.peso.toFixed(1));
        criarCelula(linha, pessoa.imc.toFixed(2));
        criarCelula(linha, pessoa.classificacao);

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

function removerPessoa(indice) {
    pessoas.splice(indice, 1);

    if (salvarPessoas()) {
        renderizarPessoas();
        mensagem.textContent = "Pessoa removida com sucesso!";
    }
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    mensagem.textContent = "";

    const nome = campoNome.value.trim();
    const idade = Number(campoIdade.value);
    const altura = Number(campoAltura.value);
    const peso = Number(campoPeso.value);

    if (nome.length < 2) {
        mensagem.textContent = "Informe um nome válido.";
        return;
    }

    if (!Number.isInteger(idade) || idade <= 0) {
        mensagem.textContent = "Informe uma idade válida.";
        return;
    }

    if (!Number.isFinite(altura) || altura <= 0 ||
        !Number.isFinite(peso) || peso <= 0) {
        mensagem.textContent = "Informe altura e peso válidos.";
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

carregarPessoas();
renderizarPessoas();
