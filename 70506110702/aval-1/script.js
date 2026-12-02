// Estoque dos produtos
const estoque = {
    "Cajuína 500ml": 50,
    "Cajuína 1 Litro": 35,
    "Cajuína 2 Litros": 20
\};

// Consultar estoque
function consultarEstoque() {
    let resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <strong>Estoque disponível:</strong><br>
        Cajuína 500ml: \${estoque["Cajuína 500ml"]\} unidades<br>
        Cajuína 1 Litro: \${estoque["Cajuína 1 Litro"]\} unidades<br>
        Cajuína 2 Litros: \${estoque["Cajuína 2 Litros"]\} unidades
    `;
\}

// Enviar mensagem
function enviarMensagem() {
    let nome = document.getElementById("nome").value;
    let mensagem = document.getElementById("mensagem").value;

    if (nome.trim() === "" || mensagem.trim() === "") {
        alert("Preencha todos os campos!");
        return;
    \}

    alert("Obrigado, " + nome + "! Sua mensagem foi recebida.");

    document.getElementById("nome").value = "";
    document.getElementById("mensagem").value = "";
\}$0