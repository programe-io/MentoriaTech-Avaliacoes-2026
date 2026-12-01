const storiesContainer = document.getElementById('stories');
const feedContainer = document.getElementById('feed');
const painelCriar = document.getElementById('painel-criar');
const btnNovaPostagem = document.getElementById('btn-nova-postagem');
const btnCancelar = document.getElementById('btn-cancelar');
const btnSalvarPost = document.getElementById('btn-salvar-post');

const usuariosStory = [
  { nome: 'ana.silva', avatar: 'https://pravatar.cc' },
  { nome: 'carlos.dev', avatar: 'https://pravatar.cc' },
  { nome: 'marina.arq', avatar: 'https://pravatar.cc' },
  { nome: 'lucas.fot', avatar: 'https://pravatar.cc' },
  { nome: 'bia.design', avatar: 'https://pravatar.cc' }
];

const postsIniciais = [
  {
    usuario: 'lucas.fot',
    avatar: 'https://pravatar.cc',
    imagem: 'https://picsum.photos',
    legenda: 'Vista incrível no fim da tarde.',
    curtidas: 42
  },
  {
    usuario: 'bia.design',
    avatar: 'https://pravatar.cc',
    imagem: 'https://picsum.photos',
    legenda: 'Café pronto para começar o código.',
    curtidas: 89
  }
];

// Renderiza stories
usuariosStory.forEach((u) => {
  const story = document.createElement('div');
  story.classList.add('story');
  story.innerHTML = `
    <div class="story-anel">
      <img src="${u.avatar}" alt="${u.nome}">
    </div>
    <span>${u.nome}</span>
  `;
  story.addEventListener('click', () => {
    alert(`Vendo story de @${u.nome}`);
  });
  storiesContainer.appendChild(story);
});

// Cria card de postagem no feed
function criarPost({ usuario, avatar, imagem, legenda, curtidas = 0 }, noTopo = false) {
  const article = document.createElement('article');
  article.classList.add('post');

  article.innerHTML = `
    <div class="post-header">
      <img class="avatar" src="${avatar}" alt="${usuario}">
      <span class="post-usuario">${usuario}</span>
    </div>
    <img class="post-imagem" src="${imagem}" alt="Foto de ${usuario}">
    <div class="post-corpo">
      <div class="post-acoes">
        <div class="acoes-esquerda">
          <button class="btn-icone btn-curtir" title="Curtir">🤍</button>
          <button class="btn-icone btn-focar-comentario" title="Comentar">💬</button>
        </div>
        <button class="btn-icone btn-salvar" title="Salvar">🔖</button>
      </div>
      <div class="post-curtidas"><span class="qtd-curtidas">${curtidas}</span> curtidas</div>
      <p class="post-legenda"><strong>${usuario}</strong> <span class="texto-legenda"></span></p>
      <div class="post-comentarios"></div>
      <form class="form-comentario">
        <input type="text" placeholder="Adicione um comentário...">
        <button type="submit">Publicar</button>
      </form>
    </div>
  `;

  article.querySelector('.texto-legenda').textContent = legenda;

  const imgPost = article.querySelector('.post-imagem');
  const btnCurtir = article.querySelector('.btn-curtir');
  const qtdCurtidas = article.querySelector('.qtd-curtidas');
  const btnSalvar = article.querySelector('.btn-salvar');
  const btnFocarComentario = article.querySelector('.btn-focar-comentario');
  const formComentario = article.querySelector('.form-comentario');
  const inputComentario = formComentario.querySelector('input');
  const listaComentarios = article.querySelector('.post-comentarios');

  let curtiu = false;
  let salvou = false;

  function alternarCurtida(forcarCurtir = false) {
    let total = Number(qtdCurtidas.textContent);
    if (forcarCurtir && curtiu) return;

    if (!curtiu) {
      total++;
      curtiu = true;
      btnCurtir.textContent = '❤️';
      btnCurtir.classList.add('ativo');
    } else if (!forcarCurtir) {
      total--;
      curtiu = false;
      btnCurtir.textContent = '🤍';
      btnCurtir.classList.remove('ativo');
    }
    qtdCurtidas.textContent = total;
  }

  btnCurtir.addEventListener('click', () => alternarCurtida(false));
  imgPost.addEventListener('dblclick', () => alternarCurtida(true));

  btnSalvar.addEventListener('click', () => {
    salvou = !salvou;
    btnSalvar.textContent = salvou ? '📌' : '🔖';
  });

  btnFocarComentario.addEventListener('click', () => {
    inputComentario.focus();
  });

  formComentario.addEventListener('submit', (e) => {
    e.preventDefault();
    const texto = inputComentario.value.trim();
    if (!texto) return;

    const item = document.createElement('p');
    item.innerHTML = `<strong>voce</strong> <span class="comentario-texto"></span>`;
    item.querySelector('.comentario-texto').textContent = texto;
    listaComentarios.appendChild(item);
    inputComentario.value = '';
  });

  if (noTopo) {
    feedContainer.prepend(article);
  } else {
    feedContainer.appendChild(article);
  }
}

// Alternar painel de nova postagem
btnNovaPostagem.addEventListener('click', () => {
  painelCriar.classList.toggle('oculto');
});

btnCancelar.addEventListener('click', () => {
  painelCriar.classList.add('oculto');
});

btnSalvarPost.addEventListener('click', () => {
  const usuario = document.getElementById('input-usuario').value.trim() || 'voce';
  const imagem = document.getElementById('input-imagem').value.trim() || 'https://picsum.photos';
  const legenda = document.getElementById('input-legenda').value.trim();

  if (!legenda) {
    alert('Digite uma legenda para o post.');
    return;
  }

  criarPost({
    usuario,
    avatar: 'https://pravatar.cc2',
    imagem,
    legenda,
    curtidas: 0
  }, true);

  document.getElementById('input-imagem').value = '';
  document.getElementById('input-legenda').value = '';
  painelCriar.classList.add('oculto');
});

// Carrega posts iniciais
postsIniciais.forEach((post) => criarPost(post, false));
