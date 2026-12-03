
// MENSAGEM DO BOTÃO
function mostrarMensagem() {
    alert("❤️ Adotar é um ato de amor! Proteja e cuide dos animais.");
}

// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function() {
    console.log("Bem-vindo ao site Amor pelos Animais!");
});

// EFEITO NOS CARDS
const cards = document.querySelectorAll(".card");

cards.forEach(function(card) {
    card.addEventListener("click", function() {
        card.style.backgroundColor = "#ffe0c2";

        setTimeout(function() {
            card.style.backgroundColor = "white";
        }, 1000);
    });
});

// BOTÃO DE VOLTAR AO TOPO
const voltarTopo = document.createElement("button");

voltarTopo.textContent = "↑ Voltar ao topo";
voltarTopo.style.position = "fixed";
voltarTopo.style.bottom = "20px";
voltarTopo.style.right = "20px";
voltarTopo.style.display = "none";
voltarTopo.style.zIndex = "1000";

document.body.appendChild(voltarTopo);

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        voltarTopo.style.display = "block";
    } else {
        voltarTopo.style.display = "none";
    }
});

voltarTopo.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
