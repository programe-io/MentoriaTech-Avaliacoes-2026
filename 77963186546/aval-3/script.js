// Usa delegação de eventos no document: funciona mesmo que o script
// seja carregado antes ou depois do HTML.

const USUARIO = 'frojo_dev';
const formatar = (n) => n.toLocaleString('pt-BR');

// ---------- Curtir ----------
function curtir(post, curtido) {
  if ((post.dataset.liked === 'true') === curtido) return;

  const total = Number(post.dataset.likes) + (curtido ? 1 : -1);
  post.dataset.likes = total;
  post.dataset.liked = curtido;

  const icone = post.querySelector('[data-like] i');
  icone.classList.toggle('bx-heart', !curtido);
  icone.classList.toggle('bxs-heart', curtido);
  icone.classList.toggle('is-liked', curtido);

  post.querySelector('[data-likes-text]').textContent =
    formatar(total) + (total === 1 ? ' curtida' : ' curtidas');
}

function mostrarCoracao(foto) {
  const coracao = document.createElement('i');
  coracao.className = 'bx bxs-heart heart-burst';
  coracao.addEventListener('animationend', () => coracao.remove());
  foto.appendChild(coracao);
}

// ---------- Comentários ----------
function publicarComentario(post) {
  const campo = post.querySelector('[data-comment-input]');
  const texto = campo.value.trim();
  if (!texto) return;

  const nome = document.createElement('span');
  nome.className = 'font-semibold';
  nome.textContent = USUARIO;

  const linha = document.createElement('p');
  linha.className = 'text-sm';
  linha.append(nome, ' ', texto); // texto entra como texto puro (seguro)

  const lista = post.querySelector('[data-comments]');
  lista.appendChild(linha);
  lista.classList.remove('hidden');
  post.querySelector('[data-toggle-comments]').textContent = 'Ocultar comentários';

  campo.value = '';
  atualizarBotaoPublicar(campo);
}

function atualizarBotaoPublicar(campo) {
  const botao = campo.closest('[data-comment-box]').querySelector('[data-comment-send]');
  const temTexto = campo.value.trim() !== '';
  botao.disabled = !temTexto;
  botao.classList.toggle('opacity-50', !temTexto);
}

// ---------- Eventos ----------
document.addEventListener('click', (e) => {
  const alvo = e.target;

  const btnCurtir = alvo.closest('[data-like]');
  if (btnCurtir) {
    const post = btnCurtir.closest('article');
    curtir(post, post.dataset.liked !== 'true');
    return;
  }

  const btnSalvar = alvo.closest('[data-save]');
  if (btnSalvar) {
    const icone = btnSalvar.querySelector('i');
    const salvo = !icone.classList.contains('bxs-bookmark');
    icone.classList.toggle('bx-bookmark', !salvo);
    icone.classList.toggle('bxs-bookmark', salvo);
    icone.classList.toggle('is-saved', salvo);
    return;
  }

  const btnSeguir = alvo.closest('[data-follow]');
  if (btnSeguir) {
    const seguindo = btnSeguir.textContent.trim() === 'seguir';
    btnSeguir.textContent = seguindo ? 'seguindo' : 'seguir';
    btnSeguir.classList.toggle('text-blue-500', !seguindo);
    btnSeguir.classList.toggle('text-gray-500', seguindo);
    return;
  }

  const btnComentarios = alvo.closest('[data-toggle-comments]');
  if (btnComentarios) {
    const lista = btnComentarios.closest('article').querySelector('[data-comments]');
    const oculta = lista.classList.toggle('hidden');
    btnComentarios.textContent = oculta ? 'Ver todos os comentários' : 'Ocultar comentários';
    return;
  }

  const btnPublicar = alvo.closest('[data-comment-send]');
  if (btnPublicar) {
    publicarComentario(btnPublicar.closest('article'));
    return;
  }

  const story = alvo.closest('[data-story]');
  if (story) {
    const anel = story.querySelector('.bg-gradient-to-br');
    if (anel) anel.classList.toggle('seen');
  }
});

// Duplo clique na foto = curtir
document.addEventListener('dblclick', (e) => {
  const foto = e.target.closest('[data-photo]');
  if (!foto) return;
  curtir(foto.closest('article'), true);
  mostrarCoracao(foto);
});

// Habilita o botão "Publicar" só quando há texto
document.addEventListener('input', (e) => {
  if (e.target.matches('[data-comment-input]')) atualizarBotaoPublicar(e.target);
});

// Enter também publica
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.matches('[data-comment-input]')) {
    publicarComentario(e.target.closest('article'));
  }
});