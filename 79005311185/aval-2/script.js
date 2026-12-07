
// ==========================================
// OS PRINCIPAIS PROBLEMAS DA TECNOLOGIA
// ==========================================

console.log("OS PROBLEMAS DA TECNOLOGIA");
console.log("==========================");

// 1. Dependência tecnológica
const dependencia = {
    titulo: "Dependência tecnológica",
    explicacao: "O uso excessivo de celulares, computadores e jogos pode causar dependência e prejudicar as atividades do dia a dia.",
    exemplo: "Passar muitas horas nas redes sociais e deixar de estudar."
};

// 2. Problemas de saúde
const saude = {
    titulo: "Problemas de saúde",
    explicacao: "O excesso de tempo diante das telas pode provocar cansaço visual, dores de cabeça, problemas de postura e dificuldades para dormir.",
    exemplo: "Ficar muitas horas usando o celular sem fazer pausas."
};

// 3. Fake News
const fakeNews = {
    titulo: "Fake News",
    explicacao: "A internet facilita a divulgação de notícias falsas, que podem enganar as pessoas e causar confusão na sociedade.",
    exemplo: "Compartilhar uma notícia sem verificar se ela é verdadeira."
};

// 4. Cyberbullying
const cyberbullying = {
    titulo: "Cyberbullying",
    explicacao: "É a prática de ofender, ameaçar ou humilhar alguém por meio da internet e das redes sociais.",
    exemplo: "Publicar comentários ofensivos sobre outra pessoa."
};

// 5. Desemprego tecnológico
const desemprego = {
    titulo: "Desemprego tecnológico",
    explicacao: "Máquinas, robôs e sistemas automatizados podem substituir algumas atividades realizadas por trabalhadores.",
    exemplo: "Caixas automáticos substituindo parte do trabalho nos estabelecimentos."
};

// 6. Crimes virtuais
const crimesVirtuais = {
    titulo: "Crimes virtuais",
    explicacao: "A internet também pode ser utilizada para aplicar golpes, roubar informações pessoais e invadir contas.",
    exemplo: "Golpes por mensagens e roubo de senhas."
};

// 7. Falta de privacidade
const privacidade = {
    titulo: "Falta de privacidade",
    explicacao: "Muitos aplicativos e sites coletam dados dos usuários, o que pode colocar informações pessoais em risco.",
    exemplo: "Divulgar endereço, telefone ou localização na internet."
};

// 8. Impactos ambientais
const meioAmbiente = {
    titulo: "Impactos ambientais",
    explicacao: "A fabricação e o descarte incorreto de aparelhos eletrônicos podem gerar poluição e aumentar o lixo eletrônico.",
    exemplo: "Jogar celulares e baterias no lixo comum."
};

// ==========================================
// LISTA DOS PROBLEMAS
// ==========================================

const problemas = [
    dependencia,
    saude,
    fakeNews,
    cyberbullying,
    desemprego,
    crimesVirtuais,
    privacidade,
    meioAmbiente
];

// ==========================================
// EXIBINDO AS INFORMAÇÕES
// ==========================================

problemas.forEach((problema, indice) => {
    console.log("\n" + (indice + 1) + ". " + problema.titulo);
    console.log("Explicação: " + problema.explicacao);
    console.log("Exemplo: " + problema.exemplo);
});

// ==========================================
// COMO UTILIZAR A TECNOLOGIA COM SEGURANÇA
// ==========================================

const cuidados = [
    "Controlar o tempo de uso dos aparelhos.",
    "Não compartilhar informações pessoais com desconhecidos.",
    "Verificar as notícias antes de compartilhá-las.",
    "Utilizar senhas fortes e seguras.",
    "Respeitar as pessoas nas redes sociais.",
    "Fazer pausas durante o uso das telas.",
    "Descartar corretamente os aparelhos eletrônicos."
];

console.log("\nCOMO EVITAR OS PROBLEMAS:");
cuidados.forEach((cuidado, indice) => {
    console.log((indice + 1) + ". " + cuidado);
});

// ==========================================
// CONCLUSÃO
// ==========================================

console.log("\nCONCLUSÃO:");
console.log(
    "A tecnologia trouxe muitos benefícios para a humanidade, " +
    "mas também apresenta problemas que precisam de atenção. " +
    "Por isso, devemos utilizá-la com responsabilidade, " +
    "equilíbrio e segurança."
);
