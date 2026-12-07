javascript

```javascript
// Gabarito - Questionário Box Model CSS

const respostas = [
    {
        questao: 1,
        resposta: "B",
        descricao: "Como caixas retangulares."
    },
    {
        questao: 2,
        resposta: "A",
        descricao: "Conteúdo, padding, borda e margem."
    },
    {
        questao: 3,
        resposta: "A",
        descricao: "Content, Padding, Border e Margin."
    },
    {
        questao: 4,
        resposta: "B",
        descricao: "Para controlar o layout e o espaçamento entre elementos."
    },
    {
        questao: 5,
        resposta: "A",
        descricao: "O layout pode ficar desalinhado ou quebrado."
    },
    {
        questao: 6,
        resposta: "D",
        descricao: "Planejar margens e padding de forma consistente."
    },
    {
        questao: 7,
        resposta: "E",
        descricao: "Border."
    },
    {
        questao: 8,
        resposta: "D",
        descricao: "Espaço entre o conteúdo e a borda."
    },
    {
        questao: 9,
        resposta: "C",
        descricao: "Content."
    },
    {
        questao: 10,
        resposta: "C",
        descricao: "Margin."
    }
];

// Exibir respostas no console
respostas.forEach(item => {
    console.log(
        `Questão ${item.questao}: ${item.resposta} - ${item.descricao}`
    );
});

// Exibir quantidade de questões
console.log(`Total de questões: ${respostas.length}`);
```