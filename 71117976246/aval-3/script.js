
// Mensagem de boas-vindas
function mensagem() {
    let nome = prompt("Qual é o seu nome?");

    if (nome === null || nome.trim() === "") {
        alert("Digite seu nome!");
    } else {
        alert("Olá, " + nome + 
        "! Seja bem-vindo à Mentoria Tech! 💜");
    }
}

// Mensagem no console
console.log("Mentoria Tech iniciada!");
console.log("Nunca pare de aprender!");
