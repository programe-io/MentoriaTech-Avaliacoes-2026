// Mensagem de boas-vindas
function boasVindas() {
    alert("Bem-vindo ao meu site!");
\}

// Alterar a cor de fundo
function mudarCor() {
    const cores = ["#e0f2fe", "#dcfce7", "#fef3c7", "#fce7f3"];

    const corAleatoria = cores[
        Math.floor(Math.random() * cores.length)
    ];

    document.body.style.backgroundColor = corAleatoria;
\}

// Mostrar data e hora
function mostrarHorario() {
    const agora = new Date();

    document.getElementById("horario").innerHTML =
        agora.toLocaleString("pt-BR");
\}

// Alterar texto
function alterarTexto() {
    document.getElementById("mensagem").innerHTML =
        "Parabéns! Você está aprendendo JavaScript!";
\}

// Executar relógio automaticamente
setInterval(mostrarHorario, 1000);$0