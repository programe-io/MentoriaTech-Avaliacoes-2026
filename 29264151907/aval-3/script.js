
/* ==========================================================
   Calculadora de IMC
   ========================================================== */

// ---------- Dados e identificadores ----------

let contadorCodigo = 0;

const CHAVE_PESSOAS = "pessoas";

let pessoas = carregarPessoas();

// ---------- Referências do HTML ----------

const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const tabelaPessoas = document.getElementById("tabela-pessoas");
const mensagemDeErro = document.getElementById("erro");

const btnCancelar = document.getElementById("btn-cancelar");

// ---------- Geração de código ----------

function gerarCodigo() {
    return ++contadorCodigo;
}

// ---------- Criação de células ----------

function criarCelula(conteudo) {
    const td = document.createElement("td");
    td.textContent = conteudo;
    return td;
}

// ---------- Criação de linhas ----------

function criarLinha(pessoa) {

    const tr = document.createElement("tr");

    tr.dataset.id = pessoa.id;

    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);

    // Nome e idade

    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(pessoa.idade.toString()));

    // Altura e peso formatados

    tr.appendChild(
        criarCelula(formatar(pessoa.altura, 2) + " m")
    );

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

    // Botão de excluir

    const tdAcoes = document.createElement("td");

    tdAcoes.classList.add("acoes");

    const btnRemover = document.createElement("button");

    btnRemover.type = "button";
    btnRemover.classList.add("remover");
    btnRemover.textContent = "Apagar";
    btnRemover.dataset.acao = "remover";

    tdAcoes.appendChild(btnRemover);

    tr.appendChild(tdAcoes);

    return tr;
}

// ---------- Renderização da tabela ----------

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

// ---------- Funções de negócio ----------

// Cálculo do IMC

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classificação do IMC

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

// Formatação dos números

function formatar(valor, casas) {

    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });

}

// ---------- Leitura do formulário ----------

function lerFormulario() {

    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };

}

// ---------- Validação dos dados ----------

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

    return "";

}

// ---------- Mensagens de erro ----------

function mostrarErro(mensagem) {

    mensagemDeErro.textContent = mensagem;
    mensagemDeErro.hidden = false;

}

function limparErro() {

    mensagemDeErro.textContent = "";
    mensagemDeErro.hidden = true;

}

// ---------- Adicionar pessoa ----------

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

// ---------- Armazenamento ----------

function salvar() {

    try {

        localStorage.setItem(
            CHAVE_PESSOAS,
            JSON.stringify(pessoas)
        );

    } catch (erro) {

        console.error("Erro ao salvar os dados:", erro);

        mostrarErro("Não foi possível salvar os dados no navegador.");

    }

}

// ---------- Carregar pessoas salvas ----------

function carregarPessoas() {

    try {

        const dados = localStorage.getItem(CHAVE_PESSOAS);

        if (dados === null) {
            return [];
        }

        const lista = JSON.parse(dados);

        if (Array.isArray(lista)) {
            return lista;
        }

        return [];

    } catch (erro) {

        console.error("Erro ao carregar os dados:", erro);

        return [];

    }

}

// ---------- Ajustar contador ----------

function ajustarContadorCodigo() {

    let maior = 0;

    pessoas.forEach(function(pessoa) {

        if (pessoa.id > maior) {
            maior = pessoa.id;
        }

    });

    contadorCodigo = maior;

}

// ---------- Evento de cadastro ----------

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

// ---------- Cancelar cadastro ----------

btnCancelar.addEventListener("click", function() {

    formPessoa.reset();

    limparErro();

    inputNome.focus();

});

// ---------- Apagar pessoa ----------

tabelaPessoas.addEventListener("click", function(e) {

    const botao = e.target.closest("button[data-acao='remover']");

    if (!botao) {
        return;
    }

    const linha = botao.closest("tr");

    const id = Number(linha.dataset.id);

    const confirmar = confirm("Deseja realmente apagar este paciente?");

    if (!confirmar) {
        return;
    }

    pessoas = pessoas.filter(function(pessoa) {

        return pessoa.id !== id;

    });

    salvar();

    render();

});

// ---------- Inicialização ----------

ajustarContadorCodigo();

render();
