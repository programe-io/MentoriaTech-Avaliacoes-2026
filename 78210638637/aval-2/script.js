
// ALTERNAR ENTRE MODO CLARO E ESCURO

const temaBtn = document.getElementById("temaBtn");

temaBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        temaBtn.innerHTML = "☀️ Modo claro";
    } else {
        temaBtn.innerHTML = "🌙 Modo escuro";
    }

});


// BOTÃO VOLTAR AO TOPO

const topoBtn = document.getElementById("topoBtn");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topoBtn.style.display = "block";
    } else {
        topoBtn.style.display = "none";
    }

});

topoBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// FUNÇÃO PARA VERIFICAR A RESPOSTA DO QUIZ

function verificarResposta(botao, correta) {

    const resultado = document.getElementById("resultado");

    const botoes = document.querySelectorAll(".resposta");

    // Desabilita as respostas depois da escolha
    botoes.forEach(function(item) {
        item.disabled = true;
    });

    if (correta) {

        resultado.innerHTML = "✅ Parabéns! Você acertou!";
        resultado.style.color = "#16a34a";

        botao.style.background = "#bbf7d0";

    } else {

        resultado.innerHTML = "❌ Resposta incorreta! Estude novamente o conteúdo.";
        resultado.style.color = "#dc2626";

        botao.style.background = "#fecaca";

        // Destaca a resposta correta
        botoes.forEach(function(item) {
            if (item.getAttribute("onclick").includes("true")) {
                item.style.background = "#bbf7d0";
            }
        });

    }

}
