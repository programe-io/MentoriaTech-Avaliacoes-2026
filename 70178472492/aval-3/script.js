
/* ==========================================
   VÉRTICE — GESTÃO DE PACIENTES
   ========================================== */


/* 1. CONFIGURAÇÕES */

const CHAVE_PESSOAS = "pessoas";

let contadorCodigo = 0;
let pessoas = carregarPessoas();


/* 2. REFERÊNCIAS AO DOM */

const formPessoa = document.getElementById("formPessoa");

const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");

const tabelaPessoas = document.getElementById("tabelaPessoas");
const mensagemDeErro = document.getElementById("erro");

const btnCancelar = document.getElementById("btnCancelar");
const inputBusca = document.getElementById("busca");

const totalPessoas = document.getElementById("totalPessoas");
const pesoMedio = document.getElementById("pesoMedio");
const idadeMedia = document.getElementById("idadeMedia");
const ultimoId = document.getElementById("ultimoId");
const contadorTabela = document.getElementById("contadorTabela");


/* 3. GERAÇÃO DE IDENTIFICADORES */

function gerarCodigo() {
    contadorCodigo++;
    return contadorCodigo;
}


/* 4. FUNÇÕES DE NEGÓCIO */

// Cálculo do IMC

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}


// Classificação do IMC

function classificarIMC(imc) {

    if (imc < 18.5) {
        return {
            texto: "Abaixo do peso",
            classe: "selo-abaixo"
        };
    }

    if (imc < 25) {
        return {
            texto: "Peso normal",
            classe: "selo-normal"
        };
    }

    if (imc < 30) {
        return {
            texto: "Sobrepeso",
            classe: "selo-sobrepeso"
        };
    }

    if (imc < 35) {
        return {
            texto: "Obesidade I",
            classe: "selo-obesidade"
        };
    }

    if (imc < 40) {
        return {
            texto: "Obesidade II",
            classe: "selo-obesidade"
        };
    }

    return {
        texto: "Obesidade III",
        classe: "selo-obesidade"
    };

}


// Formatação numérica brasileira

function formatar(valor, casasDecimais = 2) {

    return Number(valor).toLocaleString("pt-BR", {
        minimumFractionDigits: casasDecimais,
        maximumFractionDigits: casasDecimais
    });

}


/* 5. CRIAÇÃO DE CÉLULAS */

function criarCelula(conteudo, classe = "") {

    const td = document.createElement("td");

    td.textContent = conteudo;

    if (classe) {
        td.className = classe;
    }

    return td;

}


/* 6. CRIAÇÃO DE LINHAS */

function criarLinha(pessoa) {

    const tr = document.createElement("tr");

    tr.dataset.id = pessoa.id;


    // Cálculo do IMC e classificação

    const imc = calcularIMC(
        pessoa.peso,
        pessoa.altura
    );

    const classificacao = classificarIMC(imc);


    // Identificação do paciente

    const tdNome = document.createElement("td");

    const patientCell = document.createElement("div");
    patientCell.className = "patient-cell";

    const avatar = document.createElement("div");
    avatar.className = "patient-avatar";

    avatar.textContent = pessoa.nome
        .trim()
        .charAt(0)
        .toUpperCase();

    const nameWrapper = document.createElement("div");

    const nome = document.createElement("span");
    nome.className = "patient-name";
    nome.textContent = pessoa.nome;

    const identificador = document.createElement("span");
    identificador.className = "patient-id";

    identificador.textContent =
        `ID #${String(pessoa.id).padStart(3, "0")}`;

    nameWrapper.appendChild(nome);
    nameWrapper.appendChild(identificador);

    patientCell.appendChild(avatar);
    patientCell.appendChild(nameWrapper);

    tdNome.appendChild(patientCell);


    // Demais informações

    const tdIdade = criarCelula(
        `${pessoa.idade} anos`
    );

    const tdAltura = criarCelula(
        `${formatar(pessoa.altura, 2)} m`
    );

    const tdPeso = criarCelula(
        `${formatar(pessoa.peso, 1)} kg`
    );

    const tdIMC = criarCelula(
        formatar(imc, 1),
        "imc-value"
    );


    // Classificação

    const tdClassificacao = document.createElement("td");

    const selo = document.createElement("span");

    selo.classList.add(
        "selo",
        classificacao.classe
    );

    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);


    // Ações

    const tdAcoes = document.createElement("td");

    const btnExcluir = document.createElement("button");

    btnExcluir.type = "button";
    btnExcluir.className = "btn-delete";
    btnExcluir.textContent = "×";

    btnExcluir.title = `Excluir registro de ${pessoa.nome}`;

    btnExcluir.setAttribute(
        "aria-label",
        `Excluir paciente ${pessoa.nome}`
    );

    btnExcluir.dataset.acao = "excluir";
    btnExcluir.dataset.id = pessoa.id;

    tdAcoes.appendChild(btnExcluir);


    // Organização da linha

    tr.appendChild(tdNome);
    tr.appendChild(tdIdade);
    tr.appendChild(tdAltura);
    tr.appendChild(tdPeso);
    tr.appendChild(tdIMC);
    tr.appendChild(tdClassificacao);
    tr.appendChild(tdAcoes);

    return tr;

}


/* 7. FUNÇÃO DE RENDERIZAÇÃO */

function render() {

    tabelaPessoas.innerHTML = "";

    const termo = inputBusca.value
        .trim()
        .toLocaleLowerCase("pt-BR");


    // Filtragem dos registros

    const pessoasFiltradas = pessoas.filter(pessoa => {

        const nome = pessoa.nome.toLocaleLowerCase("pt-BR");
        const id = String(pessoa.id);

        return nome.includes(termo) || id.includes(termo);

    });


    // Nenhum registro encontrado

    if (pessoasFiltradas.length === 0) {

        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = 7;
        td.className = "empty-state";

        td.textContent = pessoas.length === 0
            ? "Nenhuma pessoa cadastrada ainda."
            : "Nenhum paciente corresponde à pesquisa.";

        tr.appendChild(td);
        tabelaPessoas.appendChild(tr);

    }


    // Exibição dos registros

    pessoasFiltradas.forEach(pessoa => {

        const linha = criarLinha(pessoa);

        tabelaPessoas.appendChild(linha);

    });


    atualizarDashboard();

    contadorTabela.textContent =
        `${pessoas.length} ${pessoas.length === 1 ? "registro" : "registros"}`;

}


/* 8. ATUALIZAÇÃO DO DASHBOARD */

function atualizarDashboard() {

    const total = pessoas.length;

    totalPessoas.textContent =
        String(total).padStart(2, "0");


    if (total === 0) {

        pesoMedio.textContent = "—";
        idadeMedia.textContent = "—";
        ultimoId.textContent = "000";

        return;

    }


    const somaPeso = pessoas.reduce(
        (total, pessoa) => total + pessoa.peso,
        0
    );

    const somaIdade = pessoas.reduce(
        (total, pessoa) => total + pessoa.idade,
        0
    );

    const mediaPeso = somaPeso / total;
    const mediaIdade = somaIdade / total;


    pesoMedio.textContent =
        `${formatar(mediaPeso, 1)} kg`;

    idadeMedia.textContent =
        `${formatar(mediaIdade, 1)} anos`;


    const maiorId = Math.max(
        ...pessoas.map(pessoa => pessoa.id)
    );

    ultimoId.textContent =
        String(maiorId).padStart(3, "0");

}


/* 9. LEITURA DO FORMULÁRIO */

function lerFormulario() {

    return {

        nome: inputNome.value.trim(),

        idade: Number(inputIdade.value),

        altura: Number(inputAltura.value),

        peso: Number(inputPeso.value)

    };

}


/* 10. VALIDAÇÃO DOS DADOS */

function validarDados(dados) {

    if (dados.nome.length < 2) {
        return "Informe o nome com no mínimo duas letras.";
    }

    if (dados.nome.length > 50) {
        return "O nome deve possuir no máximo 50 caracteres.";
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


/* 11. MENSAGENS DE ERRO */

function mostrarErro(mensagem) {

    mensagemDeErro.textContent = mensagem;
    mensagemDeErro.hidden = false;

}

function limparErro() {

    mensagemDeErro.textContent = "";
    mensagemDeErro.hidden = true;

    mensagemDeErro.removeAttribute("style");
}


/* 12. ADICIONAR PACIENTE */

function adicionarPessoa(dados) {

    const pessoa = {

        id: gerarCodigo(),

        nome: dados.nome,

        idade: dados.idade,

        altura: dados.altura,

        peso: dados.peso

    };

    pessoas.push(pessoa);

    return pessoa;

}


/* 13. ARMAZENAMENTO — SALVAR */

function salvar() {

    try {

        localStorage.setItem(
            CHAVE_PESSOAS,
            JSON.stringify(pessoas)
        );

        return true;

    } catch (erro) {

        console.error(
            "Erro ao salvar os registros:",
            erro
        );

        mostrarErro(
            "Não foi possível salvar os dados neste navegador. Verifique o armazenamento disponível."
        );

        return false;

    }

}


/* 14. ARMAZENAMENTO — CARREGAR */

function carregarPessoas() {

    try {

        const dadosSalvos = localStorage.getItem(
            CHAVE_PESSOAS
        );

        if (dadosSalvos === null) {
            return [];
        }

        const dados = JSON.parse(dadosSalvos);

        if (!Array.isArray(dados)) {
            throw new Error("Formato de armazenamento inválido.");
        }


        return dados.filter(pessoa => {

            return (
                pessoa &&
                Number.isSafeInteger(pessoa.id) &&
                pessoa.id > 0 &&
                typeof pessoa.nome === "string" &&
                pessoa.nome.trim().length >= 2 &&
                pessoa.nome.length <= 50 &&
                Number.isInteger(pessoa.idade) &&
                pessoa.idade >= 1 &&
                pessoa.idade <= 120 &&
                Number.isFinite(pessoa.altura) &&
                pessoa.altura >= 0.5 &&
                pessoa.altura <= 2.5 &&
                Number.isFinite(pessoa.peso) &&
                pessoa.peso >= 2 &&
                pessoa.peso <= 500
            );

        });

    } catch (erro) {

        console.error(
            "Erro ao carregar os registros:",
            erro
        );

        return [];

    }

}


/* 15. AJUSTE DO CONTADOR DE CÓDIGO */

function ajustarContadorCodigo() {

    let maior = 0;

    pessoas.forEach(pessoa => {

        if (pessoa.id > maior) {
            maior = pessoa.id;
        }

    });

    contadorCodigo = maior;

}


/* 16. EXCLUSÃO DE PACIENTES */

function excluirPessoa(id) {

    const pessoa = pessoas.find(
        pessoa => pessoa.id === id
    );

    if (!pessoa) {
        return;
    }


    const confirmacao = window.confirm(
        `Deseja realmente excluir o registro de ${pessoa.nome}?`
    );

    if (!confirmacao) {
        return;
    }


    const listaAnterior = [...pessoas];

    pessoas = pessoas.filter(
        pessoa => pessoa.id !== id
    );


    if (!salvar()) {

        pessoas = listaAnterior;

        render();

        return;

    }


    render();

}


/* 17. ENVIO DO FORMULÁRIO */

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


    if (!salvar()) {

        pessoas.pop();
        contadorCodigo--;

        return;

    }


    formPessoa.reset();

    render();

    inputNome.focus();


    // Mensagem de confirmação

    mostrarErro("Registro cadastrado e salvo com sucesso.");

    mensagemDeErro.style.background = "#e8f4ec";
    mensagemDeErro.style.color = "#36765f";
    mensagemDeErro.style.borderColor = "#cde5d4";


    window.setTimeout(() => {

        limparErro();

    }, 3500);

});


/* 18. CANCELAMENTO DO CADASTRO */

btnCancelar.addEventListener("click", function() {

    formPessoa.reset();

    limparErro();

    inputNome.focus();

});


/* 19. PESQUISA DE PACIENTES */

inputBusca.addEventListener("input", function() {

    render();

});


/* 20. EVENTO DE EXCLUSÃO */

tabelaPessoas.addEventListener("click", function(event) {

    const botao = event.target.closest(
        'button[data-acao="excluir"]'
    );

    if (!botao) {
        return;
    }

    const id = Number(botao.dataset.id);

    excluirPessoa(id);

});


/* 21. INICIALIZAÇÃO */

ajustarContadorCodigo();

render();

console.log("Vértice iniciado com sucesso.");
