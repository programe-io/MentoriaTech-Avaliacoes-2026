
alert("☠ BEM-VINDO À CASA DO TERROR ☠");

let nome = prompt("Qual é o seu nome?");

alert("Olá, " + nome + "... Você entrou em uma casa abandonada.");

let escolha = prompt(
    "Você encontrou duas portas.\n\n" +
    "1 - Entrar no quarto escuro\n" +
    "2 - Descer para o porão\n\n" +
    "Qual você escolhe?"
);

if (escolha === "1") {
    alert("🚪 Você entrou no quarto...");
    alert("Uma sombra aparece atrás da cortina!");
    alert("VOCÊ PRECISA SAIR DAQUI!");
    
} else if (escolha === "2") {
    alert("🕯️ Você desceu para o porão...");
    alert("Uma voz misteriosa sussurra seu nome...");
    alert("As luzes se apagaram!");
    
} else {
    alert("Você ficou parado... e ouviu passos se aproximando.");
}

let continuar = confirm("Você tem coragem de continuar?");

if (continuar) {
    alert("👻 O filme ainda não acabou...");
    alert("FIM... OU SERÁ QUE NÃO?");
} else {
    alert("Você conseguiu escapar da casa. Por enquanto...");
}

console.log("☠ A ÚLTIMA SESSÃO - O TERROR NUNCA TERMINA ☠");
