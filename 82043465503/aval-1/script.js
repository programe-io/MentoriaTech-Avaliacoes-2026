
// NÚMERO SECRETO
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// CONTADOR DE TENTATIVAS
let tentativas = 0;

// VERIFICA SE O JOGO TERMINOU
let terminou = false;


// FUNÇÃO PARA VERIFICAR O PALPITE
function verificar() {

    if (terminou) return;

    let palpite = Number(document.getElementById("palpite").value);

    let mensagem = document.getElementById("mensagem");

    // VALIDAR NÚMERO
    if (!Number.isInteger(palpite) || palpite < 1 || palpite > 100) {
        mensagem.innerHTML = "⚠️ Digite um número de 1 a 100!";
        return;
    }

    // CONTAR TENTATIVAS
    tentativas++;

    document.getElementById("tentativas").innerHTML = tentativas;

    // VERIFICAR RESPOSTA
    if (palpite === numeroSecreto) {

        mensagem.innerHTML = "🎉 Parabéns! Você acertou!";
        terminou = true;

    } else if (palpite < numeroSecreto) {

        mensagem.innerHTML = "📈 O número secreto é MAIOR!";

    } else {

        mensagem.innerHTML = "📉 O número secreto é MENOR!";

    }

    // LIMPAR CAMPO
    document.getElementById("palpite").value = "";
}


// FUNÇÃO PARA REINICIAR O JOGO
function reiniciar() {

    numeroSecreto = Math.floor(Math.random() * 100) + 1;

    tentativas = 0;

    terminou = false;

    document.getElementById("tentativas").innerHTML = 0;

    document.getElementById("mensagem").innerHTML =
        "Faça sua primeira tentativa!";

    document.getElementById("palpite").value = "";
}
