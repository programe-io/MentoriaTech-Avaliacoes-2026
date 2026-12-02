// Função de compra
function comprar(fruta) {
    alert("Você selecionou: " + fruta + "! Entre em contato para realizar seu pedido.");
\}

// Função de contato
function enviarMensagem() {
    const nome = document.getElementById("nome").value;
    const mensagem = document.getElementById("mensagem").value;

    if (nome.trim() === "" || mensagem.trim() === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    \}

    alert("Obrigado, " + nome + "! Sua mensagem foi enviada com sucesso.");

    document.getElementById("nome").value = "";
    document.getElementById("mensagem").value = "";
\}$0