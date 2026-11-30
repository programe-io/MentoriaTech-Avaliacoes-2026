const botao = document.getElementById('botao');
const mensagem = document.getElementById('mensagem');

let contador = 0;

botao.addEventListener('click', function() {
    contador++;
        mensagem.textContent = `🎉 Parabéns! Você clicou ${contador} vez(es)!`;
        });
        