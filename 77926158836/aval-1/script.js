
// MENSAGEM DE BOAS-VINDAS

window.addEventListener("load", function() {
    alert("Bem-vindo ao Mundo Mágico de Harry Potter! 🪄");
});


// DESCOBRIR CASA DE HOGWARTS

function descobrirCasa() {

    const casas = [
        "Grifinória 🦁",
        "Sonserina 🐍",
        "Corvinal 🦅",
        "Lufa-Lufa 🦡"
    ];

    const sorteio = Math.floor(Math.random() * casas.length);

    document.getElementById("resultado")
        .textContent = "Sua casa é: " + casas[sorteio] + "!";

}


// MODO MÁGICO

function modoMagico() {

    document.body.classList.toggle("magico");

}


// FEITIÇO

function lancarFeitico() {

    const feiticos = [
        "Expecto Patronum! ✨",
        "Wingardium Leviosa! 🪄",
        "Expelliarmus! ⚡",
        "Lumos! 💡"
    ];

    const sorteio = Math.floor(Math.random() * feiticos.length);

    document.getElementById("feitico")
        .textContent = feiticos[sorteio];

}


// CURIOSIDADES

function mostrarCuriosidade() {

    const curiosidades = [
        "Hogwarts possui quatro casas.",
        "A plataforma de embarque do Expresso de Hogwarts é a 9¾.",
        "O patrono de Harry Potter tem a forma de um cervo.",
        "Hermione é conhecida por sua inteligência e dedicação aos estudos.",
        "Dumbledore foi diretor de Hogwarts."
    ];

    const sorteio = Math.floor(Math.random() * curiosidades.length);

    document.getElementById("curiosidade")
        .textContent = curiosidades[sorteio];

}
