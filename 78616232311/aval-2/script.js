
// Criar o conteúdo da página
document.body.innerHTML = `
<div class="container">
    <h1>🚀 Meu Programa</h1>
    <p>Bem-vindo ao meu sistema!</p>

    <div id="relogio">00:00:00</div>

    <button id="botao">CLIQUE AQUI</button>

    <h3 id="mensagem"></h3>
</div>
`;

// Criar o estilo pelo JavaScript
document.body.style.cssText = `
    margin: 0;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: Arial;
    background: linear-gradient(135deg, #050505, #150044, #003344);
    color: white;
`;

const container = document.querySelector(".container");

container.style.cssText = `
    background: #111;
    padding: 40px;
    border-radius: 20px;
    text-align: center;
    box-shadow: 0 0 30px cyan;
    border: 2px solid cyan;
`;

const relogio = document.getElementById("relogio");

relogio.style.cssText = `
    font-size: 40px;
    color: cyan;
    margin: 25px;
`;

const botao = document.getElementById("botao");

botao.style.cssText = `
    padding: 15px 30px;
    border: 2px solid cyan;
    border-radius: 30px;
    background: transparent;
    color: cyan;
    cursor: pointer;
    font-size: 18px;
`;

function atualizarRelogio() {
    relogio.textContent =
        new Date().toLocaleTimeString("pt-BR");
}

setInterval(atualizarRelogio, 1000);
atualizarRelogio();

botao.addEventListener("click", () => {
    document.getElementById("mensagem").textContent =
        "🔥 VOCÊ CONSEGUIU!";
});
