
// Sistema de curtidas
const botoesCurtir = document.querySelectorAll('.curtir');

botoesCurtir.forEach((botao) => {
    botao.addEventListener('click', () => {
        botao.classList.toggle('ativo');

        if (botao.classList.contains('ativo')) {
            botao.innerHTML = '♥';
        } else {
            botao.innerHTML = '♡';
        }
    });
});

// Sistema de comentários
const botoesPublicar = document.querySelectorAll('.comentar button');

botoesPublicar.forEach((botao) => {
    botao.addEventListener('click', () => {
        const area = botao.parentElement;
        const campo = area.querySelector('input');
        const texto = campo.value.trim();

        if (texto !== '') {
            const comentario = document.createElement('p');
            comentario.innerHTML = '<strong>Nina Sophia:</strong> ' +
                document.createTextNode(texto).textContent;

            comentario.style.padding = '8px 15px';
            comentario.style.fontSize = '13px';

            area.before(comentario);
            campo.value = '';
        }
    });
});

// Botões de seguir
const botoesSeguir = document.querySelectorAll('.seguir');

botoesSeguir.forEach((botao) => {
    botao.addEventListener('click', () => {
        if (botao.innerText === 'Seguir') {
            botao.innerText = 'Seguindo';
        } else {
            botao.innerText = 'Seguir';
        }
    });
});

// Pesquisa de publicações
const pesquisa = document.getElementById('pesquisa');

pesquisa.addEventListener('input', () => {
    const termo = pesquisa.value.toLowerCase();

    document.querySelectorAll('.post').forEach((post) => {
        const conteudo = post.innerText.toLowerCase();

        post.style.display = conteudo.includes(termo) ? 'block' : 'none';
    });
});

// Botão de salvar
document.querySelectorAll('.salvar').forEach((botao) => {
    botao.addEventListener('click', () => {
        botao.innerText = botao.innerText === '♧' ? '♥' : '♧';
    });
});
