
function inicio() {
    document.getElementById("inicio").scrollIntoView({
        behavior: "smooth"
    });
}

function personagens() {
    document.getElementById("personagens").scrollIntoView({
        behavior: "smooth"
    });
}

function sobre() {
    document.getElementById("sobre").scrollIntoView({
        behavior: "smooth"
    });
}

function mensagem() {
    alert("🕷️ Você foi escolhido para fazer parte do time do Homem-Aranha!");
}

function info(nome) {

    const informacoes = {
        "Homem-Aranha":
            "Peter Parker é um jovem herói com poderes de aranha!",

        "Multiverso":
            "O multiverso possui várias versões diferentes do Homem-Aranha!",

        "Nova York":
            "Nova York é uma das principais cidades das aventuras do herói!"
    };

    alert(informacoes[nome]);
}

const curiosidades = [
    "Peter Parker apareceu pela primeira vez em 1962!",

    "O Homem-Aranha foi criado por Stan Lee e Steve Ditko!",

    "O sentido aranha ajuda Peter a perceber perigos!",

    "Miles Morales também é um Homem-Aranha!",

    "O Homem-Aranha é conhecido por proteger Nova York!"
];

let ultima = -1;

function curiosidade() {

    let numero;

    do {
        numero = Math.floor(Math.random() * curiosidades.length);
    } while (numero === ultima);

    ultima = numero;

    document.getElementById("curiosidade").innerText =
        "🕷️ " + curiosidades[numero];
}
