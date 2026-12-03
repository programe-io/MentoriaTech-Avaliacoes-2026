
// MENSAGEM DE BOAS-VINDAS
function boasVindas() {
    alert("Olá! Seja bem-vindo ao meu site!");
}

// ALTERAR A COR DE FUNDO
function mudarCor() {
    const cores = [
        "#141e30",
        "#243b55",
        "#6a11cb",
        "#11998e",
        "#ff512f"
    ];

    const corAleatoria = Math.floor(
        Math.random() * cores.length
    );

    document.body.style.backgroundColor =
        cores[corAleatoria];
}

// MOSTRAR DATA E HORA
function mostrarData() {
    const agora = new Date();

    alert(
        "Data e hora atual: " +
        agora.toLocaleString("pt-BR")
    );
}

// CONTADOR DE CLIQUES
let contador = 0;

function contarCliques() {
    contador++;

    document.getElementById("resultado").innerText =
        "Você clicou " + contador + " vezes!";
}
