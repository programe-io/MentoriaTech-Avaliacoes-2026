
// ==========================================
// LOOK PERFEITO
// JAVASCRIPT - INTERATIVIDADE
// ==========================================

// MONTAR COMBINAÇÃO DE ROUPAS

function montarLook() {

    const blusa = document.getElementById("blusa").value;
    const parte = document.getElementById("parte").value;
    const calcado = document.getElementById("calcado").value;

    const resultado = document.getElementById("resultado");

    if (blusa === "" || parte === "" || calcado === "") {

        resultado.style.display = "block";

        resultado.innerHTML = `
            <h3>Ops! Falta escolher algumas peças.</h3>
            <p>Selecione a blusa, a parte de baixo e o calçado para montar seu look.</p>
        `;

        return;
    }

    let sugestao = "";
    const conjunto = `${blusa} + ${parte}`;

    // SUGESTÕES DE COMBINAÇÕES

    if (
        blusa === "Blusa branca" ||
        blusa === "Blusa preta"
    ) {
        sugestao = "Ótima escolha! Cores neutras são versáteis e permitem várias combinações.";
    }

    else if (
        blusa === "Blusa rosa" &&
        parte === "Calça branca"
    ) {
        sugestao = "Uma combinação delicada e harmoniosa. O branco equilibra o rosa.";
    }

    else if (
        blusa === "Blusa azul" &&
        parte === "Calça branca"
    ) {
        sugestao = "Uma combinação leve e moderna. O azul e o branco funcionam muito bem juntos.";
    }

    else if (
        blusa === "Blusa vermelha" &&
        parte === "Calça preta"
    ) {
        sugestao = "Uma combinação marcante! O preto cria equilíbrio com o vermelho.";
    }

    else {
        sugestao = "Você criou uma combinação interessante! Experimente acessórios para complementar o visual.";
    }

    // EXIBIR RESULTADO

    resultado.style.display = "block";

    resultado.innerHTML = `
        <h3>Seu look está pronto!</h3>

        <p><strong>Blusa:</strong> ${blusa}</p>

        <p><strong>Parte de baixo:</strong> ${parte}</p>

        <p><strong>Calçado:</strong> ${calcado}</p>

        <br>

        <h3>Sugestão de estilo</h3>

        <p>${sugestao}</p>

        <p>✨ Use sua criatividade e escolha acessórios que combinem com você!</p>
    `;

    resultado.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// EFEITO DE ROLAGEM SUAVE NOS LINKS

document.querySelectorAll('nav a, .hero a').forEach(link => {

    link.addEventListener("click", function(event) {

        const destino = document.querySelector(this.getAttribute("href"));

        if (destino) {
            event.preventDefault();

            destino.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// ANIMAÇÃO DE ENTRADA DOS CARDS

const elementos = document.querySelectorAll(
    ".cor-card, .estilo-card, .dica"
);

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach(entrada => {

        if (entrada.isIntersecting) {

            entrada.target.classList.add("aparecer");

            observador.unobserve(entrada.target);

        }

    });

}, {
    threshold: 0.15
});

elementos.forEach(elemento => {
    observador.observe(elemento);
});


// MENSAGEM NO CONSOLE

console.log("LOOK PERFEITO carregado com sucesso!");
console.log("Descubra seu estilo e crie novas combinações!");
