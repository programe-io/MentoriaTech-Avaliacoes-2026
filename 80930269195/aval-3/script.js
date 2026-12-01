const btnCurtir = document.getElementById('btnCurtir');
const fotoPost = document.getElementById('fotoPost');
const contadorLikes = document.getElementById('contadorLikes');
const formComentario = document.getElementById('formComentario');
const inputComentario = document.getElementById('inputComentario');
const listaComentarios = document.getElementById('listaComentarios');

let curtido = false;
let likes = 124;

function alternarCurtida() {
  curtido = !curtido;
  likes = curtido ? likes + 1 : likes - 1;
  btnCurtir.textContent = curtido ? '❤️' : '🤍';
  contadorLikes.textContent = `\${likes\} curtidas`;
\}

// Curtir pelo botão ou clique duplo na foto
btnCurtir.addEventListener('click', alternarCurtida);
fotoPost.addEventListener('dblclick', () => {
  if (!curtido) alternarCurtida();
\});

// Adicionar novo comentário como @elitonfonseca
formComentario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const texto = inputComentario.value.trim();

  if (texto !== '') {
    const novoComentario = document.createElement('p');
    novoComentario.innerHTML = `<strong>elitonfonseca</strong> \${texto\}`;
    listaComentarios.appendChild(novoComentario);
    inputComentario.value = '';
  \}
\});$0