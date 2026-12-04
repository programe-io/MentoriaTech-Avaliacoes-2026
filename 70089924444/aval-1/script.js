
// Mensagem de boas-vindas
function boasVindas() {
    alert("Bem-vindo ao meu site!");
}

// Alterar o título da página
function mudarTitulo() {
    document.getElementById("titulo").innerHTML =
        "Tecnologia e Inovação!";
}

// Mostrar data e hora
function mostrarData() {
    let agora = new Date();

    document.getElementById("data").innerHTML =
        agora.toLocaleString("pt-BR");
}

// Contador de cliques
let contador = 0;

function contarCliques() {
    contador++;

    document.getElementById("contador").innerHTML =
        "Cliques: " + contador;
}
