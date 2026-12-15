function mostrarMensagem() {
    alert("Olá! Seja bem-vindo ao meu primeiro site!");
}


// =====================================
// 2. ALTERAR TEMA DA PÁGINA
// =====================================

function alterarTema() {
    document.body.classList.toggle("tema-escuro");

    const temaAtivo = document.body.classList.contains("tema-escuro");

    if (temaAtivo) {
        console.log("Tema escuro ativado!");
    } else {
        console.log("Tema claro ativado!");
    }
}


// =====================================
// 3. MOSTRAR DATA E HORA
// =====================================

function atualizarRelogio() {
    const agora = new Date();

    const data = agora.toLocaleDateString("pt-BR");

    const hora = agora.toLocaleTimeString("pt-BR");

    const elemento = document.getElementById("relogio");

    if (elemento) {
        elemento.textContent = "Data: " + data + " | Hora: " + hora;
    }
}

atualizarRelogio();

setInterval(atualizarRelogio, 1000);


// =====================================
// 4. FORMULÁRIO DE CONTATO
// =====================================

function enviarFormulario(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();

    const email = document.getElementById("email").value.trim();

    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || email === "" || mensagem === "") {
        alert("Preencha todos os campos!");
        return;
    }

    const resultado = document.getElementById("resultado");

    resultado.textContent =
        "Obrigado, " + nome + "! Seu formulário foi preenchido com sucesso.";

    document.getElementById("formulario").reset();
}


// =====================================
// 5. INTERAÇÃO COM AS DISCIPLINAS
// =====================================

function mostrarDisciplinas() {

    const disciplinas = [
        "Algorítmica",
        "Programação",
        "Matemática",
        "Informática",
        "Desenvolvimento Web"
    ];

    console.log("Minhas disciplinas:");

    for (let i = 0; i < disciplinas.length; i++) {
        console.log((i + 1) + " - " + disciplinas[i]);
    }
}

mostrarDisciplinas();


// =====================================
// 6. MENSAGEM DE CARREGAMENTO
// =====================================

console.log("Site carregado com sucesso!");
console.log("HTML, CSS e JavaScript conectados!");