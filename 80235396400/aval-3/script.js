function adicionar(valor) {
    document.getElementById('tela').value += valor;
\}

function limpar() {
    document.getElementById('tela').value = '';
\}

function calcular() {
    let resultado = eval(document.getElementById('tela').value);
    document.getElementById('tela').value = resultado;
\}
$0