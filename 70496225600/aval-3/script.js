
// Elementos do HTML
const formPessoa = document.getElementById("formPessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");
const mensagemDeErro = document.getElementById("erro");
const corpoTabela = document.getElementById("corpoTabela");

// Armazenamento
const chavePessoas = "pessoas";
let pessoas = [];
let proximoId = 1;


// Calcular IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}


// Classificar IMC
function classificarIMC(imc) {

    if (imc < 18.5) {
        return {
            texto: "Baixo peso",
            classe: "baixo-peso"
        };
    }

    if (imc < 25) {
        return {
            texto: "Peso normal",
            classe: "normal"
        };
    }

    if (imc < 30) {
        return {
            texto: "Sobrepeso",
            classe: "sobrepeso"
        };
    }

    return {
        texto: "Obesidade",
        classe: "obesidade"
    };
}


// Formatar números
function formatar(valor, casas) {
    return valor.toFixed(casas);
}


// Criar uma linha da tabela
function criarLinha(pessoa) {

    const linha = document.createElement("tr");

    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);

    const valores = [
        pessoa.id,
        pessoa.nome,
        pessoa.idade,
        formatar(pessoa.altura, 2) + " m",
        formatar(pessoa.peso, 1) + " kg",
        formatar(imc, 1)
    ];

    valores.forEach(function(valor) {
        const coluna = document.createElement("td");
        coluna.textContent = valor;
        linha.appendChild(coluna);
    });

    // Coluna de classificação
    const tdClassificacao = document.createElement("td");

    const selo = document.createElement("span");
    selo.classList.add("selo", classificacao.classe);
    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);
    linha.appendChild(tdClassificacao);

    // Botão apagar
    const tdAcao = document.createElement("td");
    const botaoApagar = document.createElement("button");

    botaoApagar.textContent = "Apagar";
    botaoApagar.classList.add("botao-apagar");

    botaoApagar.addEventListener("click", function() {
        apagarPessoa(pessoa.id);
    });

    tdAcao.appendChild(botaoApagar);
    linha.appendChild(tdAcao);

    return linha;
}


// Renderizar tabela
function render() {

    corpoTabela.innerHTML = "";

    pessoas.forEach(function(pessoa) {
        const linha = criarLinha(pessoa);
        corpoTabela.appendChild(linha);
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
        return "Informe um nome com no mínimo 2 letras.";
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
        return "A altura deve estar entre 0,5 e 2,5 metros.";
    }

    if (
        !Number.isFinite(dados.peso) ||
        dados.peso < 2 ||
        dados.peso > 500
    ) {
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
    mensagemDeErro.textContent = "";
    mensagemDeErro.hidden = true;
}


// Adicionar pessoa
function adicionarPessoa(dados) {

    const pessoa = {
        id: proximoId++,
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso
    };

    pessoas.push(pessoa);
}


// Salvar no localStorage
function salvar() {

    localStorage.setItem(
        chavePessoas,
        JSON.stringify(pessoas)
    );
}


// Carregar pessoas salvas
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

        return [];

    } catch (erro) {

        console.error("Erro ao carregar os dados:", erro);
        return [];
    }
}


// Ajustar contador de códigos
function ajustarContador() {

    let maior = 0;

    pessoas.forEach(function(pessoa) {

        if (
            Number.isInteger(pessoa.id) &&
            pessoa.id > maior
        ) {
            maior = pessoa.id;
        }
    });

    proximoId = maior + 1;
}


// Apagar pessoa
function apagarPessoa(id) {

    pessoas = pessoas.filter(function(pessoa) {
        return pessoa.id !== id;
    });

    salvar();
    render();
}


// Evento de envio do formulário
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

    formPessoa.reset();

    inputNome.focus();

    render();

});


// Inicialização da aplicação
pessoas = carregarPessoas();

ajustarContador();

render();
