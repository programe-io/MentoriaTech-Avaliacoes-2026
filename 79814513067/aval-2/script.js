
// EFEITO DE DIGITAÇÃO
const titulo = document.querySelector(".hero h1");

const texto = "Bem-vindo ao Neon Tech";

let indice = 0;

function digitar() {
    if (indice < texto.length) {
        titulo.textContent = texto.substring(0, indice + 1);
        indice++;
        setTimeout(digitar, 80);
    }
}

// INICIAR DIGITAÇÃO
titulo.textContent = "";
digitar();


// ANIMAÇÃO AO ROLAR A PÁGINA
const elementos = document.querySelectorAll(
    ".card, .about h2, .about p, .services h2"
);

elementos.forEach(elemento => {
    elemento.style.opacity = "0";
    elemento.style.transform = "translateY(30px)";
    elemento.style.transition = "all 0.7s ease";
});

function revelarElementos() {
    elementos.forEach(elemento => {
        const posicao = elemento.getBoundingClientRect().top;

        if (posicao < window.innerHeight - 100) {
            elemento.style.opacity = "1";
            elemento.style.transform = "translateY(0)";
        }
    });
}

window.addEventListener("scroll", revelarElementos);

revelarElementos();


// BOTÃO VOLTAR AO TOPO
const voltarTopo = document.createElement("button");

voltarTopo.textContent = "⬆";
voltarTopo.title = "Voltar ao topo";

voltarTopo.style.position = "fixed";
voltarTopo.style.bottom = "25px";
voltarTopo.style.right = "25px";
voltarTopo.style.padding = "15px";
voltarTopo.style.border = "none";
voltarTopo.style.borderRadius = "50%";
voltarTopo.style.background = "#00e5ff";
voltarTopo.style.cursor = "pointer";
voltarTopo.style.fontSize = "20px";
voltarTopo.style.display = "none";
voltarTopo.style.zIndex = "999";

document.body.appendChild(voltarTopo);

window.addEventListener("scroll", () => {
    voltarTopo.style.display =
        window.scrollY > 300 ? "block" : "none";
});

voltarTopo.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ANO AUTOMÁTICO
const rodape = document.querySelector("footer p");

rodape.textContent =
    `© ${new Date().getFullYear()} Neon Tech - Todos os direitos reservados.`;


// EFEITO NOS CARDS
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px) scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0) scale(1)";
    });
});

console.log("Neon Tech carregado com sucesso!");
