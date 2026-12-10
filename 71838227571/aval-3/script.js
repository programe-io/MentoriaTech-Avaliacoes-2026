
// Array de pessoas

let pessoas = [];


// Contador de códigos

let contadorCodigo = 0;


// Chave utilizada no localStorage

const CHAVE_PESSOAS = "pessoas";


// Referências dos elementos HTML

const formPessoa = document.getElementById("formPessoa");

const inputNome = document.getElementById("nome");

const inputIdade = document.getElementById("idade");

const inputAltura = document.getElementById("altura");

const inputPeso = document.getElementById("peso");

const mensagemDeErro = document.getElementById("erro");

const listaPessoas = document.getElementById("listaPessoas");


// 1. Função para calcular o IMC

function calcularIMC(peso, altura) {

    return peso / (altura * altura);

}


// 2. Função para classificar o IMC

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

    } else {

        return {
            texto: "Obesidade",
            classe: "obesidade"
        };

    }

}


// 3. Função para formatar números

function formatar(valor, casas) {

    return valor.toFixed(casas);

}


// 4. Função para criar uma linha da tabela

function criarLinha(pessoa) {

    const linha = document.createElement("tr");


    // Código

    const tdCodigo = document.createElement("td");

    tdCodigo.textContent = pessoa.id;


    // Nome

    const tdNome = document.createElement("td");

    tdNome.textContent = pessoa.nome;


    // Idade

    const tdIdade = document.createElement("td");

    tdIdade.textContent = pessoa.idade + " anos";


    // Altura

    const tdAltura = document.createElement("td");

    tdAltura.textContent = formatar(pessoa.altura, 2) + " m";


    // Peso

    const tdPeso = document.createElement("td");

    tdPeso.textContent = formatar(pessoa.peso, 1) + " kg";


    // IMC

    const imc = calcularIMC(
        pessoa.peso,
        pessoa.altura
    );

    const tdIMC = document.createElement("td");

    tdIMC.textContent = formatar(imc, 1);


    // Classificação

    const classificacao = classificarIMC(imc);

    const tdClassificacao = document.createElement("td");

    const selo = document.createElement("span");

    selo.classList.add("selo", classificacao.classe);

    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);


    // Botão excluir

    const tdAcao = document.createElement("td");

    const botaoExcluir = document.createElement("button");

    botaoExcluir.textContent = "Apagar";

    botaoExcluir.className = "btn-excluir";

    botaoExcluir.onclick = function() {

        apagarPessoa(pessoa.id);

    };

    tdAcao.appendChild(botaoExcluir);


    // Adicionando elementos na linha

    linha.appendChild(tdCodigo);

    linha.appendChild(tdNome);

    linha.appendChild(tdIdade);

    linha.appendChild(tdAltura);

    linha.appendChild(tdPeso);

    linha.appendChild(tdIMC);

    linha.appendChild(tdClassificacao);

    linha.appendChild(tdAcao);


    return linha;

}


// 5. Função para renderizar a tabela

function render() {

    listaPessoas.innerHTML = "";

    pessoas.forEach(function(pessoa) {

        const linha = criarLinha(pessoa);

        listaPessoas.appendChild(linha);

    });

    document.getElementById("totalPessoas").textContent =
        "Total de pacientes: " + pessoas.length;

}


// 6. Função para ler os dados do formulário

function lerFormulario() {

    return {

        nome: inputNome.value.trim(),

        idade: Number(inputIdade.value),

        altura: Number(inputAltura.value),

        peso: Number(inputPeso.value)

    };

}


// 7. Função para validar os dados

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


// 8. Função para mostrar erro

function mostrarErro(mensagem) {

    mensagemDeErro.textContent = mensagem;

    mensagemDeErro.hidden = false;

}


// 9. Função para limpar erro

function limparErro() {

    mensagemDeErro.textContent = "";

    mensagemDeErro.hidden = true;

}


// 10. Função para adicionar pessoa

function adicionarPessoa(dados) {

    contadorCodigo++;

    const novaPessoa = {

        id: contadorCodigo,

        nome: dados.nome,

        idade: dados.idade,

        altura: dados.altura,

        peso: dados.peso

    };

    pessoas.push(novaPessoa);

    salvar();

    render();

}


// 11. Função para salvar no localStorage

function salvar() {

    try {

        localStorage.setItem(
            CHAVE_PESSOAS,
            JSON.stringify(pessoas)
        );

    } catch (erro) {

        console.error("Erro ao salvar os dados:", erro);

        mostrarErro(
            "Não foi possível salvar os dados no navegador."
        );

    }

}


// 12. Função para carregar pessoas salvas

function carregarPessoas() {

    const dadosSalvos = localStorage.getItem(CHAVE_PESSOAS);

    if (!dadosSalvos) {

        return [];

    }

    try {

        const dados = JSON.parse(dadosSalvos);

        if (Array.isArray(dados)) {

            return dados.filter(function(pessoa) {

                return (
                    pessoa &&
                    Number.isInteger(pessoa.id) &&
                    pessoa.id > 0 &&
                    typeof pessoa.nome === "string" &&
                    Number.isInteger(pessoa.idade) &&
                    Number.isFinite(pessoa.altura) &&
                    Number.isFinite(pessoa.peso)
                );

            });

        }

        return [];

    } catch (erro) {

        console.error("Erro ao carregar os dados:", erro);

        return [];

    }

}


// 13. Função para ajustar o contador de código

function ajustarContador() {

    let maior = 0;

    pessoas.forEach(function(pessoa) {

        if (pessoa.id > maior) {

            maior = pessoa.id;

        }

    });

    contadorCodigo = maior;

}


// 14. Função para apagar pessoa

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


// 15. Evento de envio do formulário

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

    formPessoa.reset();

    inputNome.focus();

});


// 16. Inicialização da aplicação

pessoas = carregarPessoas();

ajustarContador();

render();
