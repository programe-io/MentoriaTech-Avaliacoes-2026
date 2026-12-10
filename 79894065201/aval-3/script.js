
function boasVindas() {
    alert("🕷️ Bem-vindo ao mundo do Homem-Aranha!");
}

function sortearPoder() {

    let poderes = [
        "🕸️ Lançamento de teias!",
        "⚡ Super força!",
        "🕷️ Sentido aranha!",
        "🏃 Agilidade extraordinária!"
    ];

    let numero = Math.floor(Math.random() * poderes.length);

    document.getElementById("resultado").innerHTML =
        poderes[numero];
}

function enviarMensagem() {

    let nome = document.getElementById("nome").value;
    let mensagem = document.getElementById("mensagem").value;

    if (nome.trim() === "" || mensagem.trim() === "") {
        alert("Preencha todos os campos!");
        return;
    }

    document.getElementById("resposta").innerHTML =
        "Obrigado, " + nome + "! Sua mensagem foi registrada! 🕷️";

    document.getElementById("nome").value = "";
    document.getElementById("mensagem").value = "";
}
