
// CURTIR PUBLICAÇÕES
function curtir(botao) {
    let contador = botao.querySelector("span");

    let quantidade = Number(contador.textContent);

    quantidade++;

    contador.textContent = quantidade;

    botao.style.background = "#914c7c";
}

// COMENTAR PUBLICAÇÕES
function comentar() {
    let comentario = prompt("Escreva seu comentário:");

    if (comentario && comentario.trim() !== "") {
        alert("Seu comentário foi registrado: " + comentario);
    }
}

// COMPARTILHAR PUBLICAÇÕES
function compartilhar() {
    if (navigator.share) {
        navigator.share({
            title: "Um pouco de tudo que sou",
            text: "Conheça esse cantinho especial!",
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(window.location.href);
        alert("Link copiado! Agora você pode compartilhar.");
    }
}

// FRASES INSPIRADORAS ALEATÓRIAS
const frases = [
    "A vida fica mais bonita quando valorizamos os pequenos momentos. ♡",
    "Nunca deixe de acreditar nos seus sonhos.",
    "Seja sua própria inspiração!",
    "Que nunca faltem motivos para sorrir.",
    "A felicidade mora nos pequenos detalhes.",
    "Viva cada momento com carinho e gratidão.",
    "Tudo acontece no tempo certo.",
    "Um coração cheio de sonhos nunca perde sua beleza."
];

function novaFrase() {
    let sorteio = Math.floor(Math.random() * frases.length);

    document.getElementById("frase-texto").textContent =
        frases[sorteio];
}
