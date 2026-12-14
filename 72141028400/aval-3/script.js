// Aguarda o carregamento do HTML
document.addEventListener("DOMContentLoaded", function () {

    let contadorCodigo = 0;

    function gerarCodigo() {
        return ++contadorCodigo;
    }

    let pessoas = [
        { id: gerarCodigo(), nome: "Maria Silva", idade: 30, altura: 1.65, peso: 60 },
        { id: gerarCodigo(), nome: "João Souza", idade: 45, altura: 1.80, peso: 95 },
    ];

    const tabelaPessoas = document.getElementById("tabela-pessoas");

    const formPessoa = document.getElementById("form-pessoa");
    const btnSalvar = document.getElementById("btn-salvar");

    const inputNome = document.getElementById("input-nome");
    const inputIdade = document.getElementById("input-idade");
    const inputAltura = document.getElementById("input-altura");
    const inputPeso = document.getElementById("input-peso");

    const mensagemErro = document.getElementById("erro");

    const CHAVE_PESSOAS = "pessoas";


    // ==========================================
    // LER FORMULÁRIO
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
    // ADICIONAR PESSOA
    // ==========================================

    function adicionarPessoa(dados) {
        pessoas.push({
            id: gerarCodigo(),
            nome: dados.nome,
            idade: dados.idade,
            altura: dados.altura,
            peso: dados.peso
        });
    }


    // ==========================================
    // EVENTO DO BOTÃO SALVAR
    // ==========================================

    btnSalvar.addEventListener("click", function (e) {

        e.preventDefault();

        const dados = lerFormulario();
        const erro = validarDados(dados);

        if (erro !== "") {
            mostrarErro(erro);
            return;
        }

        limparErro();

        adicionarPessoa(dados);

        salvarPessoas();

        formPessoa.reset();

        inputNome.focus();

        render();

    });


    // ==========================================
    // CRIAR CÉLULA
    // ==========================================

    function criarCelula(texto) {
        const td = document.createElement("td");
        td.textContent = texto;
        return td;
    }


    // ==========================================
    // CRIAR LINHA DA TABELA
    // ==========================================

    function criarLinha(pessoa) {

        const imc = calcularImc(pessoa.peso, pessoa.altura);
        const classificacao = classificarImc(imc);

        const tr = document.createElement("tr");

        tr.dataset.id = pessoa.id;

        tr.appendChild(criarCelula(pessoa.nome));
        tr.appendChild(criarCelula(pessoa.idade));
        tr.appendChild(criarCelula(formatar(pessoa.altura, 2) + " m"));
        tr.appendChild(criarCelula(formatar(pessoa.peso, 1) + " kg"));
        tr.appendChild(criarCelula(formatar(imc, 1)));

        const tdClassificacao = document.createElement("td");
        const selo = document.createElement("span");

        selo.classList.add("selo", classificacao.classe);
        selo.textContent = classificacao.texto;

        tdClassificacao.appendChild(selo);
        tr.appendChild(tdClassificacao);

        // Botão Excluir
        const tdAcoes = document.createElement("td");
        tdAcoes.classList.add("acoes");

        const btnExcluir = document.createElement("button");

        btnExcluir.type = "button";
        btnExcluir.classList.add("remover");
        btnExcluir.textContent = "Excluir";

        btnExcluir.addEventListener("click", function () {
            excluirPessoa(pessoa.id);
        });

        tdAcoes.appendChild(btnExcluir);
        tr.appendChild(tdAcoes);

        return tr;
    }


    // ==========================================
    // VALIDAR DADOS
    // ==========================================

    function validarDados(dados) {

        if (dados.nome.length < 2) {
            return "Informe o nome (mínimo 2 letras).";
        }

        if (!Number.isInteger(dados.idade) ||
            dados.idade < 1 || dados.idade > 120) {

            return "A idade deve ser um número inteiro entre 1 e 120.";
        }

        if (dados.altura < 0.5 || dados.altura > 2.5) {
            return "A altura deve estar entre 0,50 e 2,50 metros.";
        }

        if (dados.peso < 2 || dados.peso > 500) {
            return "O peso deve estar entre 2 e 500 kg.";
        }

        return "";
    }


    // ==========================================
    // MENSAGENS DE ERRO
    // ==========================================

    function mostrarErro(mensagem) {
        mensagemErro.textContent = mensagem;
        mensagemErro.hidden = false;
    }


    function limparErro() {
        mensagemErro.hidden = true;
    }


    // ==========================================
    // FUNÇÕES DE NEGÓCIO
    // ==========================================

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
            minimumFractionDigits: casas,
            maximumFractionDigits: casas
        });
    }


    // ==========================================
    // LOCAL STORAGE
    // ==========================================

    function salvarPessoas() {

        try {
            localStorage.setItem(
                CHAVE_PESSOAS,
                JSON.stringify(pessoas)
            );

        } catch (erro) {
            console.log("Erro ao salvar pessoas:", erro);
        }
    }


    function carregarPessoas() {

        try {

            const texto = localStorage.getItem(CHAVE_PESSOAS);

            if (texto === null) {
                return pessoas;
            }

            const dados = JSON.parse(texto);

            if (Array.isArray(dados)) {
                return dados;
            }

        } catch (erro) {
            console.log("Dados salvos inválidos:", erro);
        }

        return pessoas;
    }


    function ajustarContadorCodigo() {

        let maior = 0;

        pessoas.forEach((pessoa) => {

            if (pessoa.id > maior) {
                maior = pessoa.id;
            }

        });

        contadorCodigo = maior;
    }


    // ==========================================
    // ATUALIZAR TABELA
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

        pessoas.forEach((pessoa) => {
            tabelaPessoas.appendChild(criarLinha(pessoa));
        });
    }


    // ==========================================
    // EXCLUIR PESSOAS
    // ==========================================

    function excluirPessoa(id) {

        pessoas = pessoas.filter((pessoa) => pessoa.id !== id);

        salvarPessoas();

        render();

    }


    // ==========================================
    // INICIALIZAÇÃO
    // ==========================================

    pessoas = carregarPessoas();

    ajustarContadorCodigo();

    render();

});