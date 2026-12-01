// Funcionalidade de Curtir Post
const likeIcon = document.getElementById('likeIcon');
const likeCountElement = document.getElementById('likeCount');

let isLiked = false;
let baseLikes = 1248;

likeIcon.addEventListener('click', () => {
    isLiked = !isLiked;

        if (isLiked) {
                likeIcon.classList.remove('fa-regular');
                        likeIcon.classList.add('fa-solid', 'fa-heart');
                                likeCountElement.textContent = baseLikes + 1;
                                    } else {
                                            likeIcon.classList.remove('fa-solid', 'fa-heart');
                                                    likeIcon.classList.add('fa-regular');
                                                            likeCountElement.textContent = baseLikes;
                                                                }
                                                                });

                                                                // Habilitar botão de comentário ao digitar
                                                                const commentInput = document.getElementById('commentInput');
                                                                const postCommentBtn = document.getElementById('postCommentBtn');

                                                                commentInput.addEventListener('input', () => {
                                                                    if (commentInput.value.trim().length > 0) {
                                                                            postCommentBtn.classList.add('active');
                                                                                    postCommentBtn.removeAttribute('disabled');
                                                                                        } else {
                                                                                                postCommentBtn.classList.remove('active');
                                                                                                        postCommentBtn.setAttribute('disabled', 'true');
                                                                                                            }
                                                                                                            });

                                                                                                            postCommentBtn.addEventListener('click', () => {
                                                                                                                if (commentInput.value.trim() !== '') {
                                                                                                                        alert('Comentário publicado: ' + commentInput.value);
                                                                                                                                commentInput.value = '';
                                                                                                                                        postCommentBtn.classList.remove('active');
                                                                                                                                                postCommentBtn.setAttribute('disabled', 'true');
                                                                                                                                                    }
                                                                                                                                                    });