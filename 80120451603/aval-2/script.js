const botao = document.getElementById('botao');
const cores = ['#f0f0f0', '#ffcccc', '#ccffcc', '#ccccff', '#ffffcc'];
let indice = 0;

botao.addEventListener('click', () => {
    indice++;
    if (indice >= cores.length) {
        indice = 0;
    \}
    document.body.style.backgroundColor = cores[indice];
\});$0