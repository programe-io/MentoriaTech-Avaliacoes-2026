function curtir(btn) {
 let span = btn.querySelector('span');
 let num = parseInt(span.innerText);

 if (btn.classList.contains('ativo')) {
 btn.classList.remove('ativo');
 span.innerText = num - 1;
 } else {
 btn.classList.add('ativo');
 span.innerText = num + 1;
 }
}

function comentar(btn) {
 let nome = prompt('Teu nome:');
 let texto = prompt('Teu comentário:');

 if (nome && texto) {
 let post = btn.closest('.post');
 let div = post.querySelector('.comentarios');

 if (!div) {
 div = document.createElement('div');
 div.className = 'comentarios';
 post.appendChild(div);
 }

 div.innerHTML += `<br><b>${nome}:</b> ${texto}`;
 }
}

function publicar() {
 let input = document.getElementById('novoPost');

 if (input.value.trim() === '') {
 alert('Escreve alguma coisa primeiro!');
 return;
 }

 let feed = document.getElementById('feed');
 let novo = document.createElement('div');
 novo.className = 'post';

 novo.innerHTML = `
 <div class="topo">
 <div class="avatar laranja">V</div>
 <div><b>Você</b><br><small>@voce • agora</small></div>
 </div>
 <p>${input.value}</p>
 <div class="acoes">
 <button onclick="curtir(this)">❤️ <span>0</span></button>
 <button onclick="comentar(this)">💬 Comentar</button>
 <button>↗️ Compartilhar</button>
 </div>
 <div class="comentarios"></div>`;

 feed.prepend(novo);
 input.value = '';
}