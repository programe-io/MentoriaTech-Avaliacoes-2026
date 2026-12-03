// Seleciona os elementos principais da página
const mainFeed = document.querySelector('main');
const btnPublicar = document.querySelector('.new-post button');
const textoPensando = document.querySelector('.new-post span');

// 1. Funcionalidade de criar nova publicação
btnPublicar.addEventListener('click', () => {
    const conteudo = prompt('O que você está pensando?');
    
    // Só publica se o utilizador escrever algo válido
    if (conteudo && conteudo.trim() !== '') {
        const novoPost = document.createElement('article');
        novoPost.classList.add('post');

        novoPost.innerHTML = `
            <div class="post-header">
                <div class="avatar">U</div>
                <div>
                    <strong>Usuário Logado</strong>
                    <span>agora mesmo</span>
                </div>
            </div>
            <div class="post-text">
                <p>${conteudo}</p>
            </div>
            <div class="post-actions">
                <button class="btn-curtir">Curtir (0)</button>
                <button class="btn-comentar">Comentar</button>
            </div>
        `;

        // Insere o novo post logo abaixo da caixa de publicação
        const areaNovaPublicacao = document.querySelector('.new-post');
        areaNovaPublicacao.insertAdjacentElement('afterend', novoPost);
    }
});

// 2. Funcionalidade de Curtir e Comentar (usando delegação de eventos)
mainFeed.addEventListener('click', (evento) => {
    const elementoClicado = evento.target;

    // Se clicou no botão Curtir
    if (elementoClicado.textContent.includes('Curtir')) {
        let curtidasAtuais = parseInt(elementoClicado.dataset.likes || 0);
        curtidasAtuais++;
        elementoClicado.dataset.likes = curtidasAtuais;
        elementoClicado.textContent = `Curtir (${curtidasAtuais})`;
        elementoClicado.style.backgroundColor = '#0d47a1'; // Destaca o botão curtido
    }

    // Se clicou no botão Comentar
    if (elementoClicado.textContent.includes('Comentar')) {
        const comentario = prompt('Escreva o seu comentário:');
        if (comentario && comentario.trim() !== '') {
            const postAtual = elementoClicado.closest('.post');
            const pComentario = document.createElement('p');
            pComentario.style.marginTop = '10px';
            pComentario.style.fontSize = '14px';
            pComentario.style.color = '#555';
            pComentario.innerHTML = `<strong>Usuário Logado:</strong> ${comentario}`;
            postAtual.appendChild(pComentario);
        }
    }
});