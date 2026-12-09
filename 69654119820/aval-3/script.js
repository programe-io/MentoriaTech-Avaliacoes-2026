
function likePost(button) {
    const post = button.closest('.post');
        const likes = post.querySelector('.likes');

            let count = parseInt(likes.textContent);

                if (button.classList.contains('liked')) {
                        button.classList.remove('liked');
                                button.textContent = '♡';
                                        count--;
                                            } else {
                                                    button.classList.add('liked');
                                                            button.textContent = '♥';
                                                                    count++;
                                                                        }

                                                                            likes.textContent = count + ' curtidas';
                                                                            }

                                                                            function commentPost(button) {
                                                                                const post = button.closest('.post');
                                                                                    post.querySelector('.comment-input').focus();
                                                                                    }

                                                                                    document.querySelectorAll('.comment-input').forEach(input => {
                                                                                        input.addEventListener('keydown', function(event) {
                                                                                                if (event.key === 'Enter' && this.value.trim() !== '') {
                                                                                                            const post = this.closest('.post');
                                                                                                                        const comments = post.querySelector('.comments');

                                                                                                                                    const comment = document.createElement('p');
                                                                                                                                                comment.textContent = this.value;

                                                                                                                                                            comments.insertAdjacentElement('afterend', comment);

                                                                                                                                                                        this.value = '';
                                                                                                                                                                                }
                                                                                                                                                                                    });
                                                                                                                                                                                    });

                                                                                                                                                                                    function createPost() {
                                                                                                                                                                                        const input = document.getElementById('newPost');
                                                                                                                                                                                            const text = input.value.trim();

                                                                                                                                                                                                if (!text) {
                                                                                                                                                                                                        alert('Digite alguma coisa!');
                                                                                                                                                                                                                return;
                                                                                                                                                                                                                    }

                                                                                                                                                                                                                        const post = document.createElement('article');
                                                                                                                                                                                                                            post.className = 'post';

                                                                                                                                                                                                                                const header = document.createElement('div');
                                                                                                                                                                                                                                    header.className = 'post-header';

                                                                                                                                                                                                                                        const avatar = document.createElement('img');
                                                                                                                                                                                                                                            avatar.src = 'https://i.pravatar.cc/100?img=12';

                                                                                                                                                                                                                                                const username = document.createElement('strong');
                                                                                                                                                                                                                                                    username.textContent = 'luan.oficial';

                                                                                                                                                                                                                                                        header.append(avatar, username);

                                                                                                                                                                                                                                                            const description = document.createElement('div');
                                                                                                                                                                                                                                                                description.className = 'post-info';
                                                                                                                                                                                                                                                                    description.innerHTML = '<strong>0 curtidas</strong>';

                                                                                                                                                                                                                                                                        const caption = document.createElement('p');
                                                                                                                                                                                                                                                                            const author = document.createElement('strong');
                                                                                                                                                                                                                                                                                author.textContent = 'luan.oficial';

                                                                                                                                                                                                                                                                                    caption.append(author, document.createTextNode(' ' + text));
                                                                                                                                                                                                                                                                                        description.appendChild(caption);

                                                                                                                                                                                                                                                                                            post.append(header, description);

                                                                                                                                                                                                                                                                                                document.getElementById('posts').prepend(post);

                                                                                                                                                                                                                                                                                                    input.value = '';
                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                    // Pesquisa de usuários
                                                                                                                                                                                                                                                                                                    document.getElementById('search').addEventListener('input', function() {
                                                                                                                                                                                                                                                                                                        const search = this.value.toLowerCase();

                                                                                                                                                                                                                                                                                                            document.querySelectorAll('.post').forEach(post => {
                                                                                                                                                                                                                                                                                                                    const username = post.querySelector('.post-header strong');

                                                                                                                                                                                                                                                                                                                            post.style.display =
                                                                                                                                                                                                                                                                                                                                        username.textContent.toLowerCase().includes(search)
                                                                                                                                                                                                                                                                                                                                                    ? 'block'
                                                                                                                                                                                                                                                                                                                                                                : 'none';
                                                                                                                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                                                                                                                    