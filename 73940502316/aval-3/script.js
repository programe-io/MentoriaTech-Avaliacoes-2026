
// ------------------------------------
// CONFIGURAÇÕES INICIAIS
// ------------------------------------

// Chave utilizada para salvar os pacientes
const CHAVE_PESSOAS = "pessoas";

// Contador para gerar os códigos dos pacientes
let contadorCodigo = 0;

// Referências dos elementos HTML
const formPessoa = document.getElementById("form-pessoa");

const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");

const tabelaPessoas = document.getElementById("tabela-pessoas");

const mensagemDeErro = document.getElementById("erro");


// ------------------------------------
// FUNÇÕES DE ARMAZENAMENTO
// ------------------------------------

// Função para salvar os pacientes no localStorage
function salvar() {

    localStorage.setItem(
        CHAVE_PESSOAS,
        JSON.stringify(pessoas)
    );

}

// Função para carregar os pacientes salvos
function carregarPessoas() {

    const dadosSalvos = localStorage.getItem(CHAVE_PESSOAS);

    // Se não existir nenhum dado salvo
    if (dadosSalvos === null) {
        return [];
    }

    try {

        const dados = JSON.parse(dadosSalvos);

        // Verificar se o conteúdo salvo é uma lista
        if (Array.isArray(dados)) {
            return dados;
        }

        console.warn("Os dados salvos não são uma lista.");

        return [];

    } catch (erro) {

        console.error("Erro ao carregar os pacientes:", erro);

        return [];

    }

}


// ------------------------------------
// GERAÇÃO DE CÓDIGOS
// ------------------------------------

// Função para gerar o código de cada paciente
function gerarCodigo() {

    contadorCodigo++;

    return contadorCodigo;

}

// Ajustar o contador de acordo com os pacientes salvos
function ajustarContadorCodigo() {

    let maior = 0;

    pessoas.forEach(function(pessoa) {

        if (Number(pessoa.id) > maior) {
            maior = Number(pessoa.id);
        }

    });

    contadorCodigo = maior;

}


// ------------------------------------
// CRIAÇÃO DA TABELA
// ------------------------------------

// Função para criar uma célula
function criarCelula(texto, classe = "") {

    const td = document.createElement("td");

    td.textContent = texto;

    if (classe !== "") {
        td.classList.add(classe);
    }

    return td;

}


// Função para criar uma linha da tabela
function criarLinha(pessoa) {

    const tr = document.createElement("tr");

    // Guardar o ID da pessoa
    tr.dataset.id = pessoa.id;

    // Calcular o IMC
    const imc = calcularIMC(
        pessoa.peso,
        pessoa.altura
    );

    // Classificar o IMC
    const classificacao = classificarIMC(imc);

    // Nome
    tr.appendChild(
        criarCelula(pessoa.nome)
    );

    // Idade
    tr.appendChild(
        criarCelula(pessoa.idade.toString())
    );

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

    // Coluna de classificação
    const tdClassificacao = document.createElement("td");

    const selo = document.createElement("span");

    selo.classList.add("selo");
    selo.classList.add(classificacao.classe);

    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);

    tr.appendChild(tdClassificacao);

    // Coluna de ações
    tr.appendChild(
        criarCelula("-")
    );

    return tr;

}


// Função para atualizar a tabela
function render() {

    // Limpar a tabela
    tabelaPessoas.innerHTML = "";

    // Verificar se existem pacientes cadastrados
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

    // Percorrer os pacientes cadastrados
    pessoas.forEach(function(pessoa) {

        const linha = criarLinha(pessoa);

        tabelaPessoas.appendChild(linha);

    });

}


// ------------------------------------
// FUNÇÕES DE REGRA DE NEGÓCIO
// ------------------------------------

// Calcular o IMC
function calcularIMC(peso, altura) {

    return peso / (altura * altura);

}


// Classificar o IMC
function classificarIMC(imc) {

    if (imc < 18.5) {

        return {
            texto: "Abaixo do peso",
            classe: "abaixo-peso"
        };

    }

    if (imc < 25) {

        return {
            texto: "Peso normal",
            classe: "peso-normal"
        };

    }

    if (imc < 30) {

        return {
            texto: "Sobrepeso",
            classe: "sobrepeso"
        };

    }

    if (imc < 35) {

        return {
            texto: "Obesidade grau I",
            classe: "obesidade"
        };

    }

    if (imc < 40) {

        return {
            texto: "Obesidade grau II",
            classe: "obesidade"
        };

    }

    return {
        texto: "Obesidade grau III",
        classe: "obesidade"
    };

}


// Formatar números no padrão brasileiro
function formatar(valor, casasDecimais = 2) {

    return valor.toLocaleString("pt-BR", {

        minimumFractionDigits: casasDecimais,
        maximumFractionDigits: casasDecimais

    });

}


// ------------------------------------
// LEITURA DO FORMULÁRIO
// ------------------------------------

// Capturar os dados digitados pelo usuário
function lerFormulario() {

    return {

        nome: inputNome.value.trim(),

        idade: Number(inputIdade.value),

        altura: Number(inputAltura.value),

        peso: Number(inputPeso.value)

    };

}


// ------------------------------------
// VALIDAÇÃO DOS DADOS
// ------------------------------------

// Verificar se os dados estão corretos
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

        return "A altura deve estar entre 0,5 e 2,5 metros.";

    }

    if (
        !Number.isFinite(dados.peso) ||
        dados.peso < 2 ||
        dados.peso > 500
    ) {

        return "O peso deve estar entre 2 e 500 kg.";

    }

    // Se estiver tudo correto, retorna vazio
    return "";

}


// ------------------------------------
// MENSAGENS DE ERRO
// ------------------------------------

// Mostrar mensagem de erro
function mostrarErro(mensagem) {

    mensagemDeErro.textContent = mensagem;

    mensagemDeErro.hidden = false;

}

// Limpar mensagem de erro
function limparErro() {

    mensagemDeErro.textContent = "";

    mensagemDeErro.hidden = true;

}


// ------------------------------------
// ADICIONAR PESSOA
// ------------------------------------

// Função para adicionar um paciente à lista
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


// ------------------------------------
// EVENTO DO FORMULÁRIO
// ------------------------------------

formPessoa.addEventListener("submit", function(event) {

    // Impedir que a página seja recarregada
    event.preventDefault();

    // Ler os dados do formulário
    const dados = lerFormulario();

    // Validar os dados recebidos
    const erro = validarDados(dados);

    // Se existir algum erro, mostrar a mensagem
    if (erro !== "") {

        mostrarErro(erro);

        return;

    }

    // Limpar mensagens anteriores
    limparErro();

    // Guardar a lista antiga caso ocorra falha ao salvar
    const pessoasAnteriores = [...pessoas];

    try {

        // Adicionar o paciente
        adicionarPessoa(dados);

        // Salvar no localStorage
        salvar();

    } catch (erro) {

        // Restaurar a lista se não conseguir salvar
        pessoas = pessoasAnteriores;

        mostrarErro("Não foi possível salvar o paciente no navegador.");

        console.error("Erro ao salvar:", erro);

        return;

    }

    // Atualizar a tabela
    render();

    // Limpar os campos
    formPessoa.reset();

    // Voltar o cursor para o nome
    inputNome.focus();

})