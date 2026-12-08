function mensagem() {
    alert("Que bom ter você por aqui!");

    document.getElementById("meuBotao").innerText = "Obrigada pela visita!";
    }

function alternarModo() {
    const botao =
document.getElementById("modoNoturno");
        
    document.body.classList.toggle("modo-escuro");

    const modoEscuro = document.body.classList.contains("modo-escuro");

    if (modoEscuro) {
        botao.innerText = "☀️Modo Claro";
        localStorage.setItem("tema", "escuro");
    } else {
        botao.innerText = "🌙Modo Noturno";
        localStorage.setItem("tema", "claro");
    }
 }

 function carregarTema() {
    const temaSalvo = localStorage.getItem("tema");
    const botao = document.getElementById("modoNoturno");

    if (temaSalvo === "escuro") {
        document.body.classList.add("modo-escuro");
        botao.innerText = "☀️Modo Claro";
    } else {
        document.body.classList.remove("modo-escuro");
        botao.innerText = "🌙Modo Noturno";
    }
 }