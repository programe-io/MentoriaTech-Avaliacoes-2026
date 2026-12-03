
// SELECIONAR ELEMENTOS

const botao = document.getElementById("btnMensagem");

const mensagem = document.getElementById("mensagem");


// FUNÇÃO DO BOTÃO

function mostrarMensagem() {

    mensagem.innerHTML =
        "Olá! JavaScript funcionando perfeitamente!";

}


// EVENTO DE CLIQUE

botao.addEventListener("click", mostrarMensagem);
