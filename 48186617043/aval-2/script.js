
// 🌷 MEU BLOG PESSOAL - MARIA

// Mensagem de boas-vindas
window.addEventListener("load", function () {
    alert("Seja bem-vindo(a) ao meu cantinho! 💗");
});

// ✨ FRASES MOTIVACIONAIS
const frases = [
    "Nunca pare de acreditar nos seus sonhos! 💗",
    "Cada dia é uma nova oportunidade de evoluir! 🌷",
    "Seja sua melhor versão! ✨",
    "Tudo acontece no tempo certo! 🦋",
    "Continue aprendendo e conquistando seus objetivos! 💕"
];

function novaFrase() {
    const numero = Math.floor(Math.random() * frases.length);

    document.getElementById("frase").textContent =
        frases[numero];
}

// 🎀 MUDAR TEMA DO BLOG
function mudarTema() {
    document.body.classList.toggle("tema-escuro");

    const botao = document.getElementById("tema");

    if (document.body.classList.contains("tema-escuro")) {
        botao.textContent = "☀️ Tema claro";
    } else {
        botao.textContent = "🌙 Tema escuro";
    }
}

// ⏰ RELÓGIO DIGITAL
function atualizarRelogio() {
    const agora = new Date();

    const horario = agora.toLocaleTimeString("pt-BR");

    document.getElementById("relogio").textContent =
        "Agora são " + horario;
}

setInterval(atualizarRelogio, 1000);
atualizarRelogio();

// 💗 MENSAGEM SOBRE MIM
function sobreMim() {
    alert(
        "Oi! Sou Maria, tenho 16 anos! 💗\n\n" +
        "Estudo no Martins em tempo integral.\n" +
        "Moro com meus tios, que são muito importantes na minha vida.\n\n" +
        "Amo escutar música, treinar na academia " +
        "e aprender coisas novas! 🌷"
    );
}

// 🌸 MENSAGEM DE DESPEDIDA
function despedida() {
    alert("Obrigada por visitar meu blog! Volte sempre! 💕");
}
