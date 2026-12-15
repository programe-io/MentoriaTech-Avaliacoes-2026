
/* 🍓 BLOG PESSOAL DA JOANNA 🍓 */
/* Tema: Moranguinho */

/* Mensagem de boas-vindas */

window.addEventListener("DOMContentLoaded", function() {

    alert("🍓 Seja bem-vinda ao Blog da Joanna! 💗");

    console.log("Bem-vinda ao mundinho doce da Joanna! 🌸");

});


/* Botão de mensagem especial */

function mensagemEspecial() {

    alert(
        "🍓 Oi! Eu sou a Joanna! 💗\n\n" +
        "Seja muito bem-vindo(a) ao meu cantinho especial!\n" +
        "Aqui tudo é feito com muito amor, carinho e moranguinhos! 🌸"
    );

}


/* Mudar a cor do fundo */

function mudarTema() {

    document.body.classList.toggle("tema-rosa");

}


/* Mostrar curiosidade */

function mostrarCuriosidade() {

    const curiosidades = [
        "🍓 Minha vida é mais doce com morangos!",
        "🎀 Amo coisas fofas e delicadas!",
        "🌸 Cada dia é uma nova oportunidade!",
        "💗 Espalhar amor deixa o mundo mais bonito!",
        "✨ Nunca devemos desistir dos nossos sonhos!"
    ];

    const numero = Math.floor(
        Math.random() * curiosidades.length
    );

    const resultado = document.getElementById("curiosidade");

    resultado.textContent = curiosidades[numero];

}


/* Data atual */

function mostrarData() {

    const data = new Date();

    const dataFormatada = data.toLocaleDateString("pt-BR");

    document.getElementById("data").textContent =
        "Hoje é dia " + dataFormatada + " 🍓";

}


/* Botão de carinho */

function enviarCarinho() {

    alert("💕 Obrigada por visitar meu blog! Com carinho, Joanna! 🍓");

}


/* Executar a data automaticamente */

window.addEventListener("DOMContentLoaded", mostrarData);
