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
            exclu…