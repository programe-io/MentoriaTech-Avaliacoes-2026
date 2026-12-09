
function explorar() {
    document.getElementById("herois").scrollIntoView({
        behavior: "smooth"
    });
}

function detalhes(personagem) {
    alert(
        "Você selecionou: " + personagem +
        "\nBem-vindo ao universo do Homem-Aranha!"
    );
}

function mostrarHistoria() {
    document.getElementById("mensagem").innerHTML =
        "Peter Parker utiliza seus poderes para ajudar as pessoas, " +
        "enfrentando desafios e aprendendo sobre responsabilidade.";
}

const curiosidades = [
    "O Homem-Aranha foi criado por Stan Lee e Steve Ditko.",
    "Peter Parker é conhecido por sua inteligência científica.",
    "Miles Morales faz parte do universo do Homem-Aranha.",
    "O herói apareceu pela primeira vez em 1962.",
    "O sentido aranha ajuda Peter a perceber perigos."
];

function novaCuriosidade() {
    let numero = Math.floor(
        Math.random() * curiosidades.length
    );

    document.getElementById("curiosidade").innerHTML =
        curiosidades[numero];
}
