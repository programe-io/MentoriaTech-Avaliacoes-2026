
// RELÓGIO DIGITAL

function atualizarRelogio() {

    const agora = new Date();

    const hora = agora.toLocaleTimeString('pt-BR');

    document.getElementById('relogio').textContent =
        'HORÁRIO ATUAL: ' + hora;

}

atualizarRelogio();

setInterval(atualizarRelogio, 1000);


// MODO CLARO E ESCURO

function alternarTema() {

    document.body.classList.toggle('claro');

    const botao = document.getElementById('tema');

    if (document.body.classList.contains('claro')) {

        botao.textContent = '☀️ Tema';

    } else {

        botao.textContent = '🌙 Tema';

    }

}


// MENSAGEM INTERATIVA

function surpresa() {

    alert(
        '🚀 O futuro pertence a quem tem coragem de inovar! ' +
        'Continue aprendendo e transformando suas ideias em realidade!'
    );

}


// ANIMAÇÃO AO ROLAR A PÁGINA

const elementos = document.querySelectorAll('.animar');

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            entrada.target.classList.add('visivel');

        }

    });

}, {
    threshold: 0.15
});

elementos.forEach((elemento) => {

    observador.observe(elemento);

});
