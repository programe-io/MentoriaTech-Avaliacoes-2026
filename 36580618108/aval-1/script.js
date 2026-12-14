
// PROJETO: PÁGINA INTERATIVA
// Desenvolvido em JavaScript puro

document.body.innerHTML = "";

document.body.style.cssText = `
    margin: 0;
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #667eea, #764ba2);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: background 0.5s;
`;

let cliques = 0;

const container = document.createElement("div");

container.style.cssText = `
    background: white;
    padding: 40px;
    border-radius: 20px;
    text-align: center;
    width: 320px;
    max-width: 85%;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
`;

const titulo = document.createElement("h1");
titulo.textContent = "Bem-vindo!";
titulo.style.color = "#764ba2";

const descricao = document.createElement("p");
descricao.textContent =
    "Esta é uma página interativa desenvolvida com JavaScript.";

const mensagem = document.createElement("p");
mensagem.textContent = "Clique no botão para começar!";
mensagem.style.color = "#555";

const contador = document.createElement("h2");
contador.textContent = "Cliques: 0";
contador.style.color = "#667eea";

const botao = document.createElement("button");
botao.textContent = "Clique aqui!";

botao.style.cssText = `
    background: #764ba2;
    color: white;
    border: none;
    padding: 14px 25px;
    border-radius: 10px;
    cursor: pointer;
    font-size: 16px;
    margin: 10px;
`;

const botaoCor = document.createElement("button");
botaoCor.textContent = "Mudar cor";

botaoCor.style.cssText = `
    background: #667eea;
    color: white;
    border: none;
    padding: 14px 25px;
    border-radius: 10px;
    cursor: pointer;
    font-size: 16px;
    margin: 10px;
`;

const rodape = document.createElement("p");
rodape.textContent = "Projeto desenvolvido em JavaScript puro.";
rodape.style.cssText = `
    font-size: 12px;
    color: #888;
    margin-top: 25px;
`;

// Interação do botão principal
botao.addEventListener("click", function() {
    cliques++;

    contador.textContent = "Cliques: " + cliques;

    mensagem.textContent =
        "Muito bem! Você já clicou " + cliques + " vez(es)!";

    if (cliques === 5) {
        mensagem.textContent =
            "Parabéns! Você alcançou 5 cliques!";
    }
});

// Alteração das cores da página
const cores = [
    "linear-gradient(135deg, #667eea, #764ba2)",
    "linear-gradient(135deg, #11998e, #38ef7d)",
    "linear-gradient(135deg, #fc4a1a, #f7b733)",
    "linear-gradient(135deg, #2193b0, #6dd5ed)"
];

let corAtual = 0;

botaoCor.addEventListener("click", function() {
    corAtual = (corAtual + 1) % cores.length;
    document.body.style.background = cores[corAtual];
});

// Montagem da página
container.appendChild(titulo);
container.appendChild(descricao);
container.appendChild(mensagem);
container.appendChild(contador);
container.appendChild(botao);
container.appendChild(botaoCor);
container.appendChild(rodape);

document.body.appendChild(container);
