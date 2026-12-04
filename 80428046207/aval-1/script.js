// Acordeão — abre e fecha os tópicos
const botoes = document.querySelectorAll('.botao-acordeao');

botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        // Fecha os outros acordeões
        botoes.forEach(outroBotao => {
            if (outroBotao !== botao) {
                outroBotao.classList.remove('ativo');
                outroBotao.nextElementSibling.classList.remove('aberto');
            }
        });

        // Abre ou fecha o atual
        botao.classList.toggle('ativo');
        botao.nextElementSibling.classList.toggle('aberto');
    });
});

// Scroll suave ao clicar na navegação
document.querySelectorAll('.navegacao a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const alvo = document.querySelector(this.getAttribute('href'));
        if (alvo) {
            alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // Abre o acordeão automaticamente
            const botao = alvo.querySelector('.botao-acordeao');
            const conteudo = alvo.querySelector('.conteudo-acordeao');
            if (botao && !botao.classList.contains('ativo')) {
                botoes.forEach(bt => {
                    bt.classList.remove('ativo');
                    bt.nextElementSibling.classList.remove('aberto');
                });
                botao.classList.add('ativo');
                conteudo.classList.add('aberto');
            }
        }
    });
});