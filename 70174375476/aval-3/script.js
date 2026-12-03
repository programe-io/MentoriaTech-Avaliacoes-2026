const chavePessoas = "pessoas";
let contadorCodigo = 0;

const formPessoa = document.getElementById("formPessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");
const mensagemDeErro = document.getElementById("erro");
const listaPessoas = document.getElementById("listaPessoas");
const pesquisa = document.getElementById("pesquisa");

function carregarPessoas() {
    const dados = localStorage.getItem(chavePessoas);

    if (!dados) {
        return [];
    }

    try {
        const pessoasCarregadas = JSON.parse(dados);

        if (Array.isArray(pessoasCarregadas)) {
            return pessoasCarregadas;
        }

        return [];

    } catch (erro) {
        console.error("Erro ao carregar pacientes:", erro);
        return [];
    }
}

let pessoas = carregarPessoas();

function ajustarContadorCodigo() {
    let maior = 0;

    pessoas.forEach(pessoa => {
        if (Number.isInteger(pessoa.id) && pessoa.id > maior) {
            maior = pessoa.id;
        }
    });

    contadorCodigo = maior;
}

function salvar() {
    localStorage.setItem(
        chavePessoas,
        JSON.stringify(pessoas)
    );
}

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc, idade) {
    if (idade < 18) {
        return {
            texto: "Avaliação específica",
            classe: "especial"
        };
    }

    if (imc < 18.5) {
        return {
            texto: "Baixo peso",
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

    } else if (imc < 35) {
        return {
            texto: "Obesidade I",
            classe: "obesidade"
        };

    } else if (imc < 40) {
        return {
            texto: "Obesidade II",
            classe: "obesidade"
        };

    } else {
        return {
            texto: "Obesidade III",
            classe: "obesidade"
        };
    }
}

function formatar(valor, casas) {
    return Number(valor).toFixed(casas);
}

function lerFormulario() {
    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };
}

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

function mostrarErro(mensagem) {
    mensagemDeErro.textContent = mensagem;
    mensagemDeErro.hidden = false;
}

function limparErro() {
    mensagemDeErro.textContent = "";
    mensagemDeErro.hidden = true;
}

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
}

function criarLinha(pessoa) {
    const linha = document.createElement("tr");

    const imc = calcularIMC(
        pessoa.peso,
        pessoa.altura
    );

    const classificacao = classificarIMC(
        imc,
        pessoa.idade
    );

    const codigo = document.createElement("td");
    codigo.textContent = pessoa.id;

    const nome = document.createElement("td");
    nome.textContent = pessoa.nome;

    const idade = document.createElement("td");
    idade.textContent = pessoa.idade + " anos";

    const altura = document.createElement("td");
    altura.textContent = formatar(pessoa.altura, 2) + " m";

    const peso = document.createElement("td");
    peso.textContent = formatar(pessoa.peso, 1) + " kg";

    const colunaIMC = document.createElement("td");
    colunaIMC.textContent = formatar(imc, 1);

    const colunaClassificacao = document.createElement("td");

    const selo = document.createElement("span");

    selo.classList.add(
        "selo",
        classificacao.classe
    );

    selo.textContent = classificacao.texto;

    colunaClassificacao.appendChild(selo);

    const acoes = document.createElement("td");

    const botaoExcluir = document.createElement("button");

    botaoExcluir.textContent = "Excluir";
    botaoExcluir.classList.add("btn-excluir");

    botaoExcluir.addEventListener("click", () => {
        excluirPessoa(pessoa.id);
    });

    acoes.appendChild(botaoExcluir);

    linha.append(
        codigo,
        nome,
        idade,
        altura,
        peso,
        colunaIMC,
        colunaClassificacao,
        acoes
    );

    return linha;
}

function render() {
    listaPessoas.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const pessoasFiltradas = pessoas.filter(pessoa =>
        pessoa.nome.toLowerCase().includes(termo)
    );

    pessoasFiltradas.forEach(pessoa => {
        const linha = criarLinha(pessoa);
        listaPessoas.appendChild(linha);
    });

    const mensagem = document.getElementById("mensagemVazia");

    mensagem.style.display =
        pessoasFiltradas.length === 0 ? "block" : "none";

    mensagem.textContent = pessoas.length === 0
        ? "Nenhum paciente cadastrado."
        : "Nenhum paciente encontrado.";

    atualizarResumo();
}

function atualizarResumo() {
    const total = pessoas.length;

    let somaIMC = 0;

    pessoas.forEach(pessoa => {
        somaIMC += calcularIMC(
            pessoa.peso,
            pessoa.altura
        );
    });

    const media = total > 0
        ? somaIMC / total
        : 0;

    document.getElementById("totalPessoas").textContent = total;

    document.getElementById("totalCadastros").textContent = total;

    document.getElementById("imcMedio").textContent = formatar(media, 1);
}

function excluirPessoa(id) {
    const pessoa = pessoas.find(p => p.id === id);

    if (!pessoa) {
        alert("Paciente não encontrado!");
        return;
    }

    const confirmar = confirm(
        "Deseja realmente excluir o cadastro de " +
        pessoa.nome + "?"
    );

    if (confirmar) {
        pessoas = pessoas.filter(p => p.id !== id);

        salvar();
        render();

        alert("Paciente excluído com sucesso!");
    }
}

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

    render();
});

pesquisa.addEventListener("input", function() {
    render();
});

ajustarContadorCodigo();
render();
isa