
const posts = document.querySelectorAll('.post');

posts.forEach((post) => {

    let curtidas = 0;

    const botaoCurtir = post.querySelector('.curtir');
    const contador = post.querySelector('.contador');
    const botaoComentar = post.querySelector('.comentar');
    const areaComentarios = post.querySelector('.comentarios');

    // Função de curtir
    botaoCurtir.addEventListener('click', () => {

        if (botaoCurtir.classList.contains('ativo')) {
            curtidas--;
            botaoCurtir.classList.remove('ativo');
            botaoCurtir.innerHTML = '♡ Curtir';
        } else {
            curtidas++;
            botaoCurtir.classList.add('ativo');
            botaoCurtir.innerHTML = '♥ Curtido';
        }

        contador.textContent = curtidas + ' curtidas';
    });

    // Função de comentar
    botaoComentar.addEventListener('click', () => {

        let campo = areaComentarios.querySelector('input');

        if (campo) {
            campo.focus();
            return;
        }

        campo = document.createElement('input');
        campo.type = 'text';
        campo.placeholder = 'Escreva um comentário...';

        campo.addEventListener('keydown', (event) => {

            if (event.key === 'Enter' && campo.value.trim() !== '') {

                const comentario = document.createElement('p');

                comentario.classList.add('comentario-item');

                comentario.textContent = campo.value.trim();

                areaComentarios.appendChild(comentario);

                campo.value = '';
                campo.remove();
            }
        });

        areaComentarios.appendChild(campo);
        campo.focus();
    });

});
