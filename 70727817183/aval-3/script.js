
/* 1. Variáveis e configurações iniciais */

let codigo = 0;
const chavePessoas = "pessoas";

let pessoas = JSON.parse(localStorage.getItem(chavePessoas)) || [];

const tabelaPessoas = document.getElementById("tabelaPessoas");
const formPessoa = document.getElementById("formPessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");
const mensagemDeErro = document.getElementById("erro");

/* 2. Geração automática de identificador */

function gerarCodigo() {
    return ++codigo;
}

/* Atualiza o código conforme os registros existentes */

if (pessoas.length > 0) {
    codigo = Math.max(...pessoas.map(pessoa => pessoa.id));
}

/* 3. Criação das células e linhas da tabela */

// Cria uma célula
function criarCelula(conteudo) {
    const td = document.createElement("td");
    td.textContent = conteudo;
    return td;
}

// Cria uma linha da tabela
function criarLinha(pessoa) {
    const tr = document.createElement("tr");
    tr.dataset.id = pessoa.id;

    // Calcula o IMC
    const imc = calcularIMC(pessoa.peso, pessoa.altura);

    // Classifica o IMC
    const classificacao = classificarIMC(imc);

    // Nome
    tr.appendChild(criarCelula(pessoa.nome));

    // Idade
    tr.appendChild(criarCelula(pessoa.idade + " anos"));

    // Altura
    tr.appendChild(
        criarCelula(formatar(pessoa.altura, 2) + " m")
    );

    // Peso
    tr.appendChild(
        criarCelula(formatar(pessoa.peso, 1) + " kg")
    );

    // IMC
    tr.appendChild(
        criarCelula(formatar(imc, 1))
    );

    // Classificação
    const tdClassificacao = document.createElement("td");
    const selo = document.createElement("span");

    selo.classList.add("selo", classificacao.classe);
    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);
    tr.appendChild(tdClassificacao);

    // Ações
    const tdAcoes = document.createElement("td");
    const btnApagar = document.createElement("button");

    btnApagar.textContent = "Apagar";
    btnApagar.classList.add("btn-apagar");

    btnApagar.addEventListener("click", function () {
        apagarPessoa(pessoa.id);
    });

    tdAcoes.appendChild(btnApagar);
    tr.appendChild(tdAcoes);

    return tr;
}

/* 4. Função de renderização */

function render() {

    // Limpa a tabela
    tabelaPessoas.innerHTML = "";

    // Verifica se existem pessoas cadastradas
    if (pessoas.length === 0) {

        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = 7;
        td.classList.add("vazio");
        td.textContent = "Nenhuma pessoa cadastrada ainda.";

        tr.appendChild(td);
        tabelaPessoas.appendChild(tr);

        return;
    }

    // Percorre o array de pessoas
    pessoas.forEach(function (pessoa) {

        const linha = criarLinha(pessoa);
        tabelaPessoas.appendChild(linha);

    });
}

/* 5. Funções de negócio */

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
function formatar(valor, casasDecimais) {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: casasDecimais,
        maximumFractionDigits: casasDecimais
    });
}

/* 6. Captura dos dados do formulário */

function lerFormulario() {

    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };

}

/* 7. Função para adicionar pessoa */

function adicionarPessoa(dados) {

    const pessoa = {
        id: gerarCodigo(),
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso
    };

    pessoas.push(pessoa);

    salvarDados();
}

/* 8. Salvar dados no localStorage */

function salvarDados() {

    localStorage.setItem(
        chavePessoas,
        JSON.stringify(pessoas)
    );

}

/* 9. Apagar pessoa */

function apagarPessoa(id) {

    pessoas = pessoas.filter(function (pessoa) {
        return pessoa.id !== id;
    });

    salvarDados();
    render();

}

/* 10. Limpar mensagem de erro */

function limparErro() {

    mensagemDeErro.textContent = "";
    mensagemDeErro.style.display = "none";

}

/* 11. Mostrar mensagem de erro */

function mostrarErro(mensagem) {

    mensagemDeErro.textContent = mensagem;
    mensagemDeErro.style.display = "block";

}

/* 12. Validar os dados */

function validarDados(dados) {

    if (dados.nome.length < 2) {
        mostrarErro("Informe um nome com pelo menos 2 caracteres.");
        return false;
    }

    if (!Number.isInteger(dados.idade) || dados.idade <= 0) {
        mostrarErro("Informe uma idade válida.");
        return false;
    }

    if (!Number.isFinite(dados.altura) || dados.altura <= 0) {
        mostrarErro("Informe uma altura válida.");
        return false;
    }

    if (!Number.isFinite(dados.peso) || dados.peso <= 0) {
        mostrarErro("Informe um peso válido.");
        return false;
    }

    limparErro();
    return true;

}

/* 13. Evento de envio do formulário */

formPessoa.addEventListener("submit", function (evento) {

    evento.preventDefault();

    // Captura os dados
    const dados = lerFormulario();

    // Valida os dados
    if (!validarDados(dados)) {
        return;
    }

    // Adiciona a pessoa
    adicionarPessoa(dados);

    // Limpa o formulário
    formPessoa.reset();

    // Atualiza a tabela
    render();

    // Limpa mensagens de erro
    limparErro();

});

/* 14. Inicialização do sistema */

// Exibe os registros salvos ao abrir a página
render();
