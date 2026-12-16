/* Projeto Ficha de Anamnese */

// Elementos do formulário
const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const tabelaPessoas = document.getElementById("tabela-pessoas");
const mensagemDeErro = document.getElementById("erro");

// Contador dos códigos
let contadorCodigo = 0;

// Lista de pessoas
const CHAVE_PESSOAS = "pessoas";

let pessoas = carregarPessoas();

// Gerar código automaticamente
function gerarCodigo() {
    contadorCodigo++;
    return contadorCodigo;
}

// Calcular IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classificar IMC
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

// Formatar números
function formatar(valor, casas) {
    return valor.toFixed(casas);
}

// Criar linha da tabela
function criarLinha(pessoa) {
    const linha = document.createElement("tr");

    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);

    const nome = document.createElement("td");
    nome.textContent = pessoa.nome;

    const idade = document.createElement("td");
    idade.textContent = pessoa.idade;

    const altura = document.createElement("td");
    altura.textContent = formatar(pessoa.altura, 2) + " m";

    const peso = document.createElement("td");
    peso.textContent = formatar(pessoa.peso, 1) + " kg";

    const valorIMC = document.createElement("td");
    valorIMC.textContent = formatar(imc, 1);

    const colunaClassificacao = document.createElement("td");

    const selo = document.createElement("span");
    selo.classList.add("selo", classificacao.classe);
    selo.textContent = classificacao.texto;

    colunaClassificacao.appendChild(selo);

    const acoes = document.createElement("td");
    const botaoExcluir = document.createElement("button");

    botaoExcluir.textContent = "Excluir";

    botaoExcluir.addEventListener("click", function() {
        excluirPessoa(pessoa.id);
    });

    acoes.appendChild(botaoExcluir);

    linha.appendChild(nome);
    linha.appendChild(idade);
    linha.appendChild(altura);
    linha.appendChild(peso);
    linha.appendChild(valorIMC);
    linha.appendChild(colunaClassificacao);
    linha.appendChild(acoes);

    return linha;
}

// Renderizar tabela
function render() {
    tabelaPessoas.innerHTML = "";

    pessoas.forEach(function(pessoa) {
        const linha = criarLinha(pessoa);
        tabelaPessoas.appendChild(linha);
    });
}

// Ler dados do formulário
function lerFormulario() {
    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };
}

// Validar dados
function validarDados(dados) {
    if (dados.nome.length < 2) {
        return "Informe o nome com no mínimo duas letras.";
    }

    if (!Number.isInteger(dados.idade) || dados.idade < 1 || dados.idade > 120) {
        return "A idade deve ser um número inteiro entre 1 e 120.";
    }

    if (!Number.isFinite(dados.altura) || dados.altura < 0.5 || dados.altura > 2.5) {
        return "A altura deve estar entre 0,5 e 2,5 metros.";
    }

    if (!Number.isFinite(dados.peso) || dados.peso < 2 || dados.peso > 500) {
        return "O peso deve estar entre 2 e 500 kg.";
    }

    return "";
}

// Mostrar erro
function mostrarErro(mensagem) {
    mensagemDeErro.textContent = mensagem;
    mensagemDeErro.hidden = false;
}

// Limpar erro
function limparErro() {
    mensagemDeErro.hidden = true;
    mensagemDeErro.textContent = "";
}

// Adicionar pessoa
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

// Excluir pessoa
function excluirPessoa(id) {
    pessoas = pessoas.filter(function(pessoa) {
        return pessoa.id !== id;
    });

    salvar();
    render();
}

// Salvar no localStorage
function salvar() {
    localStorage.setItem(CHAVE_PESSOAS, JSON.stringify(pessoas));
}

// Carregar pessoas salvas
function carregarPessoas() {
    const dadosSalvos = localStorage.getItem(CHAVE_PESSOAS);

    if (dadosSalvos === null) {
        return [];
    }

    try {
        const lista = JSON.parse(dadosSalvos);

        if (Array.isArray(lista)) {
            return lista;
        }

        return [];
    } catch (erro) {
        console.log("Erro ao carregar os dados.");
        return [];
    }
}

// Ajustar contador de códigos
function ajustarContador() {
    let maior = 0;

    pessoas.forEach(function(pessoa) {
        if (pessoa.id > maior) {
            maior = pessoa.id;
        }
    });

    contadorCodigo = maior;
}

// Enviar formulário
formPessoa.addEventListener("submit", function(event) {
    event.preventDefault();

    const dados = lerFormulario();
    const erro = validarDados(dados);

    if (erro !== "") {
        mostrarErro(erro);
        return;
    }

    limparErro();

    adicionarPessoa(dados);
    salvar();
    render();

    formPessoa.reset();
    inputNome.focus();
});

// Iniciar aplicação
ajustarContador();
render();

