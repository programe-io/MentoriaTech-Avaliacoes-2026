const formPessoa = document.getElementById("form-pessoa");
const btnCalcular = document.getElementById("btn-calcular");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");

const erro = document.getElementById("erro");
const resultado = document.getElementById("resultado");
const nomeResultado = document.getElementById("nome-resultado");
const imcResultado = document.getElementById("imc-resultado");
const classificacaoResultado = document.getElementById("classificacao");
const observacao = document.getElementById("observacao");
const tabelaPessoas = document.getElementById("tabela-pessoas");

let pessoas = [];
let proximoId = 1;
const CHAVE_STORAGE = "pessoas-cadastradas";

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 18.5) {
        return "Abaixo do peso";
    } else if (imc < 25) {
        return "Peso normal";
    } else if (imc < 30) {
        return "Sobrepeso";
    } else {
        return "Obesidade";
    }
}

function obterTextoClassificacao(idade, imc) {
    if (idade < 18) {
        return "Não aplicável (< 18 anos)";
    }
    return classificarIMC(imc);
}

function formatar(valor, casas = 1) {
    return Number(valor).toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}

function lerFormulario() {
    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(String(inputAltura.value).replace(",", ".")),
        peso: Number(String(inputPeso.value).replace(",", "."))
    };
}

function validarDados(dados) {
    if (dados.nome.length < 2) {
        return "Digite um nome com pelo menos 2 caracteres.";
    }
    if (!Number.isInteger(dados.idade) || dados.idade < 1 || dados.idade > 120) {
        return "Digite uma idade válida.";
    }
    if (!Number.isFinite(dados.altura) || dados.altura < 0.5 || dados.altura > 2.5) {
        return "Digite uma altura entre 0,5 e 2,5 metros.";
    }
    if (!Number.isFinite(dados.peso) || dados.peso < 2 || dados.peso > 500) {
        return "Digite um peso válido.";
    }
    return "";
}

function mostrarErro(mensagem) {
    erro.textContent = mensagem;
    erro.hidden = false;
    erro.style.display = "block";
}

function limparErro() {
    erro.textContent = "";
    erro.hidden = true;
    erro.style.display = "none";
}

function adicionarPessoa(dados) {
    const pessoa = {
        id: proximoId,
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso
    };
    pessoas.push(pessoa);
    proximoId++;
}

function exibirResultado(pessoa) {
    const imc = calcularIMC(pessoa.peso, pessoa.altura);

    nomeResultado.textContent = "Nome: " + pessoa.nome;
    imcResultado.textContent = "Seu IMC é: " + formatar(imc);

    if (pessoa.idade < 18) {
        classificacaoResultado.textContent = "Classificação: não aplicável pela tabela adulta.";
        observacao.textContent = "Para menores de 18 anos, a interpretação depende da idade e do sexo, utilizando curvas de crescimento.";
    } else {
        classificacaoResultado.textContent = "Classificação demonstrativa: " + classificarIMC(imc);
        observacao.textContent = "Resultado baseado nas faixas adultas apresentadas na aula. Não substitui uma avaliação profissional.";
    }

    resultado.hidden = false;
    resultado.style.display = "block";
}

function criarCelula(linha, texto) {
    const celula = document.createElement("td");
    celula.textContent = texto;
    linha.appendChild(celula);
}

function render() {
    tabelaPessoas.innerHTML = "";

    if (pessoas.length === 0) {
        const linhaVazia = document.createElement("tr");
        const celulaVazia = document.createElement("td");
        celulaVazia.colSpan = 4;
        celulaVazia.textContent = "Nenhum cálculo realizado ainda.";
        linhaVazia.appendChild(celulaVazia);
        tabelaPessoas.appendChild(linhaVazia);
        return;
    }

    pessoas.forEach(function(pessoa) {
        const linha = document.createElement("tr");
        const imc = calcularIMC(pessoa.peso, pessoa.altura);
        const textoResultado = obterTextoClassificacao(pessoa.idade, imc);

        criarCelula(linha, pessoa.nome);
        criarCelula(linha, formatar(imc, 1));
        criarCelula(linha, textoResultado);

        const celulaAcao = document.createElement("td");
        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.type = "button";
        botaoExcluir.className = "apagar";

        botaoExcluir.addEventListener("click", function() {
            excluirPessoa(pessoa.id);
        });

        celulaAcao.appendChild(botaoExcluir);
        linha.appendChild(celulaAcao);
        tabelaPessoas.appendChild(linha);
    });
}

function excluirPessoa(id) {
    pessoas = pessoas.filter(function(pessoa) {
        return pessoa.id !== id;
    });
    ajustarContador();
    render();
    salvar();
}

function salvar() {
    try {
        localStorage.setItem(CHAVE_STORAGE, JSON.stringify(pessoas));
    } catch (error) {
        console.warn("localStorage indisponível:", error);
    }
}

function carregarPessoas() {
    try {
        const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);
        if (dadosSalvos) {
            const dados = JSON.parse(dadosSalvos);
            if (Array.isArray(dados)) {
                return dados;
            }
        }
    } catch (error) {
        console.warn("Erro ao carregar:", error);
    }
    return [];
}

function ajustarContador() {
    if (pessoas.length > 0) {
        const maiorId = Math.max(
            ...pessoas.map(function(pessoa) {
                return Number(pessoa.id) || 0;
            })
        );
        proximoId = maiorId + 1;
    } else {
        proximoId = 1;
    }
}

function processarCalculo(event) {
    if (event) {
        event.preventDefault();
    }

    const dados = lerFormulario();
    const mensagemErro = validarDados(dados);

    if (mensagemErro !== "") {
        mostrarErro(mensagemErro);
        return;
    }

    limparErro();
    adicionarPessoa(dados);

    const ultimaPessoa = pessoas[pessoas.length - 1];
    exibirResultado(ultimaPessoa);

    render();
    salvar();

    formPessoa.reset();
    inputNome.focus();
}

if (btnCalcular) {
    btnCalcular.addEventListener("click", processarCalculo);
}

if (formPessoa) {
    formPessoa.addEventListener("submit", processarCalculo);
    formPessoa.addEventListener("reset", function() {
        limparErro();
        resultado.hidden = true;
        resultado.style.display = "none";
    });
}

// Inicialização
pessoas = carregarPessoas();
ajustarContador();
render();
