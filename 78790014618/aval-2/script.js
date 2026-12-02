/* ==========================================================================
   Script Principal (index.js) - Tema Acústico: Deixe-me Ir (1Kilo)
   Criado e assinado por: Larissa Nunes
   ========================================================================== */

const obraConfig = {
    titulo: "Deixe-me Ir",
    coletivo: "1Kilo",
    assinatura: "Larissa Nunes",
    ano: new Date().getFullYear()
};

const trechosDeixeMeIr = [
    {
        verso: "Menina, me dá sua mão, pense bem antes de agir, se não for agora, te espero lá fora, então deixe-me ir...",
        autor: "Pablo Martins"
    },
    {
        verso: "Eu não vou mais chorar por você, nem tentar entender o que aconteceu entre nós...",
        autor: "Baviera"
    },
    {
        verso: "Às vezes o silêncio fala mais alto que mil palavras ditas sem sentimento...",
        autor: "Knust"
    },
    {
        verso: "Cada acorde desse violão carrega um pedaço do que ficou para trás...",
        autor: "Sessão Acústica 1Kilo"
    }
];

let reflexoes = [
    {
        nome: "Camila Souza",
        texto: "A versão acústica de Deixe-me Ir tem uma sensibilidade única. Muito bom o projeto, Larissa!",
        momento: "Hoje"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    atualizarAssinaturaRodape();
    ativarRolagemSuave();
    criarCardVersoAleatorio();
    criarMuralReflexoes();
});

// Garante a assinatura de Larissa Nunes no rodapé
function atualizarAssinaturaRodape() {
    const footer = document.querySelector("footer");
    if (!footer) return;

    footer.innerHTML = `
        <p>© ${obraConfig.ano} • Especial Acústico "${obraConfig.titulo}" (${obraConfig.coletivo})</p>
        <p class="assinatura">Criado e assinado por: <strong>${obraConfig.assinatura}</strong></p>
    `;
}

// Rolagem suave para links internos (#)
function ativarRolagemSuave() {
    const links = document.querySelectorAll("a[href^='#']");
    links.forEach(link => {
        link.addEventListener("click", (evento) => {
            const alvoSeletor = link.getAttribute("href");
            const alvoElemento = document.querySelector(alvoSeletor);
            if (alvoElemento) {
                evento.preventDefault();
                alvoElemento.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
}

// Adiciona uma seção interativa para sortear versos da música
function criarCardVersoAleatorio() {
    const main = document.querySelector("main");
    if (!main) return;

    const secaoVerso = document.createElement("section");
    secaoVerso.innerHTML = `
        <h2>Trecho em Destaque</h2>
        <div style="
            background-color: #191820;
            border: 1px solid #2b2836;
            border-left: 4px solid #c89fa3;
            border-radius: 12px;
            padding: 28px;
        ">
            <p id="verso-sorteado" style="
                font-family: 'Cormorant Garamond', serif;
                font-style: italic;
                font-size: 1.4rem;
                color: #f2eff7;
                margin-bottom: 10px;
            ">"${trechosDeixeMeIr[0].verso}"</p>
            <span id="autor-sorteado" style="
                display: block;
                color: #c89fa3;
                font-size: 0.9rem;
                font-weight: 600;
                margin-bottom: 18px;
            ">— ${trechosDeixeMeIr[0].autor}</span>
            <button id="btn-sortear-verso" style="
                background-color: #c89fa3;
                color: #111015;
                border: none;
                padding: 10px 22px;
                border-radius: 25px;
                font-weight: 600;
                cursor: pointer;
            ">Sortear outro trecho</button>
        </div>
    `;

    main.appendChild(secaoVerso);

    document.getElementById("btn-sortear-verso").addEventListener("click", () => {
        const indice = Math.floor(Math.random() * trechosDeixeMeIr.length);
        const item = trechosDeixeMeIr[indice];
        document.getElementById("verso-sorteado").textContent = `"${item.verso}"`;
        document.getElementById("autor-sorteado").textContent = `— ${item.autor}`;
    });
}

// Adiciona um mural de reflexões interativo
function criarMuralReflexoes() {
    const main = document.querySelector("main");
    if (!main) return;

    const secaoMural = document.createElement("section");
    secaoMural.innerHTML = `
        <h2>Mural de Sentimentos</h2>
        <form id="form-reflexao" style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 24px;">
            <input type="text" id="nome-ouvinte" placeholder="Seu nome" required style="
                padding: 11px 14px;
                border-radius: 8px;
                border: 1px solid #2b2836;
                background-color: #191820;
                color: #e8e6ed;
            ">
            <textarea id="texto-reflexao" rows="3" placeholder="O que essa música faz você sentir?" required style="
                padding: 11px 14px;
                border-radius: 8px;
                border: 1px solid #2b2836;
                background-color: #191820;
                color: #e8e6ed;
                resize: vertical;
            "></textarea>
            <button type="submit" style="
                align-self: flex-start;
                background-color: #c89fa3;
                color: #111015;
                border: none;
                padding: 10px 24px;
                border-radius: 25px;
                font-weight: 600;
                cursor: pointer;
            ">Enviar reflexão</button>
        </form>
        <div id="lista-reflexoes"></div>
    `;

    main.appendChild(secaoMural);
    renderizarReflexoes();

    document.getElementById("form-reflexao").addEventListener("submit", (e) => {
        e.preventDefault();
        const nome = document.getElementById("nome-ouvinte").value.trim();
        const texto = document.getElementById("texto-reflexao").value.trim();

        if (nome && texto) {
            reflexoes.unshift({ nome, texto, momento: "Agora mesmo" });
            e.target.reset();
            renderizarReflexoes();
        }
    });
}

function renderizarReflexoes() {
    const container = document.getElementById("lista-reflexoes");
    if (!container) return;

    container.innerHTML = reflexoes.map(item => `
        <div style="
            background-color: #191820;
            border: 1px solid #2b2836;
            border-radius: 10px;
            padding: 16px;
            margin-bottom: 12px;
        ">
            <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                <strong style="color: #ffffff;">${item.nome}</strong>
                <span style="font-size: 0.8rem; color: #b8b3c4;">${item.momento}</span>
            </div>
            <p style="color: #ccc8d4; font-size: 0.95rem;">${item.texto}</p>
        </div>
    `).join("");
}
