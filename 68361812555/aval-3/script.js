// Contador de curtidas
let curtidas = 0;
const btnCurtir = document.getElementById('btnCurtir');
const contadorCurtidas = document.getElementById('contadorCurtidas');

btnCurtir.addEventListener('click', function() {
    curtidas++;
    contadorCurtidas.textContent = curtidas + ' curtidas';
    btnCurtir.innerHTML = '<i class="bx bxs-heart text-red-500"></i>';
});

// Sistema de comentários
const btnEnviar = document.getElementById('btnEnviar');
const campoComentario = document.getElementById('campoComentario');
const listaComentarios = document.getElementById('listaComentarios');

btnEnviar.addEventListener('click', function() {
    const texto = campoComentario.value;
    if (texto) {
        const novoComentario = document.createElement('div');
        novoComentario.className = 'comentario-item';
        novoComentario.textContent = texto;
        listaComentarios.appendChild(novoComentario);
        campoComentario.value = '';
    }
});

console.log("✅ Meu Feed 3º Trimestre — Completo e Interativo!");