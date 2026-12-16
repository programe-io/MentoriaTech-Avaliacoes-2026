// Contador
let contador = 0;

function aumentar() {
    contador++;
    document.getElementById("numero").textContent = contador;
}

function diminuir() {
    contador--;
    document.getElementById("numero").textContent = contador;
}

function zerar() {
    contador = 0;
    document.getElementById("numero").textContent = contador;
}

// Verificar idade
function verificarIdade() {
    let idade = Number(document.getElementById("idade").value);
    
    if (idade >= 18) {
        alert("Você é maior de idade! ✅");
    } else {
        alert("Você é menor de idade! ❌");
    }
}
