let nome = "João";
let idade = 20;
let aprovado = true;

console.log("Nome:", nome);
console.log("Idade:", idade);
console.log("Aprovado:", aprovado);

console.log("Tipo do nome:", typeof nome);
console.log("Tipo da idade:", typeof idade);
console.log("Tipo do aprovado:", typeof aprovado);


// ======================================
// 2. OPERADORES
// ======================================

let numero1 = 10;
let numero2 = 5;

// Operadores aritméticos
console.log("Adição:", numero1 + numero2);
console.log("Subtração:", numero1 - numero2);
console.log("Multiplicação:", numero1 * numero2);
console.log("Divisão:", numero1 / numero2);
console.log("Resto:", numero1 % numero2);

// Operadores relacionais
console.log("Maior:", numero1 > numero2);
console.log("Menor:", numero1 < numero2);
console.log("Igual:", numero1 === numero2);

// Operadores lógicos
console.log("E:", numero1 > 5 && numero2 < 10);
console.log("OU:", numero1 < 5 || numero2 < 10);


// ======================================
// 3. ESTRUTURAS CONDICIONAIS
// ======================================

// Seleção IF e ELSE
let nota = 8;

if (nota >= 7) {
    console.log("Aluno aprovado!");
} else {
    console.log("Aluno reprovado!");
}


// Seleção SWITCH
let opcao = 2;

switch (opcao) {

    case 1:
        console.log("Cadastrar");
        break;

    case 2:
        console.log("Consultar");
        break;

    case 3:
        console.log("Excluir");
        break;

    default:
        console.log("Opção inválida!");
}


// Repetição FOR
for (let i = 1; i <= 5; i++) {
    console.log("Contagem:", i);
}


// Repetição WHILE
let contador = 1;

while (contador <= 5) {
    console.log("Número:", contador);
    contador++;
}


// ======================================
// 4. FUNÇÕES
// ======================================

// Função simples
function saudacao() {
    console.log("Bem-vindo ao estudo de JavaScript!");
}

saudacao();


// Função com parâmetros
function somar(a, b) {
    return a + b;
}

let resultado = somar(10, 20);

console.log("Resultado da soma:", resultado);


// Função para verificar aprovação
function verificarAprovacao(nota) {

    if (nota >= 7) {
        return "Aprovado";
    }

    return "Reprovado";
}

console.log(verificarAprovacao(8));


// ======================================
// 5. INTRODUÇÃO À ESTRUTURA DE DADOS
// ======================================

// ARRAY
let alunos = [
    "João",
    "Maria",
    "Pedro"
];

console.log("Lista de alunos:", alunos);

// Adicionar elemento
alunos.push("Ana");

// Remover último elemento
alunos.pop();

// Percorrer array
alunos.forEach(function(aluno) {
    console.log("Aluno:", aluno);
});


// OBJETO
let pessoa = {
    nome: "Carlos",
    idade: 25,
    profissao: "Programador"
};

console.log("Nome:", pessoa.nome);
console.log("Idade:", pessoa.idade);
console.log("Profissão:", pessoa.profissao);


// ARRAY DE OBJETOS
let tarefas = [

    {
        codigo: 1,
        titulo: "Estudar JavaScript",
        concluida: false
    },

    {
        codigo: 2,
        titulo: "Fazer atividade",
        concluida: true
    }

];

tarefas.forEach(function(tarefa) {

    console.log("Código:", tarefa.codigo);
    console.log("Título:", tarefa.titulo);
    console.log("Concluída:", tarefa.concluida);

});


// ======================================
// 6. EXIBIR MENSAGEM NO HTML
// ======================================

function exibirMensagem() {

    const mensagem = document.getElementById("mensagem");

    if (mensagem) {
        mensagem.textContent =
            "Parabéns! Você está aprendendo JavaScript!";
    }

}

console.log("Sistema de estudos carregado com sucesso!");