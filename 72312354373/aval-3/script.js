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
    const inputAltura = document.getElementById("input-…