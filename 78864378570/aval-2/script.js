/* =========================================
   Blog Automotivo - Miqueias Marcos
   Arquivo: script.js
   ========================================= */

const AUTOR_BLOG = "Miqueias Marcos";

const materias = [
    {
        id: 1,
        titulo: "Vale a pena comprar um sedã turbo seminovo hoje?",
        categoria: "Avaliações",
        data: "02 de Dezembro de 2026",
        ficha: "Motor 1.4/1.5 Turbo • ~150 a 173 cv • Câmbio Automático",
        resumo: "Desempenho empolgante, bom consumo na estrada e conforto acima da média. Analisei os pontos positivos, custos de revisão e o que observar antes de fechar negócio.",
        conteudo: "Os sedãs médios turbinados entregam excelente torque em baixa rotação e ultrapassagens seguras na rodovia. Antes da compra, porém, vale verificar o histórico de trocas de óleo do motor e do câmbio, além do estado dos bicos de injeção direta e do sistema de arrefecimento."
    },
    {
        id: 2,
        titulo: "5 cuidados essenciais para aumentar a vida útil do motor",
        categoria: "Manutenção",
        data: "26 de Novembro de 2026",
        ficha: "Guia Preventivo • Óleo, Arrefecimento e Filtros",
        resumo: "Troca de óleo no prazo certo, atenção ao sistema de arrefecimento e combustível de qualidade fazem toda a diferença para evitar prejuízos na oficina.",
        conteudo: "Respeitar a viscosidade e a especificação do lubrificante recomendadas no manual é a regra número um. Também nunca complete o radiador apenas com água da torneira: use aditivo na proporção correta para evitar corrosão interna e superaquecimento."
    },
    {
        id: 3,
        titulo: "Esportivos clássicos dos anos 90 que marcaram geração",
        categoria: "Clássicos",
        data: "18 de Novembro de 2026",
        ficha: "Anos 1990 • Tração Traseira / Integral • Ícones de Pista",
        resumo: "Uma viagem pela era de ouro dos cupês e sedãs esportivos que conquistaram entusiastas pela mecânica pura e dirigibilidade analógica.",
        conteudo: "Nos anos 90, a conexão direta entre motorista e máquina era prioridade: direção hidráulica comunicativa, câmbio manual de engates curtos e motores aspirados ou turbo com personalidade marcante fizeram desses modelos verdadeiras lendas."
    }
];

const postsContainer = document.getElementById("posts-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");
const modal = document.getElementById("post-modal");
const modalBody = document.getElementById("modal-body");
const closeModalBtn = document.getElementById("close-modal");

let categoriaAtual = "Todos";

function renderizarMaterias() {
    if (!postsContainer) return;

    const termoBusca = searchInput ? searchInput.value.trim().toLowerCase() : "";

    const filtradas = materias.filter((item) => {
        const bateCategoria = categoriaAtual === "Todos" || item.categoria === categoriaAtual;
        const bateBusca =
            item.titulo.toLowerCase().includes(termoBusca) ||
            item.resumo.toLowerCase().includes(termoBusca) ||
            item.categoria.toLowerCase().includes(termoBusca) ||
            item.ficha.toLowerCase().includes(termoBusca);
        return bateCategoria && bateBusca;
    });

    if (filtradas.length === 0) {
        postsContainer.innerHTML = `
            <article class="post">
                <h3>Nenhuma matéria encontrada</h3>
                <p>Nenhum conteúdo encontrado na garagem de <strong>${AUTOR_BLOG}</strong> para esse filtro. Tente outra busca.</p>
            </article>
        `;
        return;
    }

    postsContainer.innerHTML = filtradas
        .map(
            (item) => `
        <article class="post">
            <span class="post-tag">${item.categoria}</span>
            <h3>${item.titulo}</h3>
            <div class="post-meta">Por <strong>${AUTOR_BLOG}</strong> • ${item.data}</div>
            <div class="ficha-resumo">⚙️ ${item.ficha}</div>
            <p>${item.resumo}</p>
            <button type="button" class="btn btn-ler" data-id="${item.id}">Ler matéria completa</button>
        </article>
    `
        )
        .join("");
}

function abrirMateria(id) {
    const item = materias.find((m) => m.id === Number(id));
    if (!item || !modal || !modalBody) return;

    modalBody.innerHTML = `
        <span class="post-tag">${item.categoria}</span>
        <h3 style="margin: 15px 0 10px; font-size: 1.7rem;">${item.titulo}</h3>
        <div class="post-meta">Por <strong>${AUTOR_BLOG}</strong> • ${item.data}</div>
        <div class="ficha-resumo">⚙️ ${item.ficha}</div>
        <p style="color: var(--text-body); margin-top: 15px;">${item.conteudo}</p>
    `;
    modal.classList.add("ativo");
}

function fecharMateria() {
    if (modal) {
        modal.classList.remove("ativo");
    }
}

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("ativo"));
        btn.classList.add("ativo");
        categoriaAtual = btn.dataset.categoria;
        renderizarMaterias();
    });
});

if (searchInput) {
    searchInput.addEventListener("input", renderizarMaterias);
}

if (postsContainer) {
    postsContainer.addEventListener("click", (event) => {
        const botao = event.target.closest(".btn-ler");
        if (botao) {
            abrirMateria(botao.dataset.id);
        }
    });
}

if (closeModalBtn) {
    closeModalBtn.addEventListener("click", fecharMateria);
}

if (modal) {
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            fecharMateria();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        fecharMateria();
    }
});

// Inicializa o blog automotivo
renderizarMaterias();
