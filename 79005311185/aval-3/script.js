
/* =========================================================
   HISTÓRIA DA INTELIGÊNCIA ARTIFICIAL
   JAVASCRIPT COMPLETO E EXPLICATIVO
   ========================================================= */

/* 1. MENSAGEM INICIAL */

console.log("Bem-vindo ao estudo da História da Inteligência Artificial!");
console.log("Este projeto apresenta a evolução da IA ao longo dos anos.");


/* 2. APRESENTAÇÃO DO PROJETO */

const projeto = {
    titulo: "História da Inteligência Artificial",
    tema: "Evolução da tecnologia e das máquinas inteligentes",
    objetivo: "Explicar a origem, o desenvolvimento e o futuro da IA",
    linguagem: "JavaScript",
    categoria: "Tecnologia"
};

console.log("Informações do projeto:");
console.log(projeto);


/* 3. CONCEITO DE INTELIGÊNCIA ARTIFICIAL */

const conceitoIA = {
    nome: "Inteligência Artificial",
    sigla: "IA",
    definicao:
        "É uma área da tecnologia que desenvolve sistemas capazes de realizar tarefas que normalmente exigem capacidades humanas, como aprender, reconhecer padrões, interpretar informações e tomar decisões.",
    funcionamento:
        "Os sistemas utilizam dados, algoritmos e modelos computacionais para identificar padrões e produzir resultados."
};

console.log(conceitoIA);


/* 4. ORIGEM DA INTELIGÊNCIA ARTIFICIAL */

const origem = {
    periodo: "Década de 1940 e 1950",
    pesquisador: "Alan Turing",
    contribuicao:
        "Alan Turing desenvolveu ideias fundamentais para a computação e estudou a possibilidade de máquinas demonstrarem comportamento inteligente.",
    marco:
        "Em 1956, a Conferência de Dartmouth ajudou a estabelecer a Inteligência Artificial como uma área de pesquisa."
};

console.log("Origem da IA:", origem);


/* 5. LINHA DO TEMPO DA INTELIGÊNCIA ARTIFICIAL */

const linhaDoTempo = [
    {
        ano: 1943,
        acontecimento: "Primeiros modelos matemáticos de redes neurais artificiais.",
        importancia:
            "Pesquisadores começaram a estudar modelos inspirados no funcionamento dos neurônios."
    },

    {
        ano: 1950,
        acontecimento: "Alan Turing publica estudos sobre máquinas inteligentes.",
        importancia:
            "O Teste de Turing propõe uma maneira de discutir se uma máquina pode apresentar comportamento semelhante ao humano."
    },

    {
        ano: 1956,
        acontecimento: "Conferência de Dartmouth.",
        importancia:
            "O termo Inteligência Artificial ganhou destaque como campo de pesquisa."
    },

    {
        ano: 1960,
        acontecimento: "Desenvolvimento dos primeiros programas de IA.",
        importancia:
            "Os pesquisadores criaram programas capazes de resolver problemas e manipular símbolos."
    },

    {
        ano: 1970,
        acontecimento: "Primeiro período de dificuldades da IA.",
        importancia:
            "A falta de computadores potentes e de recursos limitou o desenvolvimento de muitos projetos."
    },

    {
        ano: 1980,
        acontecimento: "Crescimento dos sistemas especialistas.",
        importancia:
            "Programas passaram a utilizar conhecimentos específicos para auxiliar decisões em determinadas áreas."
    },

    {
        ano: 1990,
        acontecimento: "Avanços no aprendizado de máquina.",
        importancia:
            "Os computadores começaram a apresentar resultados melhores em tarefas de reconhecimento e análise."
    },

    {
        ano: 2000,
        acontecimento: "Expansão da internet e dos dados digitais.",
        importancia:
            "A quantidade de informações disponíveis ajudou a impulsionar novas pesquisas em IA."
    },

    {
        ano: 2010,
        acontecimento: "Crescimento do aprendizado profundo.",
        importancia:
            "Redes neurais profundas alcançaram resultados importantes em imagens, voz e linguagem."
    },

    {
        ano: 2020,
        acontecimento: "Popularização da inteligência artificial generativa.",
        importancia:
            "Ferramentas passaram a gerar textos, imagens, códigos e outros conteúdos."
    }
];

console.log("Linha do tempo da IA:");

linhaDoTempo.forEach(function(evento) {
    console.log(evento.ano + " - " + evento.acontecimento);
    console.log(evento.importancia);
});


/* 6. PRINCIPAIS PESQUISADORES */

const pesquisadores = [
    {
        nome: "Alan Turing",
        contribuicao:
            "Contribuiu para os fundamentos da computação e para os estudos sobre máquinas inteligentes."
    },

    {
        nome: "John McCarthy",
        contribuicao:
            "Ajudou a estabelecer a área de Inteligência Artificial e criou a linguagem de programação Lisp."
    },

    {
        nome: "Marvin Minsky",
        contribuicao:
            "Foi um dos pioneiros na pesquisa sobre inteligência artificial e sistemas computacionais."
    },

    {
        nome: "Geoffrey Hinton",
        contribuicao:
            "Contribuiu significativamente para o desenvolvimento das redes neurais e do aprendizado profundo."
    },

    {
        nome: "Yann LeCun",
        contribuicao:
            "Realizou pesquisas importantes sobre redes neurais e reconhecimento de imagens."
    },

    {
        nome: "Demis Hassabis",
        contribuicao:
            "Participou do desenvolvimento de pesquisas avançadas em inteligência artificial."
    }
];

console.log("Principais pesquisadores:");

pesquisadores.forEach(pesquisador => {
    console.log(pesquisador.nome);
    console.log(pesquisador.contribuicao);
});


/* 7. TIPOS DE INTELIGÊNCIA ARTIFICIAL */

const tiposIA = [
    {
        nome: "IA Estreita",
        descricao:
            "É desenvolvida para executar tarefas específicas, como reconhecimento facial, tradução e recomendações."
    },

    {
        nome: "IA Geral",
        descricao:
            "É uma forma hipotética de IA que teria capacidade ampla de aprender e realizar diferentes tarefas intelectuais."
    },

    {
        nome: "Superinteligência Artificial",
        descricao:
            "É uma hipótese de inteligência artificial que superaria as capacidades humanas em praticamente todas as áreas."
    },

    {
        nome: "IA Generativa",
        descricao:
            "É capaz de produzir conteúdos novos, como textos, imagens, músicas e códigos, a partir de padrões aprendidos."
    }
];

console.log("Tipos de IA:");

tiposIA.forEach(tipo => {
    console.log(tipo.nome + ": " + tipo.descricao);
});


/* 8. COMO A INTELIGÊNCIA ARTIFICIAL FUNCIONA */

const funcionamentoIA = [
    "Coleta de dados: o sistema recebe informações.",
    "Preparação: os dados são organizados para o treinamento.",
    "Treinamento: o modelo identifica padrões nas informações.",
    "Aprendizado: os parâmetros são ajustados para melhorar os resultados.",
    "Processamento: o sistema recebe uma nova solicitação.",
    "Resultado: a inteligência artificial apresenta uma resposta."
];

console.log("Etapas de funcionamento:");

funcionamentoIA.forEach((etapa, indice) => {
    console.log((indice + 1) + ". " + etapa);
});


/* 9. APLICAÇÕES DA INTELIGÊNCIA ARTIFICIAL */

const aplicacoes = [
    {
        area: "Educação",
        exemplo: "Plataformas de aprendizagem e ferramentas de apoio aos estudos."
    },

    {
        area: "Medicina",
        exemplo: "Auxílio na análise de exames e organização de informações médicas."
    },

    {
        area: "Transportes",
        exemplo: "Sistemas de navegação, previsão de trânsito e assistência ao motorista."
    },

    {
        area: "Agricultura",
        exemplo: "Monitoramento de plantações e análise de condições agrícolas."
    },

    {
        area: "Indústria",
        exemplo: "Automação de processos e manutenção preditiva."
    },

    {
        area: "Comunicação",
        exemplo: "Tradutores automáticos, assistentes virtuais e reconhecimento de voz."
    }
];

console.log("Aplicações da IA:");

aplicacoes.forEach(aplicacao => {
    console.log(aplicacao.area + ": " + aplicacao.exemplo);
});


/* 10. VANTAGENS DA INTELIGÊNCIA ARTIFICIAL */

const vantagens = [
    "Automatização de tarefas repetitivas.",
    "Análise rápida de grandes quantidades de dados.",
    "Auxílio na pesquisa científica.",
    "Apoio à educação e à aprendizagem.",
    "Melhoria de determinados processos industriais.",
    "Possibilidade de auxiliar profissionais em suas atividades."
];

console.log("Vantagens:");

vantagens.forEach(vantagem => {
    console.log("✔ " + vantagem);
});


/* 11. DESVANTAGENS E DESAFIOS */

const desafios = [
    "Possibilidade de substituição de algumas funções profissionais.",
    "Riscos relacionados à privacidade dos dados.",
    "Produção de informações falsas ou incorretas.",
    "Preconceitos presentes nos dados utilizados no treinamento.",
    "Dependência excessiva de ferramentas tecnológicas.",
    "Necessidade de segurança e responsabilidade no desenvolvimento."
];

console.log("Desafios da IA:");

desafios.forEach(desafio => {
    console.log("⚠ " + desafio);
});


/* 12. CURIOSIDADES SOBRE A INTELIGÊNCIA ARTIFICIAL */

const curiosidades = [
    "O termo Inteligência Artificial ganhou destaque em 1956.",
    "Alan Turing é considerado um dos pioneiros da computação.",
    "A IA pode reconhecer padrões em imagens e sons.",
    "Existem sistemas de IA capazes de gerar imagens e textos.",
    "A inteligência artificial é utilizada em diferentes setores da sociedade.",
    "O aprendizado de máquina é uma das áreas importantes da IA."
];

console.log("Curiosidades:");

curiosidades.forEach((curiosidade, indice) => {
    console.log((indice + 1) + ". " + curiosidade);
});


/* 13. FUNÇÃO PARA EXIBIR UM EVENTO HISTÓRICO */

function mostrarEvento(ano) {

    const evento = linhaDoTempo.find(item => item.ano === ano);

    if (evento) {
        console.log("ANO: " + evento.ano);
        console.log("ACONTECIMENTO: " + evento.acontecimento);
        console.log("IMPORTÂNCIA: " + evento.importancia);
    } else {
        console.log("Não existe um evento cadastrado para esse ano.");
    }
}

// Exemplo de utilização:
mostrarEvento(1956);


/* 14. FUNÇÃO PARA PESQUISAR PESQUISADORES */

function pesquisarPesquisador(nome) {

    const resultado = pesquisadores.find(pesquisador =>
        pesquisador.nome.toLowerCase().includes(nome.toLowerCase())
    );

    if (resultado) {
        console.log("Pesquisador encontrado:");
        console.log(resultado.nome);
        console.log(resultado.contribuicao);
    } else {
        console.log("Pesquisador não encontrado.");
    }
}

// Exemplo:
pesquisarPesquisador("Alan");


/* 15. FUNÇÃO PARA CONTAR OS AVANÇOS HISTÓRICOS */

function contarAvancos() {

    console.log(
        "Existem " + linhaDoTempo.length +
        " acontecimentos cadastrados na linha do tempo."
    );

    console.log(
        "Existem " + pesquisadores.length +
        " pesquisadores apresentados."
    );

    console.log(
        "Existem " + aplicacoes.length +
        " áreas de aplicação apresentadas."
    );
}

contarAvancos();


/* 16. INTERAÇÃO COM A PÁGINA HTML */

// Exibe uma mensagem de boas-vindas quando a página é carregada.

document.addEventListener("DOMContentLoaded", function() {

    console.log("Página carregada com sucesso!");

    const titulo = document.querySelector("header h1");

    if (titulo) {
        titulo.title = "Conheça a história da Inteligência Artificial";
    }

});


/* 17. BOTÃO PARA VOLTAR AO TOPO */

const botaoTopo = document.querySelector("#voltarTopo");

if (botaoTopo) {

    botaoTopo.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* 18. SISTEMA DE PESQUISA DE CONTEÚDO */

function pesquisarConteudo() {

    const campo = document.querySelector("#pesquisa");

    if (!campo) return;

    const termo = campo.value.toLowerCase().trim();

    const secoes = document.querySelectorAll("main section");

    secoes.forEach(secao => {

        const conteudo = secao.textContent.toLowerCase();

        secao.style.display =
            conteudo.includes(termo) ? "" : "none";

    });

}


/* 19. QUIZ SOBRE INTELIGÊNCIA ARTIFICIAL */

const perguntas = [
    {
        pergunta: "Em que ano ocorreu a Conferência de Dartmouth?",
        opcoes: ["1943", "1956", "1980", "2000"],
        resposta: "1956"
    },

    {
        pergunta: "Quem foi um dos pioneiros da computação?",
        opcoes: [
            "Alan Turing",
            "Isaac Newton",
            "Albert Einstein",
            "Galileu Galilei"
        ],
        resposta: "Alan Turing"
    },

    {
        pergunta: "O que significa a sigla IA?",
        opcoes: [
            "Internet Avançada",
            "Inteligência Artificial",
            "Informação Automática",
            "Invenção Atual"
        ],
        resposta: "Inteligência Artificial"
    },

    {
        pergunta: "Qual área utiliza IA para analisar exames?",
        opcoes: [
            "Medicina",
            "Turismo",
            "Moda",
            "Arquitetura"
        ],
        resposta: "Medicina"
    }
];

function corrigirResposta(numeroPergunta, respostaUsuario) {

    const pergunta = perguntas[numeroPergunta];

    if (!pergunta) {
        console.log("Pergunta inexistente.");
        return;
    }

    if (respostaUsuario === pergunta.resposta) {
        console.log("Parabéns! Você acertou!");
    } else {
        console.log("Resposta incorreta.");
        console.log("Resposta correta: " + pergunta.resposta);
    }

}

// Exemplo de utilização:
corrigirResposta(0, "1956");


/* 20. RESULTADO DO QUIZ */

function calcularResultado(respostas) {

    let pontos = 0;

    respostas.forEach((resposta, indice) => {

        if (
            perguntas[indice] &&
            resposta === perguntas[indice].resposta
        ) {
            pontos++;
        }

    });

    console.log("Resultado final:");
    console.log(pontos + " de " + perguntas.length + " questões corretas.");

    return pontos;
}


/* 21. O FUTURO DA INTELIGÊNCIA ARTIFICIAL */

const futuroIA = {
    pesquisa:
        "A inteligência artificial continuará sendo pesquisada e desenvolvida.",
    possibilidades: [
        "Sistemas de aprendizagem mais avançados.",
        "Novas ferramentas para pesquisas científicas.",
        "Maior integração com diferentes profissões.",
        "Melhorias em sistemas de acessibilidade.",
        "Novas aplicações na educação e na indústria."
    ],
    responsabilidade:
        "O desenvolvimento da IA deve considerar segurança, privacidade, transparência e responsabilidade humana."
};

console.log("O futuro da IA:", futuroIA);


/* 22. CONCLUSÃO DO PROJETO */

const conclusao = `
A inteligência artificial passou por diversas transformações
desde os primeiros estudos sobre máquinas inteligentes.

Ao longo das décadas, pesquisadores desenvolveram métodos
capazes de fazer computadores reconhecerem padrões,
processarem informações e produzirem conteúdos.

Atualmente, a IA está presente em diversas áreas da sociedade,
contribuindo para a educação, medicina, indústria,
comunicação e pesquisa científica.

Apesar dos benefícios, seu desenvolvimento também exige
responsabilidade, segurança e atenção aos seus desafios.

Por isso, compreender a história da inteligência artificial
é importante para entender o presente e o futuro da tecnologia.
`;

console.log("CONCLUSÃO:");
console.log(conclusao);


/* =========================================================
   FIM DO PROJETO - HISTÓRIA DA INTELIGÊNCIA ARTIFICIAL
   ========================================================= */
