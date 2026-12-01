const listaArtigosEl = document.getElementById('lista-artigos');
const botoesCategoria = document.querySelectorAll('.chip');
const campoBusca = document.getElementById('busca');

const painelEditor = document.getElementById('painel-editor');
const btnNovoArtigo = document.getElementById('btn-novo-artigo');
const btnCancelarArtigo = document.getElementById('btn-cancelar-artigo');
const btnPublicarArtigo = document.getElementById('btn-publicar-artigo');

const modalLeitura = document.getElementById('modal-leitura');
const btnFecharModal = document.getElementById('btn-fechar-modal');

let artigos = [
  {
    id: 1,
    titulo: 'Como organizar projetos front-end simples',
    categoria: 'Tecnologia',
    data: '01/12/2026',
    resumo: 'Separar estrutura, estilo e comportamento facilita manter o código limpo desde o início.',
    conteudo: 'Mesmo em projetos pequenos, separar HTML, CSS e JavaScript em arquivos próprios deixa tudo mais fácil de ler e testar.\n\nComece com uma estrutura semântica, aplique estilos reutilizáveis e adicione interações apenas onde fazem sentido para o usuário.'
  },
  {
    id: 2,
    titulo: 'Menos ruído visual na leitura de textos longos',
    categoria: 'Design',
    data: '28/11/2026',
    resumo: 'Espaçamento entre linhas, largura de coluna e contraste definem o conforto da leitura.',
    conteudo: 'Textos muito largos cansam os olhos. Manter a coluna entre 650px e 780px e usar entrelinhamento confortável ajuda quem lê a acompanhar cada parágrafo sem se perder.'
  },
  {
    id: 3,
    titulo: 'Rotina leve para estudar todos os dias',
    categoria: 'Vida',
    data: '22/11/2026',
    resumo: 'Constância curta vence maratonas esporádicas quando o objetivo é construir repertório.',
    conteudo: 'Separar 30 a 45 minutos por dia sem distrações costuma gerar mais progresso do que tentar compensar tudo no fim de semana.'
  }
];

let categoriaAtiva = 'Todos';

function renderizarArtigos() {
  const termo = campoBusca.value.trim().toLowerCase();

  const filtrados = artigos.filter((artigo) => {
    const bateCategoria = categoriaAtiva === 'Todos' || artigo.categoria === categoriaAtiva;
    const bateBusca =
      artigo.titulo.toLowerCase().includes(termo) ||
      artigo.resumo.toLowerCase().includes(termo) ||
      artigo.conteudo.toLowerCase().includes(termo);
    return bateCategoria && bateBusca;
  });

  listaArtigosEl.innerHTML = '';

  if (filtrados.length === 0) {
    listaArtigosEl.innerHTML = '<p class="vazio">Nenhum artigo encontrado.</p>';
    return;
  }

  filtrados.forEach((artigo) => {
    const card = document.createElement('article');
    card.classList.add('card-artigo');
    card.innerHTML = `
      <div class="meta-artigo">
        <span class="tag-categoria">${artigo.categoria}</span>
        <span class="data-artigo">${artigo.data}</span>
      </div>
      <h2></h2>
      <p class="resumo-artigo"></p>
      <button class="btn-ler">Ler artigo →</button>
    `;

    card.querySelector('h2').textContent = artigo.titulo;
    card.querySelector('.resumo-artigo').textContent = artigo.resumo;
    card.querySelector('.btn-ler').addEventListener('click', () => abrirModal(artigo));

    listaArtigosEl.appendChild(card);
  });
}

function abrirModal(artigo) {
  document.getElementById('modal-categoria').textContent = artigo.categoria;
  document.getElementById('modal-titulo').textContent = artigo.titulo;
  document.getElementById('modal-data').textContent = `Publicado em ${artigo.data}`;
  document.getElementById('modal-corpo').textContent = artigo.conteudo;
  modalLeitura.classList.remove('oculto');
}

btnFecharModal.addEventListener('click', () => {
  modalLeitura.classList.add('oculto');
});

modalLeitura.addEventListener('click', (e) => {
  if (e.target === modalLeitura) {
    modalLeitura.classList.add('oculto');
  }
});

botoesCategoria.forEach((botao) => {
  botao.addEventListener('click', () => {
    botoesCategoria.forEach((b) => b.classList.remove('ativo'));
    botao.classList.add('ativo');
    categoriaAtiva = botao.dataset.categoria;
    renderizarArtigos();
  });
});

campoBusca.addEventListener('input', renderizarArtigos);

btnNovoArtigo.addEventListener('click', () => {
  painelEditor.classList.toggle('oculto');
});

btnCancelarArtigo.addEventListener('click', () => {
  painelEditor.classList.add('oculto');
});

btnPublicarArtigo.addEventListener('click', () => {
  const titulo = document.getElementById('input-titulo').value.trim();
  const categoria = document.getElementById('input-categoria').value;
  const resumo = document.getElementById('input-resumo').value.trim();
  const conteudo = document.getElementById('input-conteudo').value.trim();

  if (!titulo || !conteudo) {
    alert('Preencha pelo menos o título e o conteúdo do artigo.');
    return;
  }

  const hoje = new Date().toLocaleDateString('pt-BR');

  artigos.unshift({
    id: Date.now(),
    titulo,
    categoria,
    data: hoje,
    resumo: resumo || `${conteudo.slice(0, 110)}...`,
    conteudo
  });

  document.getElementById('input-titulo').value = '';
  document.getElementById('input-resumo').value = '';
  document.getElementById('input-conteudo').value = '';
  painelEditor.classList.add('oculto');

  categoriaAtiva = 'Todos';
  botoesCategoria.forEach((b) => b.classList.toggle('ativo', b.dataset.categoria === 'Todos'));
  renderizarArtigos();
});

renderizarArtigos();
