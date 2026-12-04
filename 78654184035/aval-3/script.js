

Pular para o conteúdo
Como usar o E-mail de SEDUC - Secretaria de Estado da Educação do Piauí com leitores de tela
in:sent 

1 de 42
script

Ismara Araujo Nogueira <ismara.noqueira@professor.edu.pi.gov.br>
14:47 (há 18 minutos)
para manuela.rodrigues

<script>
// Curtir publicação
document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', function() {

        const icon = this.querySelector('i');
        const count = this.closest('.post')
            .querySelector('.count');

        const liked = this.classList.toggle('like');

        icon.className = liked
            ? 'bx bxs-heart'
            : 'bx bx-heart';

        let total = Number(count.textContent);

        count.textContent = total + (liked ? 1 : -1);
    });
});

// Salvar publicação
document.querySelectorAll('.save-btn').forEach(btn => {
    btn.addEventListener('click', function() {

        const icon = this.querySelector('i');

        const saved = icon.classList.contains('bxs-bookmark');

        icon.className = saved
            ? 'bx bx-bookmark'
            : 'bx bxs-bookmark';
    });
});

// Seguir usuários
document.querySelectorAll('.follow').forEach(btn => {
    btn.addEventListener('click', function() {

        this.textContent =
            this.textContent === 'Seguir'
            ? 'Seguindo'
            : 'Seguir';
    });
});

// Publicar comentários
document.querySelectorAll('.publish').forEach(btn => {
    btn.addEventListener('click', function() {

        const input = this.previousElementSibling;
        const texto = input.value.trim();

        if (texto === '') return;

        const comentario = document.createElement('p');
        comentario.className = 'comments';
        comentario.textContent = 'Você: ' + texto;

        this.closest('.post')
            .querySelector('.post-content')
            .appendChild(comentario);

        input.value = '';
    });
});

// Pesquisa de publicações
document.getElementById('search')
.addEventListener('input', function() {

    const termo = this.value.toLowerCase();

    document.querySelectorAll('.post').forEach(post => {

        post.style.display =
            post.textContent.toLowerCase().includes(termo)
            ? 'block'
            : 'none';
    });
});
</script>
