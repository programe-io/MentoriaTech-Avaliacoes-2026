// ===== Validação do formulário de login com medidor de força de senha =====

const form = document.querySelector('form');
const email = document.getElementById('email');
const senha = document.getElementById('senha');

// Cria o elemento do medidor dinamicamente
const medidor = document.createElement('div');
medidor.style.cssText = 'height:6px;border-radius:6px;background:rgba(255,255,255,0.2);margin-top:8px;overflow:hidden;';
const barra = document.createElement('div');
barra.style.cssText = 'height:100%;width:0%;transition:width 0.3s, background 0.3s;';
medidor.appendChild(barra);
senha.parentElement.appendChild(medidor);

// Calcula a força da senha (0 a 100)
function forcaDaSenha(senha) {
  let forca = 0;
  if (senha.length >= 8) forca += 30;
  if (/[A-Z]/.test(senha)) forca += 20;        // letra maiúscula
  if (/[0-9]/.test(senha)) forca += 20;        // número
  if (/[^A-Za-z0-9]/.test(senha)) forca += 30; // símbolo
  return Math.min(forca, 100);
\}

// Atualiza o medidor em tempo real
senha.addEventListener('input', () => {
  const forca = forcaDaSenha(senha.value);
  barra.style.width = forca + '%';

  const cores = ['#ff4757', '#ffa502', '#2ed573']; // fraca, média, forte
  if (forca < 40)      barra.style.background = cores[0];
  else if (forca < 70) barra.style.background = cores[1];
  else                 barra.style.background = cores[2];
\});

// Valida e envia o formulário
form.addEventListener('submit', (evento) => {
  evento.preventDefault(); // impede o envio real

  // Validação do e-mail com regex
  const emailValido = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+\$/.test(email.value);
  if (!emailValido) {
    alert('Digite um e-mail válido!');
    email.focus();
    return;
  \}

  if (senha.value.length < 6) {
    alert('A senha deve ter pelo menos 6 caracteres!');
    senha.focus();
    return;
  \}

  // Sucesso — aqui você chamaria sua API, por exemplo:
  console.log('Login enviado:', { email: email.value \});
  alert('Login realizado com sucesso! ✅');
\});$0