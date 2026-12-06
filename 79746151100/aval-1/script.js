
// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function() {
    console.log("Bem-vindo ao Meu Blog de Jogos!");

    alert("🎮 Bem-vindo ao Meu Blog de Jogos!");
});

// EFEITO NOS CARTÕES DE JOGOS
const cards = document.querySelectorAll(".card");

cards.forEach(function(card) {
    card.addEventListener("mouseenter", function() {
        card.style.border = "1px solid #00e5ff";
    });

    card.addEventListener("mouseleave", function() {
        card.style.border = "none";
    });
});

// DESTAQUE DO MENU
const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        links.forEach(function(item) {
            item.style.color = "white";
        });

        link.style.color = "#00e5ff";
    });
});

// BOTÃO DE VOLTAR AO TOPO
const botaoTopo = document.createElement("button");

botaoTopo.innerText = "⬆ Voltar ao topo";
botaoTopo.style.position = "fixed";
botaoTopo.style.bottom = "20px";
botaoTopo.style.right = "20px";
botaoTopo.style.padding = "12px";
botaoTopo.style.background = "#00e5ff";
botaoTopo.style.border = "none";
botaoTopo.style.borderRadius = "8px";
botaoTopo.style.cursor = "pointer";
botaoTopo.style.display = "none";

document.body.appendChild(botaoTopo);

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        botaoTopo.style.display = "block";
    } else {
        botaoTopo.style.display = "none";
    }
});

botaoTopo.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ANO AUTOMÁTICO NO RODAPÉ
const ano = new Date().getFullYear();
const rodape = document.querySelector("footer p");

if (rodape) {
    rodape.innerText =
        `© ${ano} Meu Blog de Jogos - Todos os direitos reservados.`;
}