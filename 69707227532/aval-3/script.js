
// ===================================
// 1. EFEITO DE DIGITAÇÃO
// ===================================

const frases = [
    "Explorando o mundo da tecnologia 💻",
    "Futura desenvolvedora 🚀",
    "Transformando ideias em projetos ✨",
    "Construindo meu futuro! 💜"
];

let fraseIndex = 0;
let letraIndex = 0;
let apagando = false;

const digitacao = document.querySelector("#digitacao");

function efeitoDigitacao() {

    if (!digitacao) return;

    const frase = frases[fraseIndex];

    if (!apagando) {

        digitacao.textContent = frase.substring(
            0, letraIndex + 1
        );

        letraIndex++;

        if (letraIndex === frase.length) {
            apagando = true;
            setTimeout(efeitoDigitacao, 1500);
            return;
        }

    } else {

        digitacao.textContent = frase.substring(
            0, letraIndex - 1
        );

        letraIndex--;

        if (letraIndex === 0) {
            apagando = false;
            fraseIndex = (fraseIndex + 1) % frases.length;
        }
    }

    setTimeout(efeitoDigitacao, apagando ? 45 : 90);
}

efeitoDigitacao();


// ===================================
// 2. CRIAR ESTRELAS
// ===================================

const quantidadeEstrelas = 60;

for (let i = 0; i < quantidadeEstrelas; i++) {

    const estrela = document.createElement("div");

    estrela.classList.add("estrela-fundo");

    estrela.style.left = Math.random() * 100 + "%";
    estrela.style.top = Math.random() * 100 + "%";

    estrela.style.animationDelay =
        Math.random() * 4 + "s";

    document.body.appendChild(estrela);
}


// ===================================
// 3. ANIMAÇÃO DAS SEÇÕES
// ===================================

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


// ===================================
// 4. BOTÃO VOLTAR AO TOPO
// ===================================

const botaoTopo = document.querySelector("#voltarTopo");

window.addEventListener("scroll", () => {

    if (botaoTopo) {

        botaoTopo.style.display =
            window.scrollY > 300 ? "block" : "none";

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


// ===================================
// 5. ANO AUTOMÁTICO
// ===================================

const ano = document.querySelector("#ano");

if (ano) {

    ano.textContent = new Date().getFullYear();

}


// ===================================
// 6. EFEITO NOS CARDS
// ===================================

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {
        card.style.boxShadow =
            "0 0 30px rgba(168, 85, 247, 0.5)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.boxShadow = "none";
    });

});


// ===================================
// 7. MENSAGEM DE BOAS-VINDAS
// ===================================

console.log(
    "✨ Bem-vinda ao Universo Digital da Emanuelle! 💜"
);

