/* ==========================================================================
   Script Principal (index.js) - Tema: "Te Esperando" (Luan Santana)
   Criado e assinado por: Larissa Nunes
   ========================================================================== */

const musicaConfig = {
    titulo: "Te Esperando",
    artista: "Luan Santana",
    compositor: "Bruno Caliman",
    anoLancamento: 2013,
    assinatura: "Larissa Nunes",
    anoAtual: new Date().getFullYear()
};

const trechosTeEsperando = [
    {
        verso: "Mesmo que você não caia na minha cantada, mesmo que você conheça outro cara na fila de um banco...",
        contexto: "Início da canção"
    },
    {
        verso: "Dez, vinte, trinta anos, até se assustar com os seus cabelos brancos...",
        contexto: "A passagem do tempo"
    },
    {
        verso: "Um dia vai sentar numa cadeira de balanço, vai lembrar do tempo que tinha vinte anos...",
        contexto: "Memórias e reencontro"
    },
    {
        verso: "E eu vou estar te esperando, nem que já esteja velhinha gagá, com noventa, viúva, sozinha, não vou me importar...",
        contexto: "Refrão emblemático"
    }
];

let mensagensFãs = [
    {
        nome: "Rafael Alves",
        comentario: "Clássico inesquecível do Luan Santana! Ficou lindo o projeto, Larissa.",
        horario: "Hoje"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    montarEstruturaBasicaSeNecessario();
    renderizarAssinatura();
    ativarRolagemSuave();
    iniciarSorteadorVersos();
    iniciarMuralMensagens();
});

// Garante que existam contêineres caso o JS seja testado em um HTML minimalista
function montarEstruturaBasicaSeNecessario() {
    if (!document.querySelector("main")) {
        const main = document.createElement("main");
        main.style.maxWidth = "900px";
        main.style.margin = "40px auto";
        main.style.padding = "0 20px";
        document.body.prepend(main);
    }

    if (!document.querySelector("footer")) {
        const footer = document.createElement("footer");
        footer.style.textAlign = "center";
        footer.style.padding = "30px 20px";
        document.body.append(footer);
    }
}

// Insere a assinatura oficial de Larissa Nunes no rodapé
function renderizarAssinatura() {
    const footer = document.querySelector("footer");
    if (!footer) return;

    footer.innerHTML = `
        <p>© ${musicaConfig.anoAtual} • Especial "${musicaConfig.titulo}" — ${musicaConfig.artista} (${musicaConfig.anoLancamento})</p>
        <p class="assinatura">Desenvolvido e assinado por: <strong>${musicaConfig.assinatura}</strong></p>
    `;
}

// Rolagem suave para links internos
function ativarRolagemSuave() {
    const links = document.querySelectorAll("a[href^='#']");
    links.forEach(link => {
        link.addEventListener("click", (e) => {
            const seletor = link.getAttribute("href");
            const alvo = document.querySelector(seletor);
            if (alvo) {
                e.preventDefault();
                alvo.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
}

// Seção interativa para sortear trechos de "Te Esperando"
function iniciarSorteadorVersos() {
    const main = document.querySelector("main");
    if (!main) return;

    const secao = document.createElement("section");
    secao.style.marginBottom = "40px";
    secao.innerHTML = `
        <h2 style="margin-bottom: 16px;">Versos de "Te Esperando"</h2>
        <div style="
            background-color: #1a1824;
            border: 1px solid #2e2a3d;
            border-left: 4px solid #8faadc;
            border-radius: 12px;
            padding: 25px;
        ">
            <p id="verso-luan" style="
                font-style: italic;
                font-size: 1.2rem;
                color: #f3f1f8;
                margin-bottom: 8px;
            ">"${trechosTeEsperando[0].verso}"</p>
            <span id="contexto-luan" style="
                display: block;
                color: #8faadc;
                font-size: 0.85rem;
                font-weight: 600;
                margin-bottom: 18px;
            ">${trechosTeEsperando[0].contexto} • ${musicaConfig.artista}</span>
            <button id="btn-sortear-luan" style="
                background-color: #8faadc;
                color: #111018;
                border: none;
                padding: 10px 22px;
                border-radius: 25px;
                font-weight: 600;
                cursor: pointer;
            ">Sortear outro trecho</button>
        </div>
    `;

    main.appendChild(secao);

    document.getElementById("btn-sortear-luan").addEventListener("click", () => {
        const indice = Math.floor(Math.random() * trechosTeEsperando.length);
        const escolhido = trechosTeEsperando[indice];
        document.getElementById("verso-luan").textContent = `"${escolhido.verso}"`;
        document.getElementById("contexto-luan").textContent = `${escolhido.contexto} • ${musicaConfig.artista}`;
    });
}

// Mural interativo para mensagens sobre a música
function iniciarMuralMensagens() {
    const main = document.querySelector("main");
    if (!main) return;

    const secao = document.createElement("section");
    secao.style.marginBottom = "40px";
    secao.innerHTML = `
        <h2 style="margin-bottom: 16px;">Mural de Memórias</h2>
        <form id="form-luan" style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 22px;">
            <input type="text" id="nome-fa" placeholder="Seu nome" required style="
                padding: 10px 14px;
                border-radius: 8px;
                border: 1px solid #2e2a3d;
                background-color: #1a1824;
                color: #f3f1f8;
            ">
            <textarea id="msg-fa" rows="3" placeholder="Qual memória essa música traz para você?" required style="
                padding: 10px 14px;
                border-radius: 8px;
                border: 1px solid #2e2a3d;
                background-color: #1a1824;
                color: #f3f1f8;
                resize: vertical;
            "></textarea>
            <button type="submit" style="
                align-self: flex-start;
                background-color: #8faadc;
                color: #111018;
                border: none;
                padding: 10px 24px;
                border-radius: 25px;
                font-weight: 600;
                cursor: pointer;
            ">Enviar mensagem</button>
        </form>
        <div id="lista-mensagens-luan"></div>
    `;

    main.appendChild(secao);
    renderizarMensagens();

    document.getElementById("form-luan").addEventListener("submit", (e) => {
        e.preventDefault();
        const nome = document.getElementById("nome-fa").value.trim();
        const comentario = document.getElementById("msg-fa").value.trim();

        if (nome && comentario) {
            mensagensFãs.unshift({ nome, comentario, horario: "Agora mesmo" });
            e.target.reset();
            renderizarMensagens();
        }
    });
}

function renderizarMensagens() {
    const container = document.getElementById("lista-mensagens-luan");
    if (!container) return;

    container.innerHTML = mensagensFãs.map(item => `
        <div style="
            background-color: #1a1824;
            border: 1px solid #2e2a3d;
            border-radius: 10px;
            padding: 15px;
            margin-bottom: 12px;
        ">
            <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                <strong style="color: #ffffff;">${item.nome}</strong>
                <span style="font-size: 0.8rem; color: #a7a2ba;">${item.horario}</span>
            </div>
            <p style="color: #d6d2e3; font-size: 0.95rem;">${item.comentario}</p>
        </div>
    `).join("");
}
