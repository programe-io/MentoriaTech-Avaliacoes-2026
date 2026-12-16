function atualizarHora() {
    let agora = new Date();
    let horas = String(agora.getHours()).padStart(2, '0');
    let minutos = String(agora.getMinutes()).padStart(2, '0');
    let segundos = String(agora.getSeconds()).padStart(2, '0');

    document.getElementById('hora').textContent = `\${horas\}:\${minutos\}:\${segundos\}`;
\}

atualizarHora();
setInterval(atualizarHora, 1000);$0