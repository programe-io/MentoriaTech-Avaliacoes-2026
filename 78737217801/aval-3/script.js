function mostrarSaudacao() {
    const nome = document.getElementById('nome').value;
    const resposta = document.getElementById('resposta');

    if (nome === '') {
        resposta.textContent = 'Por favor, digite seu nome!';
        resposta.style.color = '#dc2626';
    \} else {
        resposta.textContent = `Olá, \${nome\}! Seja bem-vindo! 😊`;
        resposta.style.color = '#16a34a';
    \}
\}

// Função para limpar o campo
function limparCampo() {
    document.getElementById('nome').value = '';
    document.getElementById('resposta').textContent = '';
\}$0