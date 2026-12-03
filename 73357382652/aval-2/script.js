
function tocar(id, botao) {

    const audio = document.getElementById(id);

    // Pausa os outros episódios
    document.querySelectorAll("audio").forEach(item => {
        if (item !== audio) {
            item.pause();
            item.currentTime = 0;
        }
    });

    // Atualiza os botões
    document.querySelectorAll(".card button").forEach(btn => {
        btn.textContent = "▶ Ouvir episódio";
    });

    if (audio.paused) {
        audio.play()
            .then(() => {
                botao.textContent = "⏸ Pausar episódio";
            })
            .catch(() => {
                alert("Adicione o arquivo de áudio do episódio para reproduzi-lo.");
            });
    } else {
        audio.pause();
        botao.textContent = "▶ Ouvir episódio";
    }

    audio.onended = () => {
        botao.textContent = "▶ Ouvir episódio";
    };
}
