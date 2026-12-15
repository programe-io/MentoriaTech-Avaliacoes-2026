let curtido = false;
let salvo = false;
let totalCurtidas = 145250;

function formatarNumero(num) {
    return num.toLocaleString('pt-BR');
}

function toggleLike() {
    const btn = document.getElementById('btn-like');
    const contador = document.getElementById('contador-curtidas');

    curtido = !curtido;

    if (curtido) {
        btn.textContent = '❤️';
        totalCurtidas++;
    } else {
        btn.textContent = '🤍';
        totalCurtidas--;
    }

    contador.textContent = formatarNumero(totalCurtidas);
}

function toggleSave() {
    const btn = document.getElementById('btn-save');
    salvo = !salvo;
    btn.textContent = salvo ? '🔖' : '🔖';
    // Se quiser diferenciar salvo: troca a cor
    btn.style.opacity = salvo ? '1' : '0.6';
}

function adicionarComentario(event) {
    event.preventDefault();

    const input = document.getElementById('input-comentario');
    const texto = input.value.trim();
    if (texto === '') return;

    const lista = document.getElementById('lista-comentarios');

    const div = document.createElement('div');
    div.innerHTML = `<p class="text-sm"><strong>Bruna</strong> ${texto}</p>`;

    lista.appendChild(div);
    input.value = '';
}

function toggleSeguir(botao) {
    if (botao.textContent === 'Seguir') {
        botao.textContent = 'Seguindo';
        botao.style.color = '#9c8270';
    } else {
        botao.textContent = 'Seguir';
        botao.style.color = '#c89d7c';
    }
}