// Mensagem de boas-vindas
alert("Bem-vindo ao Clone Instagram!");

// Curtir publicação
let curtidas = 0;

function curtir() {
    curtidas++;
    document.getElementById("curtidas").innerText = curtidas + " curtidas";
}