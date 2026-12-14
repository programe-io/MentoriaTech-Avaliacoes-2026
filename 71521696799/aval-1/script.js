let contador = 0;
const botao = document.getElementById('botaoContar');
const numero = document.getElementById('numero');

botao.addEventListener('click', function() {
    contador++;
        numero.textContent = contador;
        });