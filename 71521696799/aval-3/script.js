const cores = ['#a8d5ba', '#f4a261', '#e9c46a', '#8ecae6', '#dda0dd', '#90ee90', '#ffb3c1'];
let indice = 0;
const botao = document.getElementById('botaoCor');
const corpo = document.body;

botao.addEventListener('click', function() {
    indice++;
        if (indice >= cores.length) {
                indice = 0;
                    }
                        corpo.style.backgroundColor = cores[indice];
                        });
                        