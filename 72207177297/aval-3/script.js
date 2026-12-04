
/* ==========================================================
   CALCULADORA DE IMC
   ========================================================== */

// ---------- Elementos do HTML ----------

const formulario = document.getElementById("form-pessoa");

const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const tabelaPessoas = document.getElementById("tabela-pessoas");

const tituloForm = document.getElementById("titulo-form");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");

const mensagemErro = document.getElementById("erro");

// ---------- Variáveis do sistema ----------

// Armazena todas as pessoas cadastradas.
let pessoas = [];

// Guarda o índice da pessoa que está sendo editada.
// null significa que estamos cadastrando uma nova pessoa.
let indiceEdicao = null;


// ==========================================================
// 1. CALCULAR O IMC
// ==========================================================

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}


// ==========================================================
// 2. CLASSIFICAR O IMC
// ==========================================================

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


// ==========================================================
// 3. VALIDAR OS DADOS
// ==========================================================

function validarDados(nome, idade, altura, peso) {

    limparErros();

    if (nome.trim() === "") {
        mostrarErro("Informe o nome da pessoa.");
        inputNome.focus();
        return false;
    }

    if (nome.length > 50) {
        mostrarErro("O nome deve ter no máximo 50 caracteres.");
        inputNome.focus();
        return false;
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        mostrarErro("Informe uma idade entre 1 e 120 anos.");
        inputIdade.focus();
        return false;
    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        mostrarErro("A altura deve estar entre 0,50 m e 2,50 m.");
        inputAltura.focus();
        return false;
    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        mostrarErro("O peso deve estar entre 2 kg e 500 kg.");
        inputPeso.focus();
        return false;
    }

    return true;
}


// ==========================================================
// 4. EXIBIR MENSAGENS DE ERRO
// ==========================================================

function mostrarErro(mensagem) {

    mensagemErro.textContent = mensagem;
    mensagemErro.hidden = false;
}

function limparErros() {

    mensagemErro.textContent = "";
    mensagemErro.hidden = true;
}


// ==========================================================
// 5. FORMATAR NÚMEROS
// ==========================================================

function formatarNumero(numero, casas = 2) {

    return numero.toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}


// ==========================================================
// 6. CADASTRAR OU ATUALIZAR PESSOA
// ==========================================================

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = inputNome.value.trim();
    const idade = inputIdade.valueAsNumber;
    const altura = inputAltura.valueAsNumber;
    const peso = inputPeso.valueAsNumber;

    // Verifica se os dados estão corretos.
    if (!validarDados(nome, idade, altura, peso)) {
        return;
    }

    // Calcula o IMC.
    const imc = calcularIMC(peso, altura);

    // Classifica o resultado.
    const classificacao = classificarIMC(imc);

    // Cria o objeto da pessoa.
    const pessoa = {
        nome: nome,
        idade: idade,
        altura: altura,
        peso: peso,
        imc: imc,
        classificacao: classificacao.texto,
        classe: classificacao.classe
    };

    // Verifica se está editando ou cadastrando.
    if (indiceEdicao === null) {

        pessoas.push(pessoa);

    } else {

        pessoas[indiceEdicao] = pessoa;

    }

    // Atualiza a tabela.
    renderizarTabela();

    // Limpa o formulário.
    limparFormulario();

});


// ==========================================================
// 7. EXIBIR PESSOAS NA TABELA
// ==========================================================

function renderizarTabela() {

    // Limpa o conteúdo anterior.
    tabelaPessoas.replaceChildren();

    // Verifica se existem pessoas cadastradas.
    if (pessoas.length === 0) {

        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 7;
        celula.className = "vazio";
        celula.textContent = "Nenhuma pessoa cadastrada.";

        linha.appendChild(celula);
        tabelaPessoas.appendChild(linha);

        return;
    }

    // Percorre todas as pessoas cadastradas.
    pessoas.forEach(function(pessoa, indice) {

        const linha = document.createElement("tr");

        // Destaca a pessoa que está sendo editada.
        if (indice === indiceEdicao) {
            linha.classList.add("em-edicao");
        }

        // Nome.
        adicionarCelula(linha, pessoa.nome);

        // Idade.
        adicionarCelula(linha, pessoa.idade + " anos");

        // Altura.
        adicionarCelula(
            linha,
            formatarNumero(pessoa.altura) + " m"
        );

        // Peso.
        adicionarCelula(
            linha,
            formatarNumero(pessoa.peso) + " kg"
        );

        // IMC.
        adicionarCelula(
            linha,
            formatarNumero(pessoa.imc)
        );

        // Classificação.
        const celulaClassificacao = document.createElement("td");

        const selo = document.createElement("span");

        selo.className = "selo " + pessoa.classe;
        selo.textContent = pessoa.classificacao;

        celulaClassificacao.appendChild(selo);
        linha.appendChild(celulaClassificacao);

        // Botões de ação.
        const celulaAcoes = document.createElement("td");

        celulaAcoes.className = "acoes";

        // Botão editar.
        const btnEditar = document.createElement("button");

        btnEditar.type = "button";
        btnEditar.textContent = "Editar";
        btnEditar.dataset.acao = "editar";
        btnEditar.dataset.indice = indice;

        // Botão excluir.
        const btnRemover = document.createElement("button");

        btnRemover.type = "button";
        btnRemover.textContent = "Excluir";
        btnRemover.className = "remover";
        btnRemover.dataset.acao = "remover";
        btnRemover.dataset.indice = indice;

        celulaAcoes.appendChild(btnEditar);
        celulaAcoes.appendChild(btnRemover);

        linha.appendChild(celulaAcoes);

        tabelaPessoas.appendChild(linha);

    });

}


// ==========================================================
// 8. CRIAR CÉLULAS DA TABELA
// ==========================================================

function adicionarCelula(linha, conteudo) {

    const celula = document.createElement("td");

    celula.textContent = conteudo;

    linha.appendChild(celula);

}


// ==========================================================
// 9. EDITAR PESSOA
// ==========================================================

function editarPessoa(indice) {

    const pessoa = pessoas[indice];

    if (!pessoa) {
        return;
    }

    // Preenche os campos com os dados cadastrados.
    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    // Guarda o índice da pessoa.
    indiceEdicao = indice;

    // Altera os textos do formulário.
    tituloForm.textContent = "Editar pessoa";
    btnSalvar.textContent = "Atualizar";

    // Exibe o botão cancelar.
    btnCancelar.hidden = false;

    limparErros();

    renderizarTabela();

    // Leva o foco para o campo nome.
    inputNome.focus();

}


// ==========================================================
// 10. EXCLUIR PESSOA
// ==========================================================

function removerPessoa(indice) {

    if (!pessoas[indice]) {
        return;
    }

    // Remove a pessoa do array.
    pessoas.splice(indice, 1);

    // Ajusta a edição caso uma pessoa anterior seja removida.
    if (indiceEdicao === indice) {

        limparFormulario();

    } else if (indiceEdicao !== null && indice < indiceEdicao) {

        indiceEdicao--;

    }

    // Atualiza a tabela.
    renderizarTabela();

}


// ==========================================================
// 11. CONTROLAR OS BOTÕES DA TABELA
// ==========================================================

tabelaPessoas.addEventListener("click", function(event) {

    const botao = event.target.closest("button[data-acao]");

    if (!botao || !tabelaPessoas.contains(botao)) {
        return;
    }

    const indice = Number(botao.dataset.indice);

    if (!Number.isInteger(indice) || !pessoas[indice]) {
        return;
    }

    const acao = botao.dataset.acao;

    if (acao === "editar") {

        editarPessoa(indice);

    }

    if (acao === "remover") {

        removerPessoa(indice);

    }

});


// ==========================================================
// 12. CANCELAR EDIÇÃO
// ==========================================================

btnCancelar.addEventListener("click", function() {

    limparFormulario();

});


// ==========================================================
// 13. LIMPAR FORMULÁRIO
// ==========================================================

function limparFormulario() {

    formulario.reset();

    indiceEdicao = null;

    tituloForm.textContent = "Nova pessoa";

    btnSalvar.textContent = "Salvar";

    btnCancelar.hidden = true;

    limparErros();

    renderizarTabela();

}


// ==========================================================
// 14. LIMPAR ERROS AO DIGITAR
// ==========================================================

[ inputNome, inputIdade, inputAltura, inputPeso ].forEach(function(campo) {

    campo.addEventListener("input", function() {

        limparErros();

    });

});


// ==========================================================
// 15. INICIALIZAR A APLICAÇÃO
// ==========================================================

// Exibe a mensagem de tabela vazia ao abrir a página.
renderizarTabela();
