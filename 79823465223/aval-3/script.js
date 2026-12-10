
function mensagem() {
    alert("Bem-vindo ao projeto BNT! 🚀");
}

function abrirCard(nome) {
    alert("Você selecionou: " + nome);
}

// Alternar tema claro e escuro

const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", function() {

    document.body.classList.toggle("escuro");

    if (document.body.classList.contains("escuro")) {
        botaoTema.textContent = "☀️";
    } else {
        botaoTema.textContent = "🌙";
    }

});
