
// CURTIR PUBLICAÇÃO

function likePost(button) {
    const post = button.closest('.post');
    const likes = post.querySelector('.likes');

    let count = parseInt(likes.textContent) || 0;

    if (button.classList.contains('liked')) {
        button.classList.remove('liked');
        button.textContent = '♡';
        count--;
    } else {
        button.classList.add('liked');
        button.textContent = '❤️';
        count++;
    }

    likes.textContent = count + ' curtidas';
}

// FOCAR NO CAMPO DE COMENTÁRIO

function focusComment(button) {
    const post = button.closest('.post');
    post.querySelector('.comment-input').focus();
}

// ADICIONAR COMENTÁRIO

function addComment(event, input) {
    if (event.key === 'Enter' && input.value.trim() !== '') {
        const post = input.closest('.post');
        const comments = post.querySelector('.comments');

        const comment = document.createElement('p');
        const username = document.createElement('strong');

        username.textContent = 'ingryd.diniz ';

        comment.appendChild(username);
        comment.appendChild(
            document.createTextNode(input.value.trim())
        );

        comments.appendChild(comment);

        input.value = '';
    }
}

// CRIAR PUBLICAÇÃO

function createPost() {
    const text = document.getElementById('postText').value.trim();
    const image = document.getElementById('postImage').value.trim();
    const feed = document.getElementById('feed');

    if (!text || !image) {
        alert('Preencha o texto e o link da imagem!');
        return;
    }

    try {
        const url = new URL(image);

        if (!['http:', 'https:'].includes(url.protocol)) {
            throw new Error('URL inválida');
        }

        const post = document.createElement('article');
        post.className = 'post';

        const header = document.createElement('div');
        header.className = 'post-header';

        const avatar = document.createElement('img');
        avatar.src = 'https://i.pravatar.cc/100?img=47';
        avatar.alt = 'Foto de perfil';

        const username = document.createElement('strong');
        username.textContent = 'ingryd.diniz';

        const menu = document.createElement('span');
        menu.textContent = '•••';

        header.append(avatar, username, menu);

        const photo = document.createElement('img');
        photo.className = 'post-image';
        photo.src = url.href;
        photo.alt = 'Publicação';
        photo.onerror = () => photo.remove();

        const actions = document.createElement('div');
        actions.className = 'post-actions';

        const like = document.createElement('button');
        like.textContent = '♡';
        like.onclick = function() {
            likePost(like);
        };

        const commentButton = document.createElement('button');
        commentButton.textContent = '💬';
        commentButton.onclick = function() {
            focusComment(commentButton);
        };

        const share = document.createElement('button');
        share.textContent = '➤';

        actions.append(like, commentButton, share);

        const content = document.createElement('div');
        content.className = 'post-content';

        const likes = document.createElement('strong');
        likes.className = 'likes';
        likes.textContent = '0 curtidas';

        const caption = document.createElement('p');
        const author = document.createElement('strong');
        author.textContent = 'ingryd.diniz ';

        caption.append(author, document.createTextNode(text));

        const comments = document.createElement('div');
        comments.className = 'comments';

        const commentInput = document.createElement('input');
        commentInput.className = 'comment-input';
        commentInput.placeholder = 'Adicione um comentário...';
        commentInput.onkeydown = function(event) {
            addComment(event, commentInput);
        };

        content.append(likes, caption, comments, commentInput);

        post.append(header, photo, actions, content);

        feed.prepend(post);

        document.getElementById('postText').value = '';
        document.getElementById('postImage').value = '';

    } catch (error) {
        alert('Digite um link de imagem válido!');
    }
}
