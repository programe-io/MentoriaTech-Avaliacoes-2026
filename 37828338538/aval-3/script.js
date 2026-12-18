// Variáveis principais

const CHAVE_PESSOAS = "pessoas";

let contadorCodigo = 0;
let idEdicao = null;

// Elementos do HTML

const formulario = document.getElementById("form-pessoa");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const tabelaPessoas = document.getElementById("tabela-pessoas");
const mensagemErro = document.getElementById("erro");

const botaoSalvar = document.getElementById("btn-salvar");
const botaoCancelar = document.getElementById("btn-cancelar");
const tituloFormulario = document.getElementById("titulo-form");

// Lista de pessoas

let pessoas = carregarPessoas();

// Gera o código de cada pessoa

function gerarCodigo() {
    return ++contadorCodigo;
}

// Calcula o IMC

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classifica o IMC

function classificarIMC(imc, idade) {

    if (idade < 18) {
        return {
            texto: "Não aplicável",
            classe: "neutro"
        };
    }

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

// Formata os valores numéricos

function formatar(valor, casas) {

    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });

}

// Recebe os dados digitados

function lerFormulario() {

    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };

}

// Valida os dados

function validarDados(dados) {

    if (dados.nome.length < 2 || dados.nome.length > 50) {
        return "Informe um nome entre 2 e 50 caracteres.";
    }

    if (!Number.isInteger(dados.idade) ||
        dados.idade < 1 || dados.idade > 120) {

        return "Informe uma idade válida entre 1 e 120 anos.";

    }

    if (!Number.isFinite(dados.altura) ||
        dados.altura < 0.5 || dados.altura > 2.5) {

        return "Informe uma altura entre 0,50 e 2,50 metros.";

    }

    if (!Number.isFinite(dados.peso) ||
        dados.peso < 2 || dados.peso > 500) {

        return "Informe um peso entre 2 e 500 kg.";

    }

    return "";

}

// Exibe a mensagem de erro

function mostrarErro(texto) {

    mensagemErro.textContent = texto;
    mensagemErro.hidden = false;

}

// Limpa a mensagem de erro

function limparErro() {

    mensagemErro.textContent = "";
    mensagemErro.hidden = true;

}

// Adiciona uma nova pessoa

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

// Salva os registros no localStorage

function salvar() {

    try {

        localStorage.setItem(
            CHAVE_PESSOAS,
            JSON.stringify(pessoas)
        );

        return true;

    } catch (erro) {

        return false;

    }

}

// Carrega os registros salvos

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

        console.log("Erro ao carregar os dados.");

        return [];

    }

}

// Ajusta o contador de códigos

function ajustarContadorCodigo() {

    let maior = 0;

    pessoas.forEach(function(pessoa) {

        if (pessoa.id > maior) {
            maior = pessoa.id;
        }

    });

    contadorCodigo = maior;

}

// Cria uma célula da tabela

function criarCelula(texto) {

    const td = document.createElement("td");

    td.textContent = texto;

    return td;

}

// Cria uma linha da tabela

function criarLinha(pessoa) {

    const tr = document.createElement("tr");

    tr.dataset.id = pessoa.id;

    if (pessoa.id === idEdicao) {
        tr.classList.add("em-edicao");
    }

    const imc = calcularIMC(
        pessoa.peso,
        pessoa.altura
    );

    const classificacao = classificarIMC(
        imc,
        pessoa.idade
    );

    tr.appendChild(criarCelula(pessoa.nome));

    tr.appendChild(criarCelula(
        pessoa.idade + " anos"
    ));

    tr.appendChild(criarCelula(
        formatar(pessoa.altura, 2) + " m"
    ));

    tr.appendChild(criarCelula(
        formatar(pessoa.peso, 1) + " kg"
    ));

    tr.appendChild(criarCelula(
        formatar(imc, 1)
    ));

    // Coluna de classificação

    const tdClassificacao = document.createElement("td");

    const selo = document.createElement("span");

    selo.className = "selo " + classificacao.classe;

    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);

    tr.appendChild(tdClassificacao);

    // Coluna de ações

    const tdAcoes = document.createElement("td");

    tdAcoes.className = "acoes";

    // Botão de editar

    const btnEditar = document.createElement("button");

    btnEditar.type = "button";

    btnEditar.textContent = "Editar";

    btnEditar.addEventListener("click", function() {

        editarPessoa(pessoa.id);

    });

    // Botão de excluir

    const btnExcluir = document.createElement("button");

    btnExcluir.type = "button";

    btnExcluir.textContent = "Excluir";

    btnExcluir.className = "remover";

    btnExcluir.addEventListener("click", function() {

        excluirPessoa(pessoa.id);

    });

    tdAcoes.appendChild(btnEditar);

    tdAcoes.appendChild(btnExcluir);

    tr.appendChild(tdAcoes);

    return tr;

}

// Atualiza a tabela

function render() {

    tabelaPessoas.innerHTML = "";

    if (pessoas.length === 0) {

        const tr = document.createElement("tr");

        const td = criarCelula(
            "Nenhuma pessoa cadastrada ainda."
        );

        td.colSpan = 7;

        td.className = "vazio";

        tr.appendChild(td);

        tabelaPessoas.appendChild(tr);

        return;

    }

    pessoas.forEach(function(pessoa) {

        tabelaPessoas.appendChild(
            criarLinha(pessoa)
        );

    });

}

// Edita uma pessoa cadastrada

function editarPessoa(id) {

    const pessoa = pessoas.find(function(item) {

        return item.id === id;

    });

    if (!pessoa) {
        return;
    }

    idEdicao = id;

    inputNome.value = pessoa.nome;

    inputIdade.value = pessoa.idade;

    inputAltura.value = pessoa.altura;

    inputPeso.value = pessoa.peso;

    tituloFormulario.textContent = "Editar pessoa";

    botaoSalvar.textContent = "Atualizar";

    botaoCancelar.hidden = false;

    limparErro();

    render();

    inputNome.focus();

}

// Atualiza os dados cadastrados

function atualizarPessoa(dados) {

    const indice = pessoas.findIndex(function(pessoa) {

        return pessoa.id === idEdicao;

    });

    if (indice !== -1) {

        pessoas[indice] = {
            id: idEdicao,
            nome: dados.nome,
            idade: dados.idade,
            altura: dados.altura,
            peso: dados.peso
        };

    }

}

// Exclui uma pessoa

function excluirPessoa(id) {

    const confirmar = confirm(
        "Deseja realmente excluir esta pessoa?"
    );

    if (!confirmar) {
        return;
    }

    const listaAnterior = pessoas;

    pessoas = pessoas.filter(function(pessoa) {

        return pessoa.id !== id;

    });

    if (!salvar()) {

        pessoas = listaAnterior;

        mostrarErro("Não foi possível excluir o registro.");

        return;

    }

    if (idEdicao === id) {

        cancelarEdicao();

    }

    render();

}

// Cancela a edição

function cancelarEdicao() {

    idEdicao = null;

    formulario.reset();

    tituloFormulario.textContent = "Nova pessoa";

    botaoSalvar.textContent = "Salvar";

    botaoCancelar.hidden = true;

    limparErro();

    render();

}

// Evento do formulário

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const dados = lerFormulario();

    const erro = validarDados(dados);

    if (erro !== "") {

        mostrarErro(erro);

        return;

    }

    limparErro();

    const listaAnterior = pessoas.slice();

    if (idEdicao === null) {

        adicionarPessoa(dados);

    } else {

        atualizarPessoa(dados);

    }

    if (!salvar()) {

        pessoas = listaAnterior;

        mostrarErro("Não foi possível salvar os dados.");

        return;

    }

    cancelarEdicao();

    inputNome.focus();

});

// Evento do botão cancelar

botaoCancelar.addEventListener("click", function() {

    cancelarEdicao();

    inputNome.focus();

});

// Inicialização do sistema

ajustarContadorCodigo();

render();