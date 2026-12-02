
"use strict";

// ==========================================
// 1. CONFIGURAÇÕES
// ==========================================

const CHAVE_PESSOAS = "pessoas";

let pessoas = [];
let contadorCodigo = 0;
let pessoaEmEdicao = null;

// ==========================================
// 2. ELEMENTOS HTML
// ==========================================

const tabelaPessoas = document.getElementById("tabela-pessoas");
const formPessoa = document.getElementById("form-pessoa");

const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const mensagemErro = document.getElementById("erro");

const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const tituloForm = document.getElementById("titulo-form");

// ==========================================
// 3. GERAR CÓDIGO
// ==========================================

function gerarCodigo() {
    contadorCodigo++;
    return contadorCodigo;
}

// ==========================================
// 4. LER FORMULÁRIO
// ==========================================

function lerFormulario() {
    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };
}

// ==========================================
// 5. VALIDAR DADOS
// ==========================================

function validarDados(dados) {

    if (dados.nome.length < 2) {
        return "Informe um nome com pelo menos 2 letras.";
    }

    if (
        !Number.isInteger(dados.idade) ||
        dados.idade < 1 ||
        dados.idade > 120
    ) {
        return "Informe uma idade entre 1 e 120 anos.";
    }

    if (
        !Number.isFinite(dados.altura) ||
        dados.altura < 0.5 ||
        dados.altura > 2.5
    ) {
        return "Informe uma altura entre 0,50 e 2,50 metros.";
    }

    if (
        !Number.isFinite(dados.peso) ||
        dados.peso < 2 ||
        dados.peso > 500
    ) {
        return "Informe um peso entre 2 e 500 kg.";
    }

    return "";
}

// ==========================================
// 6. MENSAGENS DE ERRO
// ==========================================

function mostrarErro(mensagem) {
    mensagemErro.textContent = mensagem;
    mensagemErro.hidden = false;
}

function limparErro() {
    mensagemErro.textContent = "";
    mensagemErro.hidden = true;
}

// ==========================================
// 7. CALCULAR IMC
// ==========================================

function calcularImc(peso, altura) {
    return peso / (altura * altura);
}

// ==========================================
// 8. CLASSIFICAR IMC
// ==========================================

function classificarImc(imc) {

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

// ==========================================
// 9. FORMATAR NÚMEROS
// ==========================================

function formatar(valor, casas) {
    return Number(valor).toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}

// ==========================================
// 10. SALVAR DADOS
// ==========================================

function salvarPessoas() {
    localStorage.setItem(
        CHAVE_PESSOAS,
        JSON.stringify(pessoas)
    );
}

// ==========================================
// 11. CARREGAR DADOS
// ==========================================

function carregarPessoas() {

    try {
        const dados = localStorage.getItem(CHAVE_PESSOAS);

        if (!dados) {
            return [];
        }

        const resultado = JSON.parse(dados);

        return Array.isArray(resultado) ? resultado : [];

    } catch (erro) {
        console.error("Erro ao carregar dados:", erro);
        return [];
    }
}

// ==========================================
// 12. AJUSTAR CONTADOR
// ==========================================

function ajustarContadorCodigo() {

    contadorCodigo = pessoas.reduce((maior, pessoa) => {
        return Math.max(maior, Number(pessoa.id) || 0);
    }, 0);
}

// ==========================================
// 13. ADICIONAR PESSOA
// ==========================================

function adicionarPessoa(dados) {

    const imc = calcularImc(dados.peso, dados.altura);

    const pessoa = {
        id: gerarCodigo(),
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso,
        imc: Number(imc.toFixed(2)),
        classificacao: classificarImc(imc).texto
    };

    pessoas.push(pessoa);

    salvarPessoas();
}

// ==========================================
// 14. EDITAR PESSOA
// ==========================================

function editarPessoa(id) {

    const pessoa = pessoas.find(p => p.id === id);

    if (!pessoa) return;

    pessoaEmEdicao = id;

    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    tituloForm.textContent = "Editar pessoa";
    btnSalvar.textContent = "Atualizar";
    btnCancelar.hidden = false;

    limparErro();

    formPessoa.scrollIntoView({
        behavior: "smooth"
    });
}

// ==========================================
// 15. ATUALIZAR PESSOA
// ==========================================

function atualizarPessoa(dados) {

    const indice = pessoas.findIndex(
        p => p.id === pessoaEmEdicao
    );

    if (indice === -1) return;

    const imc = calcularImc(dados.peso, dados.altura);

    pessoas[indice] = {
        id: pessoaEmEdicao,
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso,
        imc: Number(imc.toFixed(2)),
        classificacao: classificarImc(imc).texto
    };

    salvarPessoas();
}

// ==========================================
// 16. CANCELAR EDIÇÃO
// ==========================================

function cancelarEdicao() {

    pessoaEmEdicao = null;

    formPessoa.reset();

    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;

    limparErro();
}

btnCancelar.addEventListener("click", cancelarEdicao);

// ==========================================
// 17. EXCLUIR PESSOA
// ==========================================

function excluirPessoa(id) {

    const pessoa = pessoas.find(p => p.id === id);

    if (!pessoa) return;

    if (!confirm(`Deseja excluir ${pessoa.nome}?`)) {
        return;
    }

    pessoas = pessoas.filter(p => p.id !== id);

    salvarPessoas();

    if (pessoaEmEdicao === id) {
        cancelarEdicao();
    }

    render();
}

// ==========================================
// 18. CRIAR CÉLULA
// ==========================================

function criarCelula(texto) {

    const td = document.createElement("td");

    td.textContent = texto;

    return td;
}

// ==========================================
// 19. CRIAR LINHA
// ==========================================

function criarLinha(pessoa) {

    const imc = calcularImc(
        Number(pessoa.peso),
        Number(pessoa.altura)
    );

    const classificacao = classificarImc(imc);

    const tr = document.createElement("tr");

    tr.dataset.id = pessoa.id;

    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(pessoa.idade));

    tr.appendChild(
        criarCelula(formatar(pessoa.altura, 2) + " m")
    );

    tr.appendChild(
        criarCelula(formatar(pessoa.peso, 1) + " kg")
    );

    // IMC
    tr.appendChild(
        criarCelula(formatar(imc, 2))
    );

    // Classificação
    const tdClassificacao = document.createElement("td");

    const selo = document.createElement("span");

    selo.classList.add("selo", classificacao.classe);
    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);
    tr.appendChild(tdClassificacao);

    // Botões
    const tdAcoes = document.createElement("td");

    const botaoEditar = document.createElement("button");
    botaoEditar.textContent = "Editar";

    botaoEditar.addEventListener("click", () => {
        editarPessoa(pessoa.id);
    });

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";

    botaoExcluir.addEventListener("click", () => {
        excluirPessoa(pessoa.id);
    });

    tdAcoes.appendChild(botaoEditar);
    tdAcoes.appendChild(botaoExcluir);

    tr.appendChild(tdAcoes);

    return tr;
}

// ==========================================
// 20. RENDERIZAR TABELA
// ==========================================

function render() {

    tabelaPessoas.innerHTML = "";

    if (pessoas.length === 0) {

        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = 7;
        td.classList.add("vazio");
        td.textContent = "Nenhuma pessoa cadastrada ainda.";

        tr.appendChild(td);
        tabelaPessoas.appendChild(tr);

        return;
    }

    pessoas.forEach(pessoa => {
        tabelaPessoas.appendChild(criarLinha(pessoa));
    });
}

// ==========================================
// 21. EVENTO DE CADASTRO
// ==========================================

formPessoa.addEventListener("submit", function(event) {

    event.preventDefault();

    const dados = lerFormulario();

    const erro = validarDados(dados);

    if (erro !== "") {
        mostrarErro(erro);
        return;
    }

    limparErro();

    if (pessoaEmEdicao !== null) {
        atualizarPessoa(dados);
    } else {
        adicionarPessoa(dados);
    }

    cancelarEdicao();

    render();

    inputNome.focus();
});

// ==========================================
// 22. INICIALIZAR SISTEMA
// ==========================================

pessoas = carregarPessoas();

ajustarContadorCodigo();

render();
