let segundos = 0;
let minutos = 0;
let horas = 0;
let intervalo;

function iniciar() {
    clearInterval(intervalo);
    intervalo = setInterval(() => {
        segundos++;
        if (segundos === 60) {
            segundos = 0;
            minutos++;
        \}
        if (minutos === 60) {
            minutos = 0;
            horas++;
        \}
        const h = String(horas).padStart(2, '0');
        const m = String(minutos).padStart(2, '0');
        const s = String(segundos).padStart(2, '0');
        document.getElementById('cronometro').textContent = `\${h\}:\${m\}:\${s\}`;
    \}, 1000);
\}

function parar() {
    clearInterval(intervalo);
\}

function zerar() {
    clearInterval(intervalo);
    segundos = 0;
    minutos = 0;
    horas = 0;
    document.getElementById('cronometro').textContent = '00:00:00';
\}$0