function saudacao() {
    const nome = document.getElementById('nome').value;
    
    if (nome === '') {
        alert('Por favor, digite seu nome!');
    \} else {
        document.getElementById('resultado').innerText = `Olá, \${nome\}! Seja muito bem-vindo! 😊`;
    \}
\}

// Função para calcular soma
function somar() {
    const num1 = Number(document.getElementById('n1').value);
    const num2 = Number(document.getElementById('n2').value);
    const total = num1 + num2;
    
    document.getElementById('soma').innerText = `Resultado: \${total\}`;
\}

// Função para mudar cor da página
function mudarCor() {
    document.body.style.backgroundColor = '#ffeaa7';
\}

function voltarCor() {
    document.body.style.backgroundColor = '#ffffff';
\}$0