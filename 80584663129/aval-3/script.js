
/* CURTIR PUBLICAÇÃO */
function likePost(button, original) {

    const liked = button.classList.toggle('liked');

        button.textContent = liked ? '♥' : '♡';

            const likes = button.closest('.post-details')
                    .querySelector('.likes');

                        likes.textContent =
                                (original + (liked ? 1 : 0)).toLocaleString('pt-BR')
                                        + ' curtidas';
                                        }


                                        /* SALVAR PUBLICAÇÃO */
                                        function savePost(button) {

                                            const saved = button.dataset.saved !== 'true';

                                                button.dataset.saved = String(saved);

                                                    button.textContent = saved ? '▣' : '♧';

                                                        button.style.color = saved ? '#8b35c9' : '';
                                                        }


                                                        /* SEGUIR SUGESTÕES */
                                                        function toggleFollow(button) {

                                                            const following = button.classList.toggle('following');

                                                                button.textContent = following ? 'Seguindo' : 'Seguir';
                                                                }


                                                                /* SEGUIR PERFIL */
                                                                function toggleProfileFollow() {

                                                                    const button = document.getElementById('profileFollow');

                                                                        const following = button.dataset.following !== 'true';

                                                                            button.dataset.following = String(following);

                                                                                button.textContent = following ? 'Seguindo' : 'Seguir';

                                                                                    button.classList.toggle('secondary', following);
                                                                                    }
                                                                                    