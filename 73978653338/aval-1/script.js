const formulario = document.getElementById('formulario');
const mensagem = document.getElementById('mensagem');

formulario.addEventListener('submit', function(evento) {
  evento.preventDefault(); // Evita que a página recarregue.

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const idade = Number(document.getElementById('idade').value);

  if (nome.length < 2) {
    mostrarMensagem('Digite um nome com pelo menos 2 caracteres.', false);
    return;
  }

  if (!email.includes('@') || !email.includes('.')) {
    mostrarMensagem('Digite um e-mail válido.', false);
    return;
  }

  if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
    mostrarMensagem('Digite uma idade entre 1 e 120.', false);
    return;
  }

  mostrarMensagem(`Cadastro realizado! Bem-vindo(a), ${nome}.`, true);
  formulario.reset();
});

function mostrarMensagem(texto, sucesso) {
  mensagem.textContent = texto;
  mensagem.className = sucesso ? 'sucesso' : 'erro';
}
