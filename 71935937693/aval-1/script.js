
function mostrarMensagem() {
    const mensagem = document.getElementById("mensagem");

    mensagem.innerHTML = "😂 Renam, você é impossível! Sempre cheio de energia e aprontando alguma aventura!";

    mensagem.style.textAlign = "center";
    mensagem.style.color = "#ff5722";
    mensagem.style.fontSize = "20px";
    mensagem.style.fontWeight = "bold";
    mensagem.style.marginTop = "20px";
}

function mostrarMensagem() {
    const mensagem = document.getElementById("mensagem");

    mensagem.innerHTML = "⚽ O futebol é muito mais que um esporte: é paixão, união e emoção! 🏆";

    mensagem.style.color = "#087a36";
}

// Mensagem ao carregar o site
console.log("Bem-vindo ao Mundo do Futebol!");

// Efeito de boas-vindas
window.onload = function() {
    console.log("Site carregado com sucesso!");
};
