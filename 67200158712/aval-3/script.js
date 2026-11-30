
function mensagem() {
    alert("Bem-vindo à Escola do Futuro!");
}

function enviar() {
    let nome = document.getElementById("nome").value;

    if (nome.trim() === "") {
        alert("Por favor, digite seu nome!");
    } else {
        alert("Olá, " + nome + "! Seja bem-vindo!");
        document.getElementById("nome").value = "";
    }
}
