// Funcionalidade de Curtir Post (Toggle Like)
function toggleLike(element) {
    element.classList.toggle('fa-regular');
        element.classList.toggle('fa-solid');
            element.classList.toggle('liked');

                const post = element.closest('.post');
                    const likeCountElem = post.querySelector('.like-count');
                        let currentLikes = parseInt(likeCountElem.textContent.replace('.', ''));

                            if (element.classList.contains('liked')) {
                                    currentLikes += 1;
                                        } else {
                                                currentLikes -= 1;
                                                    }

                                                        likeCountElem.textContent = currentLikes.toLocaleString('pt-BR');
                                                        }

                                                        // Funcionalidade de Adicionar Comentários
                                                        document.querySelectorAll('.add-comment').forEach(commentBox => {
                                                            const input = commentBox.querySelector('.comment-input');
                                                                const btn = commentBox.querySelector('.comment-btn');

                                                                    input.addEventListener('input', () => {
                                                                            if (input.value.trim() !== '') {
                                                                                        btn.removeAttribute('disabled');
                                                                                                } else {
                                                                                                            btn.setAttribute('disabled', 'true');
                                                                                                                    }
                                                                                                                        });

                                                                                                                            btn.addEventListener('click', () => {
                                                                                                                                    if (input.value.trim() !== '') {
                                                                                                                                                const commentText = input.value;
                                                                                                                                                            const post = commentBox.closest('.post');
                                                                                                                                                                        const commentsContainer = post.querySelector('.post-comments');
                                                                                                                                                                                    
                                                                                                                                                                                                const newComment = document.createElement('p');
                                                                                                                                                                                                            newComment.innerHTML = `<span class="username">usuario_atual</span> ${commentText}`;
                                                                                                                                                                                                                        newComment.style.fontSize = '14px';
                                                                                                                                                                                                                                    newComment.style.marginTop = '4px';

                                                                                                                                                                                                                                                commentsContainer.appendChild(newComment);
                                                                                                                                                                                                                                                            input.value = '';
                                                                                                                                                                                                                                                                        btn.setAttribute('disabled', 'true');
                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                                    