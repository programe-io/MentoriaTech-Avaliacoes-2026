
const CHAVE = "pessoas";

// Carregar pessoas salvas
function carregarPessoas() {
    try {
        const dados = localStorage.getItem(CHAVE);

        if (!dados) return [];

        const pessoasSalvas = JSON.parse(dados);

        return Array.isArray(pessoasSalvas) ? pessoasSalvas : [];

    } catch (erro) {
        alert("Erro ao carregar os pacientes salvos.");
        return [];
    }
}

let pessoas = carregarPessoas();

let proximoCodigo = 1;

// Ajustar contador de códigos
function ajustarCodigo() {
    let maior = 0;

    pessoas.forEach(pessoa => {
        if (pessoa.id > maior) {
            maior = pessoa.id;
        }
    });

    proximoCodigo = maior + 1;
}

// Salvar no localStorage
function salvar() {
    localStorage.setItem(CHAVE, JSON.stringify(pessoas));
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
    return Number(valor).toFixed(casas);
}

// Ler formulário
function lerFormulario() {
    return {
        nome: document.getElementById("nome").value.trim(),
        idade: Number(document.getElementById("idade").value),
        altura: Number(document.getElementById("altura").value),
        peso: Number(document.getElementById("peso").value)
    };
}

// Validar dados
function validarDados(dados) {

    if (dados.nome.length < 2) {
        return "Informe um nome com no mínimo 2 letras.";
    }

    if (!Number.isInteger(dados.idade) ||
        dados.idade < 1 || dados.idade > 120) {
        return "A idade deve ser um número inteiro entre 1 e 120.";
    }

    if (!Number.isFinite(dados.altura) ||
        dados.altura < 0.5 || dados.altura > 2.5) {
        return "A altura deve estar entre 0,5 e 2,5 metros.";
    }

    if (!Number.isFinite(dados.peso) ||
        dados.peso < 2 || dados.peso > 500) {
        return "O peso deve estar entre 2 e 500 kg.";
    }

    return "";
}

// Mostrar erro
function mostrarErro(mensagem) {
    const erro = document.getElementById("erro");

    erro.textContent = mensagem;
    erro.hidden = false;
}

// Limpar erro
function limparErro() {
    const erro = document.getElementById("erro");

    erro.textContent = "";
    erro.hidden = true;
}

// Adicionar pessoa
function adicionarPessoa(dados) {

    const pessoa = {
        id: proximoCodigo++,
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso
    };

    pessoas.push(pessoa);

    salvar();
}

// Criar célula da tabela
function criarCelula(linha, texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    linha.appendChild(td);

    return td;
}

// Criar linha da tabela
function criarLinha(pessoa) {

    const linha = document.createElement("tr");

    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);

    criarCelula(linha, pessoa.id);
    criarCelula(linha, pessoa.nome);
    criarCelula(linha, pessoa.idade);
    criarCelula(linha, formatar(pessoa.altura, 2) + " m");
    criarCelula(linha, formatar(pessoa.peso, 1) + " kg");
    criarCelula(linha, formatar(imc, 1));

    // Criar classificação
    const tdClassificacao = document.createElement("td");

    const selo = document.createElement("span");

    selo.classList.add("selo", classificacao.classe);
    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);
    linha.appendChild(tdClassificacao);

    // Botão de apagar
    const tdAcao = document.createElement("td");

    const botao = document.createElement("button");

    botao.textContent = "Apagar";
    botao.classList.add("btn-apagar");

    botao.addEventListener("click", function() {
        apagarPessoa(pessoa.id);
    });

    tdAcao.appendChild(botao);
    linha.appendChild(tdAcao);

    return linha;
}

// Renderizar tabela
function render() {

    const corpo = document.getElementById("corpoTabela");

    corpo.innerHTML = "";

    pessoas.forEach(pessoa => {
        corpo.appendChild(criarLinha(pessoa));
    });

    document.getElementById("contador").textContent =
        "Total de pacientes: " + pessoas.length;
}

// Apagar pessoa
function apagarPessoa(id) {

    const confirmar = confirm("Deseja realmente apagar este paciente?");

    if (!confirmar) return;

    pessoas = pessoas.filter(pessoa => pessoa.id !== id);

    salvar();
    render();
}

// Evento de envio do formulário
const formPessoa = document.getElementById("formPessoa");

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

    document.getElementById("nome").focus();

    render();
});

// Inicializar aplicação
ajustarCodigo();
render();
