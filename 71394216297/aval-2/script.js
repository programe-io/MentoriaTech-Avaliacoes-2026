let nome = prompt("Digite seu nome:");

let idade = Number(prompt("Digite sua idade:"));

document.write("<h1>Olá, " + nome + "!</h1>");
document.write("<p>Você tem " + idade + " anos.</p>");

if (idade >= 18) {
    document.write("<p>Você é maior de idade.</p>");
    } else {
        document.write("<p>Você é menor de idade.</p>");
        }