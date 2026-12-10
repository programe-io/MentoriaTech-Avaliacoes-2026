
// ==========================================
// LIVRO DE RECEITAS SALGADAS
// JAVASCRIPT
// ==========================================

// PESQUISAR RECEITAS
function pesquisarReceita() {
    const campo = document.querySelector('.search-box input');
    const pesquisa = campo.value.toLowerCase().trim();

    const receitas = document.querySelectorAll('.recipe-card');

    receitas.forEach(receita => {
        const nome = receita.querySelector('h3').textContent.toLowerCase();
        const descricao = receita.querySelector('p').textContent.toLowerCase();

        if (nome.includes(pesquisa) || descricao.includes(pesquisa)) {
            receita.style.display = 'block';
        } else {
            receita.style.display = 'none';
        }
    });
}

// PESQUISA AO DIGITAR
const campoPesquisa = document.querySelector('.search-box input');

if (campoPesquisa) {
    campoPesquisa.addEventListener('input', pesquisarReceita);
}

// FILTRAR POR CATEGORIA
function filtrarCategoria(categoria) {
    const receitas = document.querySelectorAll('.recipe-card');

    receitas.forEach(receita => {
        const tipo = receita.dataset.categoria;

        if (categoria === 'todas' || tipo === categoria) {
            receita.style.display = 'block';
        } else {
            receita.style.display = 'none';
        }
    });
}

// ABRIR RECEITA
function abrirReceita(botao) {
    const card = botao.closest('.recipe-card');
    const nome = card.querySelector('h3').textContent;
    const descricao = card.querySelector('p').textContent;

    alert(
        '🍽️ ' + nome + '\n\n' +
        descricao + '\n\n' +
        'Confira os ingredientes e o modo de preparo desta receita!'
    );
}

// BOTÃO VOLTAR AO TOPO
const voltarTopo = document.createElement('button');

voltarTopo.textContent = '↑';
voltarTopo.id = 'voltarTopo';

voltarTopo.style.cssText = `
    position: fixed;
    bottom: 25px;
    right: 25px;
    width: 45px;
    height: 45px;
    border: none;
    border-radius: 50%;
    background: #a83220;
    color: white;
    font-size: 25px;
    cursor: pointer;
    display: none;
    z-index: 999;
`;

document.body.appendChild(voltarTopo);

window.addEventListener('scroll', () => {
    voltarTopo.style.display =
        window.scrollY > 300 ? 'block' : 'none';
});

voltarTopo.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// MENSAGEM DE BOAS-VINDAS
console.log('🍴 Livro de Receitas Salgadas carregado com sucesso!');
