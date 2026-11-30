
let codigo = 0;

let pessoas = [];

const chavePessoas = "pessoas";

const tabelaPessoas = document.getElementById("tabelaPessoas");
const formPessoa = document.getElementById("formPessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");
const mensagemDeErro = document.getElementById("erro");

// Função para gerar código
function gerarCodigo() {
    return ++codigo;
}

// Função para criar uma célula da tabela
function criarCelula(conteudo) {
    const td = document.createElement("td");
    td.textContent = conteudo;
    return td;
}

// Função para criar uma linha da tabela
function criarLinha(pessoa) {
    const tr = document.createElement("tr");

    tr.dataset.id = pessoa.id;

    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);

    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(pessoa.idade + " anos"));

    tr.appendChild(
        criarCelula(formatar(pessoa.altura, 2) + " m")
    );

    tr.appendChild(
        criarCelula(formatar(pessoa.peso, 1) + " kg")
    );

    tr.appendChild(
        criarCelula(formatar(imc, 1))
    );

    const tdClassificacao = document.createElement("td");
    const selo = document.createElement("span");

    selo.classList.add("selo", classificacao.classe);
    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);
    tr.appendChild(tdClassificacao);

    const tdAcoes = document.createElement("td");
    const btnApagar = document.createElement("button");

    btnApagar.textContent = "Apagar";
    btnApagar.classList.add("btn-apagar");

    btnApagar.addEventListener("click", function() {
        apagarPessoa(pessoa.id);
    });

    tdAcoes.appendChild(btnApagar);
    tr.appendChild(tdAcoes);

    return tr;
}

// Função para renderizar a tabela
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
        const linha = criarLinha(pessoa);
        tabelaPessoas.appendChild(linha);
    });
}

// Função para calcular o IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Função para classificar o IMC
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

// Função para formatar números
function formatar(valor, casasDecimais) {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: casasDecimais,
        maximumFractionDigits: casasDecimais
    });
}

// Função para ler o formulário
function lerFormulario() {
    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };
}

// Função para adicionar pessoa
function adicionarPessoa(dados) {
    const pessoa = {
        id: gerarCodigo(),
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso
    };

    pessoas.push(pessoa);
}

// Função para validar os dados
function validarDados(dados) {
    if (dados.nome.length < 2) {
        return "Informe o nome com no mínimo duas letras.";
    }

    if (
        !Number.isInteger(dados.idade) ||
        dados.idade < 1 ||
        dados.idade > 120
    ) {
        return "A idade deve ser um número inteiro entre 1 e 120.";
    }

    if (
        !Number.isFinite(dados.altura) ||
        dados.altura < 0.5 ||
        dados.altura > 2.5
    ) {
        return "A altura deve estar entre 0,50 m e 2,50 m.";
    }

    if (
        !Number.isFinite(dados.peso) ||
        dados.peso < 2 ||
        dados.peso > 500
    ) {
        return "O peso deve estar entre 2 kg e 500 kg.";
    }

    return "";
}

// Função para mostrar erro
function mostrarErro(mensagem) {
    mensagemDeErro.hidden = false;
    mensagemDeErro.textContent = mensagem;
}

// Função para limpar erro
function limparErro() {
    mensagemDeErro.hidden = true;
    mensagemDeErro.textContent = "";
}

// Função para salvar dados
function salvar() {
    try {
        localStorage.setItem(
            chavePessoas,
            JSON.stringify(pessoas)
        );

    } catch (erro) {
        console.error("Erro ao salvar os dados:", erro);

        mostrarErro(
            "Não foi possível salvar os dados no navegador."
        );
    }
}

// Função para carregar pessoas
function carregarPessoas() {
    const dadosSalvos = localStorage.getItem(chavePessoas);

    if (dadosSalvos === null) {
        return [];
    }

    try {
        const dados = JSON.parse(dadosSalvos);

        if (Array.isArray(dados)) {
            return dados;
        }

        console.error("Os dados salvos não são uma lista válida.");
        return [];

    } catch (erro) {
        console.error("Erro ao carregar os dados:", erro);
        return [];
    }
}

// Função para ajustar o contador de códigos
function ajustarContadorCodigo() {
    let maior = 0;

    pessoas.forEach(function(pessoa) {
        if (
            Number.isInteger(pessoa.id) &&
            pessoa.id > maior
        ) {
            maior = pessoa.id;
        }
    });

    codigo = maior;
}

// Função para apagar pessoa
function apagarPessoa(id) {
    const confirmar = confirm(
        "Deseja realmente apagar este paciente?"
    );

    if (!confirmar) {
        return;
    }

    pessoas = pessoas.filter(function(pessoa) {
        return pessoa.id !== id;
    });

    salvar();
    render();
}

// Evento de envio do formulário
formPessoa.addEventListener("submit", function(e) {
    e.preventDefault();

    const dados = lerFormulario();
    const erro = validarDados(dados);

    if (erro !== "") {
        mostrarErro(erro);
        return;
    }

    limparErro();

    adicionarPessoa(dados);

    salvar();

    formPessoa.reset();
    inputNome.focus();

    render();
});

// Evento de limpeza do formulário
formPessoa.addEventListener("reset", function() {
    limparErro();
});

// Carregar dados ao abrir a página
pessoas = carregarPessoas();

ajustarContadorCodigo();

render();
