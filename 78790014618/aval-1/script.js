/* ==========================================================================
   Script Principal (index.js) - Blog Pessoal: Poesia Acústica #2 - Sobre Nós
   Desenvolvido e assinado por: Larissa Nunes
   ========================================================================== */

// Dados da autora e assinatura oficial
const blogConfig = {
    titulo: "Notas & Violão",
    autora: "Larissa Nunes",
    tema: "Poesia Acústica #2 - Sobre Nós",
    ano: new Date().getFullYear()
};

// Banco de versos marcantes da música para o gerador aleatório
const versosPoesia = [
    {
        verso: "E se o mundo acabar hoje, eu não me importo, desde que eu esteja com você...",
        artista: "Delacruz"
    },
    {
        verso: "A gente briga, a gente se ama, a gente se perde, mas sempre se encontra na mesma cama...",
        artista: "Maria"
    },
    {
        verso: "Eu só queria te dizer que o tempo passa, mas o que eu sinto por você nunca muda...",
        artista: "Luiz Lins"
    },
    {
        verso: "Entre idas e vindas, cada verso desse violão lembra o nosso abraço...",
        artista: "Ducon"
    },
    {
        verso: "Mesmo no caos da cidade, sua voz continua sendo a minha paz...",
        artista: "BK'"
    }
];

// Lista de comentários iniciais do blog
let comentarios = [
    {
        nome: "Lucas Mendes",
        mensagem: "Essa música marcou demais a minha vida! Ótima resenha, Larissa.",
        data: "Hoje"
    }
];

// Executa quando a página terminar de carregar
document.addEventListener("DOMContentLoaded", () => {
    inserirAssinaturaRodape();
    configurarRolagemSuave();
    iniciarGeradorDeVersos();
    iniciarSistemaComentarios();
});

// 1. Garante a assinatura de Larissa Nunes no rodapé
function inserirAssinaturaRodape() {
    const footer = document.querySelector("footer");
    if (footer) {
        footer.innerHTML = `
            <p>© ${blogConfig.ano} ${blogConfig.titulo} — Especial ${blogConfig.tema}</p>
            <p class="assinatura">Escrito, desenvolvido e assinado por: <strong>${blogConfig.autora}</strong></p>
        `;
    }
}

// 2. Rolagem suave ao clicar nos links do menu
function configurarRolagemSuave() {
    const linksMenu = document.querySelectorAll("nav a[href^='#']");
    
    linksMenu.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const destinoId = link.getAttribute("href");
            const secaoDestino = document.querySelector(destinoId);
            
            if (secaoDestino) {
                secaoDestino.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
}

// 3. Cria um widget interativo de "Verso do Momento" na barra lateral
function iniciarGeradorDeVersos() {
    const aside = document.querySelector("aside");
    if (!aside) return;

    const widgetVerso = document.createElement("div");
    widgetVerso.className = "widget";
    widgetVerso.innerHTML = `
        <h3>Trecho Aleatório</h3>
        <p id="texto-verso" style="font-style: italic; color: #f0e8df; margin-bottom: 8px;">
            "${versosPoesia[0].verso}"
        </p>
        <span id="artista-verso" style="display: block; color: #d99b52; font-size: 0.85rem; font-weight: 600; margin-bottom: 15px;">
            — ${versosPoesia[0].artista}
        </span>
        <button id="btn-novo-verso" style="
            background-color: #d99b52;
            color: #141210;
            border: none;
            padding: 8px 16px;
            border-radius: 6px;
            font-weight: 600;
            cursor: pointer;
            width: 100%;
        ">Sortear outro verso</button>
    `;

    aside.appendChild(widgetVerso);

    const btnVerso = document.getElementById("btn-novo-verso");
    btnVerso.addEventListener("click", () => {
        const indiceAleatorio = Math.floor(Math.random() * versosPoesia.length);
        const escolhido = versosPoesia[indiceAleatorio];

        document.getElementById("texto-verso").textContent = `"${escolhido.verso}"`;
        document.getElementById("artista-verso").textContent = `— ${escolhido.artista}`;
    });
}

// 4. Cria uma seção interativa de comentários e curtidas nos posts
function iniciarSistemaComentarios() {
    const main = document.querySelector("main");
    if (!main) return;

    const secaoComentarios = document.createElement("section");
    secaoComentarios.className = "post";
    secaoComentarios.style.padding = "30px";
    secaoComentarios.innerHTML = `
        <h3 style="font-family: 'Lora', serif; color: #d99b52; margin-bottom: 15px;">
            Deixe sua opinião sobre "Sobre Nós"
        </h3>
        <form id="form-comentario" style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 25px;">
            <input type="text" id="input-nome" placeholder="Seu nome" required style="
                padding: 10px; border-radius: 6px; border: 1px solid #2e2822;
                background-color: #141210; color: #e6e1dc;
            ">
            <textarea id="input-mensagem" rows="3" placeholder="Qual é o seu verso favorito dessa música?" required style="
                padding: 10px; border-radius: 6px; border: 1px solid #2e2822;
                background-color: #141210; color: #e6e1dc; resize: vertical;
            "></textarea>
            <button type="submit" style="
                background-color: #d99b52; color: #141210; border: none;
                padding: 10px 20px; border-radius: 6px; font-weight: 600; cursor: pointer; align-self: flex-start;
            ">Publicar Comentário</button>
        </form>
        <div id="lista-comentarios"></div>
    `;

    main.appendChild(secaoComentarios);
    renderizarComentarios();

    const form = document.getElementById("form-comentario");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const nome = document.getElementById("input-nome").value.trim();
        const mensagem = document.getElementById("input-mensagem").value.trim();

        if (nome && mensagem) {
            comentarios.unshift({
                nome: nome,
                mensagem: mensagem,
                data: "Agora mesmo"
            });
            form.reset();
            renderizarComentarios();
        }
    });
}

function renderizarComentarios() {
    const lista = document.getElementById("lista-comentarios");
    if (!lista) return;

    lista.innerHTML = comentarios.map(item => `
        <div style="
            background-color: #24201c;
            padding: 15px;
            border-radius: 8px;
            border-left: 3px solid #d99b52;
            margin-bottom: 12px;
        ">
            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                <strong style="color: #ffffff;">${item.nome}</strong>
                <span style="font-size: 0.8rem; color: #9e9389;">${item.data}</span>
            </div>
            <p style="margin: 0; font-size: 0.95rem; color: #ccc4bc;">${item.mensagem}</p>
        </div>
    `).join("");
}
