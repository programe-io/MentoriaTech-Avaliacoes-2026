
// ==============================
// EFEITO DE DIGITAÇÃO
// ==============================

const frases = [
    "Estudante de Tecnologia 💻",
    "Futura Desenvolvedora ✨",
    "Apaixonada por Programação 💜",
    "Sempre aprendendo coisas novas!"
];

let fraseAtual = 0;
let letraAtual = 0;
let apagando = false;

const digitacao = document.querySelector("#digitacao");

function escrever() {

    if (!digitacao) return;

    const frase = frases[fraseAtual];

    if (!apagando) {

        digitacao.textContent = frase.substring(
            0,
            letraAtual + 1
        );

        letraAtual++;

        if (letraAtual === frase.length) {
            apagando = true;
            setTimeout(escrever, 1500);
            return;
        }

    } else {

        digitacao.textContent = frase.substring(
            0,
            letraAtual - 1
        );

        letraAtual--;

        if (letraAtual === 0) {
            apagando = false;

            fraseAtual =
                (fraseAtual + 1) % frases.length;
        }
    }

    setTimeout(escrever, apagando ? 50 : 100);
}

escrever();


// ==============================
// ANIMAÇÃO AO ROLAR A PÁGINA
// ==============================

const secoes = document.querySelectorAll("section");

const observador = new IntersectionObserver(
    (entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {
                entrada.target.classList.add("visivel");
            }

        });

    },
    {
        threshold: 0.15
    }
);

secoes.forEach((secao) => {
    observador.observe(secao);
});


// ==============================
// BOTÃO VOLTAR AO TOPO
// ==============================

const botaoTopo = document.querySelector("#voltarTopo");

window.addEventListener("scroll", () => {

    if (botaoTopo) {

        if (window.scrollY > 300) {
            botaoTopo.style.display = "block";
        } else {
            botaoTopo.style.display = "none";
        }

    }

});

if (botaoTopo) {

    botaoTopo.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ==============================
// ANO AUTOMÁTICO
// ==============================

const ano = document.querySelector("#ano");

if (ano) {
    ano.textContent = new Date().getFullYear();
}


// ==============================
// MENSAGEM NO CONSOLE
// ==============================

console.log(
    "Bem-vinda ao portfólio da Emanuelle! 💜"
);


// ==============================
// EFEITO NOS CARDS
// ==============================

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)";
    });

});

