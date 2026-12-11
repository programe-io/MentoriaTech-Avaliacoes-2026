
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Edugram | Rede Social</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: #080D18;
    color: #F1F5F9;
    font-family: Arial, sans-serif;
}

header {
    height: 70px;
    background: #101827;
    border-bottom: 1px solid #263449;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 5%;
    position: sticky;
    top: 0;
    z-index: 10;
}

.logo {
    color: #3B82F6;
    font-size: 27px;
    font-weight: bold;
    letter-spacing: 1px;
}

.search {
    background: #1E293B;
    border: 1px solid #334155;
    border-radius: 8px;
    padding: 11px 15px;
    color: white;
    width: 250px;
}

.profile {
    background: #2563EB;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-weight: bold;
}

.layout {
    display: grid;
    grid-template-columns: 220px minmax(0, 650px) 250px;
    justify-content: center;
    gap: 25px;
    padding: 30px 15px;
}

.sidebar {
    position: sticky;
    top: 95px;
    height: fit-content;
}

.sidebar button {
    width: 100%;
    padding: 15px;
    background: transparent;
    color: #CBD5E1;
    border: none;
    text-align: left;
    font-size: 15px;
    cursor: pointer;
    border-radius: 8px;
    margin-bottom: 6px;
}

.sidebar button:hover,
.sidebar button.active {
    background: #1E293B;
    color: #60A5FA;
}

.stories {
    background: #101827;
    border: 1px solid #263449;
    border-radius: 12px;
    padding: 18px;
    display: flex;
    gap: 18px;
    overflow-x: auto;
    margin-bottom: 22px;
}

.story {
    min-width: 65px;
    text-align: center;
    cursor: pointer;
}

.story-circle {
    width: 61px;
    height: 61px;
    border-radius: 50%;
    padding: 3px;
    border: 2px solid #3B82F6;
    margin: auto auto 7px;
    background: #1E293B;
    display: grid;
    place-items: center;
    overflow: hidden;
}

.story-circle img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
}

.story small {
    color: #CBD5E1;
    font-size: 11px;
}

.composer, .post, .right-card {
    background: #101827;
    border: 1px solid #263449;
    border-radius: 12px;
    margin-bottom: 20px;
}

.composer {
    padding: 18px;
}

.composer textarea {
    width: 100%;
    background: #1E293B;
    border: 1px solid #334155;
    padding: 14px;
    border-radius: 8px;
    color: white;
    resize: vertical;
    min-height: 75px;
    outline: none;
}

.composer-actions {
    display: flex;
    gap: 10px;
    margin-top: 12px;
    flex-wrap: wrap;
}

.btn {
    border: none;
    background: #2563EB;
    color: white;
    padding: 11px 16px;
    border-radius: 7px;
    cursor: pointer;
    font-weight: bold;
}

.btn:hover {
    background: #1D4ED8;
}

.btn-secondary {
    background: #1E293B;
    color: #CBD5E1;
}

.post {
    overflow: hidden;
}

.post-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 17px;
}

.avatar {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: #2563EB;
    display: grid;
    place-items: center;
    font-weight: bold;
    overflow: hidden;
    flex-shrink: 0;
}

.avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.post-header small {
    color: #94A3B8;
}

.post-content {
    padding: 0 17px 15px;
    line-height: 1.6;
}

.post-media {
    width: 100%;
    max-height: 550px;
    object-fit: cover;
    background: #172235;
}

.post-actions {
    display: flex;
    gap: 22px;
    padding: 15px 17px;
    border-top: 1px solid #263449;
}

.action {
    background: none;
    border: none;
    color: #CBD5E1;
    font-size: 14px;
    cursor: pointer;
}

.action:hover {
    color: #60A5FA;
}

.liked {
    color: #EF4444;
}

.comment-area {
    padding: 0 17px 16px;
}

.comment-area input {
    background: #1E293B;
    border: 1px solid #334155;
    padding: 11px;
    border-radius: 7px;
    width: 78%;
    color: white;
    outline: none;
}

.comment-area button {
    background: #2563EB;
    color: white;
    border: none;
    padding: 11px;
    border-radius: 7px;
    cursor: pointer;
}

.comments {
    margin-top: 12px;
    font-size: 13px;
    color: #CBD5E1;
}

.comment {
    padding: 5px 0;
}

.right-card {
    padding: 18px;
}

.right-card h3 {
    margin-bottom: 15px;
}

.right-card p {
    color: #94A3B8;
    font-size: 13px;
    line-height: 1.7;
}

footer {
    text-align: center;
    color: #64748B;
    padding: 25px;
    font-size: 12px;
}

.hidden {
    display: none !important;
}

#feedTitle {
    font-size: 20px;
    margin-bottom: 17px;
}

@media(max-width: 950px) {
    .layout {
        grid-template-columns: 180px minmax(0, 650px);
    }
    .right-column {
        display: none;
    }
}

@media(max-width: 650px) {
    header {
        padding: 0 15px;
    }
    .search {
        width: 125px;
    }
    .layout {
        display: block;
        padding: 15px 10px;
    }
    .sidebar {
        position: static;
        display: flex;
        overflow-x: auto;
        margin-bottom: 15px;
    }
    .sidebar button {
        min-width: max-content;
        width: auto;
        padding: 12px;
    }
}
</style>
</head>

<body>

<header>
    <div class="logo">EDUGRAM.</div>
    <input class="search" placeholder="Pesquisar...">
    <div class="profile">E</div>
</header>

<div class="layout">

    <aside class="sidebar">
        <button class="active" onclick="showSection('feed')">⌂ Início</button>
        <button onclick="showSection('reels')">▶ Reels</button>
        <button onclick="showSection('explorar')">⌕ Explorar</button>
        <button onclick="document.getElementById('postText').focus()">＋ Criar publicação</button>
        <button onclick="showSection('stories')">◉ Stories</button>
        <button onclick="showSection('perfil')">♙ Meu perfil</button>
        <button onclick="alert('Área de mensagens em desenvolvimento!')">✉ Mensagens</button>
        <button onclick="alert('Você não tem novas notificações.')">♧ Notificações</button>
    </aside>

    <main>

        <h2 id="feedTitle">Seu feed</h2>

        <section class="stories" id="storiesList">
            <div class="story" onclick="document.getElementById('storyInput').click()">
                <div class="story-circle">＋</div>
                <small>Seu story</small>
            </div>
        </section>

        <input type="file" id="storyInput" accept="image/*,video/*"
        hidden onchange="addStory(this)">

        <section class="composer" id="composer">
            <textarea id="postText"
            placeholder="O que você está pensando?"></textarea>

            <div class="composer-actions">
                <label class="btn btn-secondary">
                    📷 Foto/vídeo
                    <input type="file" id="postFile"
                    accept="image/*,video/*" hidden>
                </label>

                <button class="btn" onclick="publishPost()">
                    Publicar
                </button>
            </div>
        </section>

        <section id="feed">

            <article class="post">
                <div class="post-header">
                    <div class="avatar">E</div>
                    <div>
                        <strong>Edugram Oficial</strong><br>
                        <small>@edugram · Agora</small>
                    </div>
                </div>

                <div class="post-content">
                    Bem-vindo ao Edugram! Uma nova forma de compartilhar
                    ideias, conhecimentos e momentos.
                </div>

                <div class="post-actions">
                    <button class="action" onclick="likePost(this)">
                        ♡ Curtir <span>128</span>
                    </button>
                    <button class="action" onclick="focusComment(this)">
                        ◯ Comentar
                    </button>
                    <button class="action" onclick="sharePost()">
                        ↗ Compartilhar
                    </button>
                </div>

                <div class="comment-area">
                    <input placeholder="Escreva um comentário...">
                    <button onclick="commentPost(this)">Enviar</button>
                    <div class="comments"></div>
                </div>
            </article>

        </section>

        <section id="reels" class="hidden">
            <h3>Reels</h3>
            <p>Vídeos curtos compartilhados pela comunidade.</p>
            <div id="reelsList"></div>
        </section>

        <section id="explorar" class="hidden">
            <h3>Explorar</h3>
            <p>Descubra novas publicações no Edugram.</p>
            <div id="exploreList"></div>
        </section>

        <section id="perfil" class="hidden">
            <div class="right-card">
                <div class="avatar">E</div>
                <h2>Meu perfil</h2>
                <p>@usuario_edugram</p>
                <p>Compartilhando ideias e momentos.</p>
                <br>
                <strong id="postCount">0</strong> publicações
            </div>
            <div id="profilePosts"></div>
        </section>

    </main>

    <aside class="right-column">
        <div class="right-card">
            <h3>Sobre o Edugram</h3>
            <p>
                Uma plataforma para conectar pessoas,
                compartilhar experiências e construir
                novas conexões.
            </p>
        </div>

        <div class="right-card">
            <h3>Comunidade</h3>
            <p>
                Compartilhe suas ideias.<br>
                Interaja com publicações.<br>
                Descubra novos conteúdos.
            </p>
        </div>
    </aside>

</div>

<footer>
    © 2026 Edugram — Todos os direitos reservados.
</footer>

<script>
let posts = 0;

function showSection(section) {
    ['feed','reels','explorar','perfil'].forEach(id => {
        document.getElementById(id).classList.add('hidden');
    });

    document.getElementById(section).classList.remove('hidden');

    document.getElementById('feedTitle').textContent =
        section === 'feed' ? 'Seu feed' :
        section === 'reels' ? 'Reels' :
        section === 'explorar' ? 'Explorar' :
        section === 'stories' ? 'Stories' : 'Meu perfil';

    document.getElementById('composer').classList.toggle(
        'hidden', section !== 'feed'
    );

    document.querySelectorAll('.sidebar button').forEach(btn => {
        btn.classList.remove('active');
    });

    event.currentTarget.classList.add('active');

    if(section === 'explorar') renderExplore();
    if(section === 'perfil') renderProfile();
    if(section === 'stories') {
        document.getElementById('storyInput').click();
    }
}

function publishPost() {
    const text = document.getElementById('postText').value.trim();
    const file = document.getElementById('postFile').files[0];

    if(!text && !file) {
        alert('Escreva algo ou selecione uma imagem.');
        return;
    }

    const post = document.createElement('article');
    post.className = 'post';

    let media = '';

    if(file) {
        const url = URL.createObjectURL(file);
        media = file.type.startsWith('video/')
        ? `<video class="post-media" controls src="${url}"></video>`
        : `<img class="post-media" src="${url}">`;
    }

    post.innerHTML = `
        <div class="post-header">
            <div class="avatar">E</div>
            <div>
                <strong>Você</strong><br>
                <small>@usuario_edugram · Agora</small>
            </div>
        </div>

        <div class="post-content">${escapeHTML(text)}</div>
        ${media}

        <div class="post-actions">
            <button class="action" onclick="likePost(this)">
                ♡ Curtir <span>0</span>
            </button>
            <button class="action" onclick="focusComment(this)">
                ◯ Comentar
            </button>
            <button class="action" onclick="sharePost()">
                ↗ Compartilhar
            </button>
        </div>

        <div class="comment-area">
            <input placeholder="Escreva um comentário...">
            <button onclick="commentPost(this)">Enviar</button>
            <div class="comments"></div>
        </div>
    `;

    document.getElementById('feed').prepend(post);

    posts++;
    document.getElementById('postCount').textContent = posts;

    document.getElementById('postText').value = '';
    document.getElementById('postFile').value = '';
    alert('Publicação criada com sucesso!');
}

function escapeHTML(text) {
    return text.replace(/[&<>"']/g, char => ({
        '&':'&amp;',
        '<':'&lt;',
        '>':'&gt;',
        '"':'&quot;',
        "'":'&#39;'
    })[char]);
}

function likePost(button) {
    const count = button.querySelector('span');
    let number = Number(count.textContent);

    if(button.classList.contains('liked')) {
        number--;
        button.classList.remove('liked');
        button.innerHTML = `♡ Curtir <span>${number}</span>`;
    } else {
        number++;
        button.classList.add('liked');
        button.innerHTML = `♥ Curtido <span>${number}</span>`;
    }
}

function focusComment(button) {
    button.closest('.post').querySelector('input').focus();
}

function commentPost(button) {
    const area = button.parentElement;
    const input = area.querySelector('input');
    const comments = area.querySelector('.comments');

    if(!input.value.trim()) return;

    const comment = document.createElement('div');
    comment.className = 'comment';
    comment.textContent = 'Você: ' + input.value;

    comments.appendChild(comment);
    input.value = '';
}

function sharePost() {
    const text = 'Confira esta publicação no Edugram!';
    if(navigator.share) {
        navigator.share({title:'Edugram', text:text});
    } else if(navigator.clipboard) {
        navigator.clipboard.writeText(text)
        .then(() => alert('Texto copiado para compartilhar!'))
        .catch(() => alert(text));
    } else {
        alert(text);
    }
}

function addStory(input) {
    const file = input.files[0];
    if(!file) return;

    const url = URL.createObjectURL(file);
    const story = document.createElement('div');
    story.className = 'story';

    story.innerHTML = `
        <div class="story-circle">
            ${file.type.startsWith('video/')
            ? '▶'
            : `<img src="${url}">`}
        </div>
        <small>Seu story</small>
    `;

    story.onclick = () => window.open(url, '_blank');
    document.getElementById('storiesList').appendChild(story);

    input.value = '';
    alert('Story adicionado!');
}

function renderProfile() {
    document.getElementById('profilePosts').innerHTML =
        [...document.querySelectorAll('#feed .post')]
        .filter(post => post.querySelector('.post-header strong').textContent === 'Você')
        .map(post => post.outerHTML).join('');
}

function renderExplore() {
    document.getElementById('exploreList').innerHTML =
        document.getElementById('feed').innerHTML;
}

document.getElementById('postText').addEventListener('keydown', e => {
    if(e.ctrlKey && e.key === 'Enter') publishPost();
});
</script>

</body>
</html>
