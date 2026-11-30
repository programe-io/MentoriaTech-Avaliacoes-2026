
// ======================================
// PROJETO PESSOAL - FRANCIELIO
// JAVASCRIPT INTERATIVO
// ======================================


// 1. MENSAGEM DE BOAS-VINDAS
window.addEventListener("DOMContentLoaded", function() {

    console.log("Site do Francielio carregado com sucesso!");

    const mensagem = document.getElementById("mensagem");

    if (mensagem) {
        mensagem.textContent =
            "Bem-vindo ao meu site pessoal! ⚽";
    }

});


// 2. APRESENTAÇÃO PESSOAL
function apresentar() {

    alert(
        "Olá! Meu nome é Francielio! 😎\n\n" +
        "Tenho 16 anos e gosto muito de jogar bola! ⚽"
    );

}


// 3. AVISO DO INSTAGRAM
function instagram() {

    alert(
        "Você está indo para meu Instagram!\n\n" +
        "Perfil: @010.motorzinho 📱"
    );

}


// 4. MOSTRAR DATA E HORA ATUALIZADAS
function mostrarData() {

    const elemento = document.getElementById("data");

    if (!elemento) {
        return;
    }

    const agora = new Date();

    elemento.textContent =
        "📅 " + agora.toLocaleDateString("pt-BR") +
        " | 🕒 " + agora.toLocaleTimeString("pt-BR");

}


// 5. RELÓGIO AUTOMÁTICO
function atualizarRelogio() {

    const relogio = document.getElementById("relogio");

    if (!relogio) {
        return;
    }

    const agora = new Date();

    relogio.textContent =
        "🕒 " + agora.toLocaleTimeString("pt-BR");

}

setInterval(atualizarRelogio, 1000);


// 6. MENSAGEM DE FUTEBOL
function mensagemFutebol() {

    const frases = [
        "O futebol é minha paixão! ⚽",
        "Nunca desista dos seus sonhos! 🏆",
        "Cada partida é uma nova oportunidade! 🔥",
        "A bola não para de rolar! ⚽",
        "Foco, força e determinação! 💪"
    ];

    const sorteio =
        Math.floor(Math.random() * frases.length);

    const resultado = document.getElementById("frase");

    if (resultado) {
        resultado.textContent = frases[sorteio];
    }

}


// 7. BOTÃO DE VOLTAR AO TOPO
function voltarTopo() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// 8. EFEITO DE ANIMAÇÃO AO ROLAR A PÁGINA
const observador = new IntersectionObserver(
    function(entradas) {

        entradas.forEach(function(entrada) {

            if (entrada.isIntersecting) {
                entrada.target.classList.add("visivel");
            }

        });

    },
    {
        threshold: 0.15
    }
);

document.querySelectorAll(".card").forEach(function(card) {
    observador.observe(card);
});


// 9. ANO AUTOMÁTICO NO RODAPÉ
const ano = document.getElementById("ano");

if (ano) {
    ano.textContent = new Date().getFullYear();
}


// 10. INICIALIZAÇÃO
atualizarRelogio();
