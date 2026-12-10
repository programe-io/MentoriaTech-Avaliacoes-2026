
function mensagem() {
    alert("Bem-vindo ao universo do Homem-Aranha! 🕷️");
}

const fatos = [
    "Peter Parker foi criado por Stan Lee e Steve Ditko.",
    "O Homem-Aranha apareceu pela primeira vez em 1962.",
    "Peter Parker é conhecido por sua inteligência científica.",
    "O sentido-aranha ajuda Peter a perceber perigos.",
    "O Homem-Aranha é um dos heróis mais conhecidos da Marvel."
];

function curiosidade() {
    const numero = Math.floor(Math.random() * fatos.length);

    document.getElementById("resultado").textContent =
        fatos[numero];
}

function trocarTema() {
    document.body.classList.toggle("claro");
}
