
// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function() {
    console.log("Bem-vindo ao GameZone!");

    alert("🎮 Bem-vindo ao GameZone! Prepare-se para jogar!");
});


// BOTÃO DE NOVIDADES
function mostrarMensagem() {
    const mensagem = document.getElementById("mensagem");

    mensagem.textContent =
        "🚀 Fique ligado! Novos jogos e novidades estão chegando ao GameZone!";
}


// PESQUISA DE JOGOS
function pesquisarJogo() {
    const pesquisa = document.getElementById("pesquisa")
        .value.toLowerCase();

    const jogos = document.querySelectorAll(".card");

    jogos.forEach(function(jogo) {
        const nome = jogo.querySelector("h3")
            .textContent.toLowerCase();

        if (nome.includes(pesquisa)) {
            jogo.style.display = "block";
        } else {
            jogo.style.display = "none";
        }
    });
}


// CURIOSIDADES GAMER
const curiosidades = [
    "Minecraft é um dos jogos mais vendidos da história.",
    "Roblox permite que usuários criem suas próprias experiências.",
    "Fortnite é conhecido por seus eventos especiais.",
    "Os videogames podem estimular raciocínio e criatividade.",
    "Existem jogos de aventura, ação, corrida e estratégia."
];

function mostrarCuriosidade() {
    const indice = Math.floor(
        Math.random() * curiosidades.length
    );

    document.getElementById("curiosidade").textContent =
        curiosidades[indice];
}


// EFEITO NOS CARDS
const cards = document.querySelectorAll(".card");

cards.forEach(function(card) {
    card.addEventListener("mouseenter", function() {
        card.style.transform = "translateY(-10px)";
    });

    card.addEventListener("mouseleave", function() {
        card.style.transform = "translateY(0)";
    });
});


// ANO AUTOMÁTICO NO RODAPÉ
const ano = new Date().getFullYear();

console.log("Ano atual: " + ano);
