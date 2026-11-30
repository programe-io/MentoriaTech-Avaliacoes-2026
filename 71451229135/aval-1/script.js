JavaScript



function executarCodigo() {

    let codigo = document.getElementById("codigo").value;

    let resultado = document.getElementById("resultado");

    let saida = [];

    try {

        let consoleOriginal = console.log;

        console.log = function(mensagem) {
            saida.push(String(mensagem));
        \};

        new Function(codigo)();

        console.log = consoleOriginal;

        resultado.textContent = saida.length > 0
            ? saida.join("\\n")
            : "Código executado sem mensagens.";

    \} catch (erro) {

        resultado.textContent = "Erro: " + erro.message;

    \} finally {
        console.log = console.log;$0