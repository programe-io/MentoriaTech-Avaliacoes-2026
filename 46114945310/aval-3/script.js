
const postText = document.getElementById('postText');
const imageInput = document.getElementById('imageInput');
const imagePreview = document.getElementById('imagePreview');

let selectedImage = '';

imageInput.addEventListener('change', () => {
  const file = imageInput.files[0];

  if (!file) return;

  if (!file.type.startsWith('image/')) {
    return alert('Escolha uma imagem.');
  }

  if (file.size > 3 * 1024 * 1024) {
    return alert('A imagem deve ter até 3 MB.');
  }

  const reader = new FileReader();

  reader.onload = event => {
    selectedImage = event.target.result;
    imagePreview.innerHTML = '';

    const img = document.createElement('img');
    img.src = selectedImage;
    img.alt = 'Prévia da publicação';

    imagePreview.appendChild(img);
  };

  reader.readAsDataURL(file);
});

document.getElementById('publishBtn')
.addEventListener('click', () => {

  const text = postText.value.trim();

  if (!text && !selectedImage) {
    return alert('Escreva algo ou escolha uma foto.');
  }

  const article = document.createElement('article');
  article.className = 'post panel';
  article.dataset.search = text.toLowerCase();

  const head = document.createElement('div');
  head.className = 'post-head';

  head.innerHTML = `
    <span class="avatar">V</span>
    <div>
      <strong>vitoria.gomes</strong>
      <small>Agora</small>
    </div>
    <button class="more">•••</button>
  `;

  article.appendChild(head);

  if (selectedImage) {
    const img = document.createElement('img');
    img.src = selectedImage;
    img.alt = 'Publicação';

    img.style.cssText =
      'width:100%;display:block;max-height:520px;object-fit:cover';

    article.appendChild(img);
  }

  const tools = document.createElement('div');
  tools.className = 'post-tools';

  tools.innerHTML = `
    <button class="like-btn">♡</button>
    <button class="comment-focus">○</button>
    <button class="share-btn">↗</button>
  `;

  article.appendChild(tools);

  const likes = document.createElement('p');
  likes.className = 'likes';
  likes.innerHTML = '<b class="like-count">0</b> curtidas';

  article.appendChild(likes);

  const caption = document.createElement('p');
  caption.className = 'caption';

  const name = document.createElement('b');
  name.textContent = 'vitoria.gomes ';

  caption.append(name, document.createTextNode(text));
  article.appendChild(caption);

  const comments = document.createElement('div');
  comments.className = 'comments';
  article.appendChild(comments);

  const form = document.createElement('form');
  form.className = 'comment-form';

  form.innerHTML = `
    <input placeholder="Adicione um comentário...">
    <button>Publicar</button>
  `;

  article.appendChild(form);

  document.getElementById('feed').prepend(article);

  postText.value = '';
  imageInput.value = '';
  imagePreview.innerHTML = '';
  selectedImage = '';

  document.getElementById('postCount').textContent =
    document.querySelectorAll('#feed .post').length;
});

document.addEventListener('click', async event => {

  if (event.target.classList.contains('like-btn')) {

    const button = event.target;
    button.classList.toggle('liked');

    const count = button.closest('.post')
      .querySelector('.like-count');

    const value = Number(count.textContent) || 0;

    if (button.classList.contains('liked')) {
      count.textContent = value + 1;
      button.textContent = '♥';
    } else {
      count.textContent = Math.max(0, value - 1);
      button.textContent = '♡';
    }
  }

  if (event.target.classList.contains('comment-focus')) {
    event.target.closest('.post')
      .querySelector('.comment-form input').focus();
  }

  if (event.target.classList.contains('share-btn')) {

    const url = location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: 'InstaBlogger',
          url: url
        });
      } else {
        await navigator.clipboard.writeText(url);
        alert('Link copiado!');
      }
    } catch (error) {
      // Compartilhamento cancelado.
    }
  }

  if (event.target.classList.contains('follow-btn')) {
    event.target.textContent =
      event.target.textContent === 'Seguir'
        ? 'Seguindo'
        : 'Seguir';
  }
});

document.addEventListener('submit', event => {

  if (!event.target.classList.contains('comment-form')) {
    return;
  }

  event.preventDefault();

  const input = event.target.querySelector('input');
  const value = input.value.trim();

  if (!value) return;

  const comment = document.createElement('p');
  comment.className = 'comment';

  const name = document.createElement('b');
  name.textContent = 'vitoria.gomes ';

  comment.append(name, document.createTextNode(value));

  event.target.previousElementSibling.appendChild(comment);

  input.value = '';
});

document.getElementById('searchInput')
.addEventListener('input', event => {

  const term = event.target.value.toLowerCase();

  document.querySelectorAll('#feed .post')
  .forEach(post => {

    const content =
      post.dataset.search || post.textContent.toLowerCase();

    post.style.display =
      content.includes(term) ? '' : 'none';
  });
});
