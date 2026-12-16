
// =================================
// 1. SAUDAÇÃO PERSONALIZADA
// =================================

function saudacao() {
    const hora = new Date().getHours();

    let mensagem;

    if (hora < 12) {
        mensagem = "Bom dia! Seja bem-vindo!";
    } else if (hora < 18) {
        mensagem = "Boa tarde! Seja bem-vindo!";
    } else {
        mensagem = "Boa noite! Seja bem-vindo!";
    }

    document.getElementById("saudacao").textContent = mensagem;
}

saudacao();


// =================================
// 2. RELÓGIO DIGITAL
// =================================

function relogio() {
    const agora = new Date();

    document.getElementById("relogio").textContent =
        agora.toLocaleTimeString("pt-BR");
}

setInterval(relogio, 1000);
relogio();


// =================================
// 3. CONTADOR DE CLIQUES
// =================================

let contador = 0;

function contarCliques() {
    contador++;

    document.getElementById("contador").textContent =
        "Cliques: " + contador;
}


// =================================
// 4. MODO ESCURO
// =================================

function alternarTema() {
    document.body.classList.toggle("tema-escuro");

    const escuro = document.body.classList.contains("tema-escuro");

    document.getElementById("tema").textContent =
        escuro ? "Modo claro" : "Modo escuro";
}


// =================================
// 5. MENSAGEM PERSONALIZADA
// =================================

function enviarMensagem() {
    const nome = document.getElementById("nome").value.trim();

    if (nome === "") {
        alert("Digite seu nome!");
        return;
    }

    alert("Olá, " + nome + "! Seja bem-vindo ao nosso site!");

    document.getElementById("nome").value = "";
}


// =================================
// 6. VOLTAR AO TOPO
// =================================

function voltarTopo() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =================================
// 7. DATA ATUAL
// =================================

function mostrarData() {
    const hoje = new Date();

    document.getElementById("data").textContent =
        hoje.toLocaleDateString("pt-BR");
}

mostrarData();


// =================================
// 8. ANIMAÇÃO DE CARREGAMENTO
// =================================

window.addEventListener("load", function() {
    document.body.classList.add("carregado");
    console.log("Sistema iniciado com sucesso!");
});
