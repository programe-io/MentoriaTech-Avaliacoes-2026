
// =================================
// 1. VARIÁVEIS
// =================================

let codigo = 1;

const CHAVE_PESSOAS = "pessoas";

const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");

const tabelaPessoas = document.getElementById("tabela-pessoas");
const mensagemDeErro = document.getElementById("erro");

// =================================
// 2. FUNÇÕES DE NEGÓCIO
// =================================

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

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
            classe: "normal"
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

function formatar(valor, casasDecimais = 1) {
    return Number(valor).toLocaleString("pt-BR", {
        minimumFractionDigits: casasDecimais,
        maximumFractionDigits: casasDecimais
    });
}

// =================================
// 3. IDENTIFICADOR
// =================================

function gerarCodigo() {
    return codigo++;
}

// =================================
// 4. CRIAR CÉLULAS E LINHAS
// =================================

function criarCelula(conteudo) {
    const td = document.createElement("td");
    td.textContent = conteudo;
    return td;
}

function criarLinha(pessoa) {

    const linha = document.createElement("tr");

    linha.dataset.id = pessoa.id;

    const imc = calcularIMC(
        pessoa.peso,
        pessoa.altura
    );

    const classificacao = classificarIMC(imc);

    linha.appendChild(criarCelula(pessoa.nome));
    linha.appendChild(criarCelula(pessoa.idade));

    linha.appendChild(
        criarCelula(formatar(pessoa.altura, 2) + " m")
    );

    linha.appendChild(
        criarCelula(formatar(pessoa.peso, 1) + " kg")
    );

    linha.appendChild(
        criarCelula(formatar(imc, 1))
    );

    const tdClassificacao = document.createElement("td");

    const selo = document.createElement("span");

    selo.classList.add(
        "selo",
        classificacao.classe
    );

    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);
    linha.appendChild(tdClassificacao);

    const tdAcoes = document.createElement("td");

    const botaoExcluir = document.createElement("button");

    botaoExcluir.textContent = "Excluir";
    botaoExcluir.className = "botao-excluir";

    botaoExcluir.addEventListener("click", function() {
        excluirPessoa(pessoa.id);
    });

    tdAcoes.appendChild(botaoExcluir);
    linha.appendChild(tdAcoes);

    return linha;
}

// =================================
// 5. RENDERIZAÇÃO
// =================================

function render() {

    tabelaPessoas.innerHTML = "";

    if (pessoas.length === 0) {

        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 7;
        celula.className = "vazio";

        celula.textContent =
            "Nenhuma pessoa cadastrada ainda";

        linha.appendChild(celula);
        tabelaPessoas.appendChild(linha);

        return;
    }

    pessoas.forEach(function(pessoa) {

        const linha = criarLinha(pessoa);

        tabelaPessoas.appendChild(linha);

    });
}

// =================================
// 6. LER FORMULÁRIO
// =================================

function lerFormulario() {

    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };
}

// =================================
// 7. VALIDAR DADOS
// =================================

function validarDados(dados) {

    if (dados.nome.length < 2) {
        return "Informe um nome com pelo menos duas letras.";
    }

    if (
        !Number.isInteger(dados.idade) ||
        dados.idade < 1 ||
        dados.idade > 120
    ) {
        return "A idade deve ser entre 1 e 120.";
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

// =================================
// 8. MENSAGENS DE ERRO
// =================================

function mostrarErro(mensagem) {
    mensagemDeErro.textContent = mensagem;
    mensagemDeErro.hidden = false;
}

function limparErro() {
    mensagemDeErro.textContent = "";
    mensagemDeErro.hidden = true;
}

// =================================
// 9. ADICIONAR PESSOA
// =================================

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

// =================================
// 10. LOCAL STORAGE
// =================================

function salvar() {

    localStorage.setItem(
        CHAVE_PESSOAS,
        JSON.stringify(pessoas)
    );

}

function carregarPessoas() {

    const dadosSalvos = localStorage.getItem(CHAVE_PESSOAS);

    if (!dadosSalvos) {
        return [];
    }

    try {

        const dados = JSON.parse(dadosSalvos);

        return Array.isArray(dados) ? dados : [];

    } catch (erro) {

        console.error("Erro ao carregar pacientes:", erro);

        return [];
    }
}

// =================================
// 11. AJUSTAR CONTADOR
// =================================

function ajustarContadorCodigo() {

    let maior = 0;

    pessoas.forEach(function(pessoa) {

        if (Number(pessoa.id) > maior) {
            maior = Number(pessoa.id);
        }

    });

    codigo = maior + 1;
}

// =================================
// 12. EXCLUIR PESSOA
// =================================

function excluirPessoa(id) {

    pessoas = pessoas.filter(function(pessoa) {
        return pessoa.id !== id;
    });

    salvar();
    render();
}

// =================================
// 13. EVENTO SUBMIT
// =================================

formPessoa.addEventListener("submit", function(evento) {

    evento.preventDefault();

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

formPessoa.addEventListener("reset", limparErro);

// =================================
// 14. INICIALIZAÇÃO
// =================================

let pessoas = carregarPessoas();

ajustarContadorCodigo();

render();
