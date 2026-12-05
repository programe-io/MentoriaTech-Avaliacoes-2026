let nome = prompt("Digite seu nome:");

let idade = prompt("Digite sua idade:");

let turma = prompt("Digite sua turma:");

alert("Cadastro realizado com sucesso!");

console.log("DADOS DO ALUNO");
console.log("Nome: " + nome);
console.log("Idade: " + idade);
console.log("Turma: " + turma);

if (idade >= 18) {
    console.log("Aluno maior de idade.");
    } else {
        console.log("Aluno menor de idade.");
        }