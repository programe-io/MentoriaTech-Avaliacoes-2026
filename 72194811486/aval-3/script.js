
let contadorCodigo = 0;
const CHAVE_PESSOAS = "pessoas";

function gerarCodigo() {
    return ++contadorCodigo;
}

let pessoas = [];
let pessoaEmEdicao = null;

const tabelaPessoas = document.getElementById("tabela-pessoas");
const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");
const mensagemErro = document.getElementById("erro");
const tituloForm = document.getElementById("titulo-form");
const botaoSalvar = document.getElementById("btn-salvar");
const botaoCancelar = document.getElementById("btn-cancelar");

function lerFormulario() {
    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };
}

function adicionarPessoa(dados) {
    pessoas.push({
        id: gerarCodigo(),
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso
    });
}

formPessoa.addEventListener("submit", (e) => {
    e.preventDefault();

    const dados = lerFormulario();
    const erro = validarDados(dados);

    if (erro !== "") {
        mostrarErro(erro);
        return;
    }

    limparErro();

    if (pessoaEmEdicao !== null) {
        const indice = pessoas.findIndex(
            (pessoa) => pessoa.id === pessoaEmEdicao
        );

        if (indice !== -1) {
            pessoas[indice] = {
                id: pessoaEmEdicao,
                ...dados
            };
        }

        cancelarEdicao();
    } else {
        adicionarPessoa(dados);
        formPessoa.reset();
        inputNome.focus();
    }

    salvarPessoas();
    render();
});

function criarCelula(texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    return td;
}

function criarLinha(pessoa) {
    const imc = calcularImc(pessoa.peso, pessoa.altura);
    const classificacao = classificarImc(imc);

    const tr = document.createElement("tr");
    tr.dataset.id = pessoa.id;

    if (pessoa.id === pessoaEmEdicao) {
        tr.classList.add("em-edicao");
    }

    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(pessoa.idade));
    tr.appendChild(criarCelula(formatar(pessoa.altura, 2) + "m"));
    tr.appendChild(criarCelula(formatar(pessoa.peso, 1) + "kg"));
    tr.appendChild(criarCelula(formatar(imc, 1)));

    const tdClassificacao = document.createElement("td");
    const selo = document.createElement("span");

    selo.classList.add("selo", classificacao.classe);
    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);
    tr.appendChild(tdClassificacao);

    const tdAcoes = document.createElement("td");
    tdAcoes.classList.add("acoes");

    const botaoEditar = document.createElement("button");
    botaoEditar.type = "button";
    botaoEditar.textContent = "Editar";

    botaoEditar.addEventListener("click", () => {
        editarPessoa(pessoa.id);
    });

    const botaoRemover = document.createElement("button");
    botaoRemover.type = "button";
    botaoRemover.textContent = "Remover";
    botaoRemover.classList.add("remover");

    botaoRemover.addEventListener("click", () => {
        removerPessoa(pessoa.id);
    });

    tdAcoes.appendChild(botaoEditar);
    tdAcoes.appendChild(botaoRemover);

    tr.appendChild(tdAcoes);

    return tr;
}

function validarDados(dados) {
    if (dados.nome.length < 2) {
        return "Informe o nome (minimo 2 letras).";
    }

    if (
        !Number.isInteger(dados.idade) ||
        dados.idade < 1 ||
        dados.idade > 120
    ) {
        return "A idade deve ser um numero inteiro entre 1 e 120.";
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

function mostrarErro(mensagem) {
    mensagemErro.textContent = mensagem;
    mensagemErro.hidden = false;
}

function limparErro() {
    mensagemErro.textContent = "";
    mensagemErro.hidden = true;
}

/* Funcoes de negocio */

function calcularImc(peso, altura) {
    return peso / (altura * altura);
}

function classificarImc(imc) {
    if (imc < 18.5) {
        return { texto: "Abaixo do peso", classe: "abaixo" };
    }

    if (imc < 25) {
        return { texto: "Peso normal", classe: "normal" };
    }

    if (imc < 30) {
        return { texto: "Sobrepeso", classe: "sobrepeso" };
    }

    if (imc < 35) {
        return { texto: "Obesidade grau I", classe: "obesidade" };
    }

    if (imc < 40) {
        return { texto: "Obesidade grau II", classe: "obesidade" };
    }

    return { texto: "Obesidade grau III", classe: "obesidade" };
}

function formatar(valor, casas) {
    return valor.toLocaleString("pt-BR", {
        maximumFractionDigits: casas,
        minimumFractionDigits: casas
    });
}

/* Fim das funcoes de negocio */

/* LocalStorage */

function salvarPessoas() {
    localStorage.setItem(CHAVE_PESSOAS, JSON.stringify(pessoas));
}

function carregarPessoas() {
    const texto = localStorage.getItem(CHAVE_PESSOAS);

    if (texto === null) {
        return [];
    }

    try {
        const dados = JSON.parse(texto);

        if (Array.isArray(dados)) {
            return dados;
        }
    } catch (erro) {
        console.log("Dados salvos invalidos:", erro);
    }

    return [];
}

function ajustarContadorCodigo() {
    let maior = 0;

    pessoas.forEach((pessoa) => {
        if (Number(pessoa.id) > maior) {
            maior = Number(pessoa.id);
        }
    });

    contadorCodigo = maior;
}

/* Fim LocalStorage */

/* Edicao e remocao */

function editarPessoa(id) {
    const pessoa = pessoas.find((item) => item.id === id);

    if (!pessoa) {
        return;
    }

    pessoaEmEdicao = id;

    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    tituloForm.textContent = "Editar pessoa";
    botaoSalvar.textContent = "Salvar alterações";
    botaoCancelar.hidden = false;

    limparErro();
    render();
    inputNome.focus();
}

function cancelarEdicao() {
    pessoaEmEdicao = null;

    formPessoa.reset();

    tituloForm.textContent = "Nova pessoa";
    botaoSalvar.textContent = "Salvar";
    botaoCancelar.hidden = true;

    limparErro();
}

function removerPessoa(id) {
    pessoas = pessoas.filter((pessoa) => pessoa.id !== id);

    if (pessoaEmEdicao === id) {
        cancelarEdicao();
    }

    salvarPessoas();
    render();
}

botaoCancelar.addEventListener("click", () => {
    cancelarEdicao();
    render();
});

/* Renderizacao da tabela */

function render() {
    tabelaPessoas.innerHTML = "";

    if (pessoas.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = 7;
        td.classList.add("vazio");
        td.textContent = "Nenhuma pessoa...";

        tr.appendChild(td);
        tabelaPessoas.appendChild(tr);

        return;
    }

    pessoas.forEach((pessoa) => {
        tabelaPessoas.appendChild(criarLinha(pessoa));
    });
}

/* Inicializacao */

pessoas = carregarPessoas();

ajustarContadorCodigo();
render();
