
const chavePessoas = "pessoas";

let pessoas = [];
let proximoId = 0;

// Referências do HTML
const formPessoa = document.getElementById("formPessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");
const listaPessoas = document.getElementById("listaPessoas");
const mensagemDeErro = document.getElementById("erro");

// Calcular IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classificar IMC
function classificarIMC(imc) {

    if (imc < 18.5) {
        return {
            texto: "Abaixo do peso",
            classe: "atencao"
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
            classe: "atencao"
        };
    }

    return {
        texto: "Obesidade",
        classe: "perigo"
    };
}

// Formatar valores
function formatar(valor, casas) {
    return Number(valor).toFixed(casas);
}

// Criar linha da tabela
function criarLinha(pessoa) {

    const linha = document.createElement("tr");

    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);

    const dados = [
        pessoa.nome,
        pessoa.idade,
        formatar(pessoa.altura, 2) + " m",
        formatar(pessoa.peso, 1) + " KG",
        formatar(imc, 1)
    ];

    dados.forEach(valor => {
        const td = document.createElement("td");
        td.textContent = valor;
        linha.appendChild(td);
    });

    const tdClassificacao = document.createElement("td");

    const selo = document.createElement("span");

    selo.classList.add("selo", classificacao.classe);

    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);

    linha.appendChild(tdClassificacao);

    // Botão excluir
    const tdAcao = document.createElement("td");

    const botao = document.createElement("button");

    botao.textContent = "Excluir";
    botao.classList.add("excluir");

    botao.addEventListener("click", function() {
        excluirPessoa(pessoa.id);
    });

    tdAcao.appendChild(botao);
    linha.appendChild(tdAcao);

    return linha;
}

// Renderizar tabela
function render() {

    listaPessoas.innerHTML = "";

    pessoas.forEach(pessoa => {
        listaPessoas.appendChild(criarLinha(pessoa));
    });
}

// Ler formulário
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

    if (!Number.isInteger(dados.idade) ||
        dados.idade < 1 || dados.idade > 120) {
        return "A idade deve ser entre 1 e 120.";
    }

    if (!Number.isFinite(dados.altura) ||
        dados.altura < 0.5 || dados.altura > 2.5) {
        return "A altura deve estar entre 0,5 e 2,5 metros.";
    }

    if (!Number.isFinite(dados.peso) ||
        dados.peso < 2 || dados.peso > 500) {
        return "O peso deve estar entre 2 e 500 KG.";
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
        id: ++proximoId,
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

    const dados = localStorage.getItem(chavePessoas);

    if (!dados) {
        return [];
    }

    try {

        const resultado = JSON.parse(dados);

        if (Array.isArray(resultado)) {
            return resultado;
        }

        return [];

    } catch (erro) {

        console.error("Erro ao carregar os dados:", erro);

        return [];
    }
}

// Ajustar contador de ID
function ajustarContador() {

    let maior = 0;

    pessoas.forEach(pessoa => {

        if (pessoa.id > maior) {
            maior = pessoa.id;
        }

    });

    proximoId = maior;
}

// Excluir pessoa
function excluirPessoa(id) {

    pessoas = pessoas.filter(pessoa => pessoa.id !== id);

    salvar();
    render();
}

// Evento do formulário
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

// Inicialização do sistema
pessoas = carregarPessoas();

ajustarContador();

render();
