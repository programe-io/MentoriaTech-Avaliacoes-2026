
function register() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  if (!username || !password) {
    alert('Preencha usuário e senha!');
    return;
  }

  localStorage.setItem('user', username);
  localStorage.setItem('password', password);

  alert('Cadastro realizado!');
}

function login() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  if (
    username === localStorage.getItem('user') &&
    password === localStorage.getItem('password')
  ) {
    document.getElementById('login').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    document.getElementById('profileName').textContent = username;
  } else {
    alert('Usuário ou senha incorretos!');
  }
}

function showPage(page) {
  document.querySelectorAll('.page').forEach(section => {
    section.classList.add('hidden');
  });

  document.getElementById(page).classList.remove('hidden');
}

function like(button) {
  button.textContent =
    button.textContent === '♡' ? '❤️' : '♡';
}

function sendMessage() {
  const input = document.getElementById('message');
  const chat = document.getElementById('chat');

  if (!input.value.trim()) return;

  const message = document.createElement('p');
  message.className =
    'bg-blue-100 rounded-xl p-3 my-2 ml-auto max-w-[85%] break-words';

  message.textContent = input.value;
  chat.appendChild(message);

  input.value = '';
  chat.scrollTop = chat.scrollHeight;
}

function sendImage(event) {
  const file = event.target.files[0];
  if (!file || !file.type.startsWith('image/')) return;

  const url = URL.createObjectURL(file);
  const img = document.createElement('img');

  img.src = url;
  img.className = 'max-w-48 rounded-xl my-3 ml-auto';

  document.getElementById('chat').appendChild(img);
}
