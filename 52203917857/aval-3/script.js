
// =================================
// 1. MENSAGEM DE BOAS-VINDAS
// =================================

window.addEventListener("load", () => {
    console.log("Site carregado com sucesso!");

    const titulo = document.querySelector(".banner h2");

    if (titulo) {
        titulo.style.opacity = "1";
    }
});


// =================================
// 2. BOTÃO DE TEMA ESCURO
// =================================

function alternarTema() {
    document.body.classList.toggle("dark-mode");

    const temaEscuro = document.body.classList.contains("dark-mode");

    localStorage.setItem("tema", temaEscuro ? "escuro" : "claro");
}

// Recuperar tema salvo
if (localStorage.getItem("tema") === "escuro") {
    document.body.classList.add("dark-mode");
}


// =================================
// 3. RELÓGIO DIGITAL
// =================================

function atualizarRelogio() {
    const agora = new Date();

    const horario = agora.toLocaleTimeString("pt-BR");

    const relogio = document.getElementById("relogio");

    if (relogio) {
        relogio.textContent = horario;
    }
}

setInterval(atualizarRelogio, 1000);
atualizarRelogio();


// =================================
// 4. BOTÃO DE VOLTAR AO TOPO
// =================================

function voltarAoTopo() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =================================
// 5. ANIMAÇÃO DOS CARDS
// =================================

const cards = document.querySelectorAll(".card");

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
        }
    });
}, {
    threshold: 0.2
});

cards.forEach((card) => {
    observador.observe(card);
});


// =================================
// 6. FORMULÁRIO DE CONTATO
// =================================

const formulario = document.querySelector("#formulario");

if (formulario) {
    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        alert("Formulário enviado com sucesso!");

        formulario.reset();
    });
}


// =================================
// 7. DATA ATUAL
// =================================

const data = document.getElementById("data");

if (data) {
    data.textContent = new Date().toLocaleDateString("pt-BR");
}
