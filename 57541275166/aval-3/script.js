
// ==========================================
// PROJETO FICHA DE ANAMNESE
// MENTORIA TECH
// ==========================================


// 1. LISTA DE PESSOAS

const chavePessoas = "pessoas";

let pessoas = [];
let proximoCodigo = 1;


// 2. ELEMENTOS HTML

const formPessoa = document.getElementById("formPessoa");

const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");

const tabelaPessoas = document.getElementById("tabelaPessoas");
const mensagemDeErro = document.getElementById("erro");


// 3. FUNÇÃO PARA CALCULAR O IMC

function calcularIMC(peso, altura) {

    return peso / (altura * altura);

}


// 4. FUNÇÃO PARA CLASSIFICAR O IMC

function classificarIMC(imc) {

    if (imc < 18.5) {

        return {
            texto: "Abaixo do peso",
            classe: "baixo-peso"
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

    } else {

        return {
            texto: "Obesidade",
            classe: "obesidade"
        };

    }

}


// 5. FUNÇÃO PARA FORMATAR VALORES

function formatar(valor, casas) {

    return Number(valor).toFixed(casas);

}


// 6. FUNÇÃO PARA CRIAR UMA LINHA NA TABELA

function criarLinha(pessoa) {

    const linha = document.createElement("tr");

    const imc = calcularIMC(pessoa.peso, pessoa.altura);

    const classificacao = classificarIMC(imc);


    // Nome

    const nome = document.createElement("td");

    nome.textContent = pessoa.nome;

    linha.appendChild(nome);


    // Idade

    const idade = document.createElement("td");

    idade.textContent = pessoa.idade;

    linha.appendChild(idade);


    // Altura

    const altura = document.createElement("td");

    altura.textContent = formatar(pessoa.altura, 2) + " m";

    linha.appendChild(altura);


    // Peso

    const peso = document.createElement("td");

    peso.textContent = formatar(pessoa.peso, 1) + " KG";

    linha.appendChild(peso);


    // IMC

    const tdIMC = document.createElement("td");

    tdIMC.textContent = formatar(imc, 1);

    linha.appendChild(tdIMC);


    // Classificação

    const tdClassificacao = document.createElement("td");

    const selo = document.createElement("span");

    selo.classList.add("selo", classificacao.classe);

    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);

    linha.appendChild(tdClassificacao);


    return linha;

}


// 7. FUNÇÃO PARA RENDERIZAR A TABELA

function render() {

    tabelaPessoas.innerHTML = "";

    pessoas.forEach(function(pessoa) {

        const linha = criarLinha(pessoa);

        tabelaPessoas.appendChild(linha);

    });

}


// 8. FUNÇÃO PARA LER O FORMULÁRIO

function lerFormulario() {

    return {

        nome: inputNome.value.trim(),

        idade: Number(inputIdade.value),

        altura: Number(inputAltura.value),

        peso: Number(inputPeso.value)

    };

}


// 9. FUNÇÃO PARA VALIDAR OS DADOS

function validarDados(dados) {

    if (dados.nome.length < 2) {

        return "Informe um nome com no mínimo duas letras.";

    }

    if (!Number.isInteger(dados.idade) ||
        dados.idade < 1 ||
        dados.idade > 120) {

        return "A idade deve ser um número inteiro entre 1 e 120.";

    }

    if (!Number.isFinite(dados.altura) ||
        dados.altura < 0.5 ||
        dados.altura > 2.5) {

        return "A altura deve estar entre 0,5 e 2,5 metros.";

    }

    if (!Number.isFinite(dados.peso) ||
        dados.peso < 2 ||
        dados.peso > 500) {

        return "O peso deve estar entre 2 e 500 kg.";

    }

    return "";

}


// 10. FUNÇÃO PARA MOSTRAR ERRO

function mostrarErro(mensagem) {

    mensagemDeErro.textContent = mensagem;

    mensagemDeErro.hidden = false;

}


// 11. FUNÇÃO PARA LIMPAR ERRO

function limparErro() {

    mensagemDeErro.textContent = "";

    mensagemDeErro.hidden = true;

}


// 12. FUNÇÃO PARA ADICIONAR PESSOA

function adicionarPessoa(dados) {

    const pessoa = {

        id: proximoCodigo++,

        nome: dados.nome,

        idade: dados.idade,

        altura: dados.altura,

        peso: dados.peso

    };

    pessoas.push(pessoa);

}


// 13. FUNÇÃO PARA SALVAR NO LOCALSTORAGE

function salvar() {

    localStorage.setItem(

        chavePessoas,

        JSON.stringify(pessoas)

    );

}


// 14. FUNÇÃO PARA CARREGAR PESSOAS SALVAS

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

        console.error("Erro ao carregar pessoas:", erro);

        return [];

    }

}


// 15. FUNÇÃO PARA AJUSTAR O CONTADOR DE CÓDIGO

function ajustarContadorCodigo() {

    let maior = 0;

    pessoas.forEach(function(pessoa) {

        if (Number.isInteger(pessoa.id) && pessoa.id > maior) {

            maior = pessoa.id;

        }

    });

    proximoCodigo = maior + 1;

}


// 16. EVENTO DE ENVIO DO FORMULÁRIO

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


// 17. INICIALIZAÇÃO DA APLICAÇÃO

pessoas = carregarPessoas();

ajustarContadorCodigo();

render();


// ==========================================
// FIM DO PROJETO
// ==========================================
