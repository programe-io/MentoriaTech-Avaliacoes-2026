let contador = 0;
const elementoNumero = document.getElementById('numero');
const botaoMais = document.getElementById('btnMais');
const botaoMenos = document.getElementById('btnMenos');

botaoMais.addEventListener('click', () => {
    contador++;
    elementoNumero.textContent = contador;
\});

botaoMenos.addEventListener('click', () => {
    contador--;
    elementoNumero.textContent = contador;
\});$0