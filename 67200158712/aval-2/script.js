
function comprar(produto) {
    alert("Você selecionou: " + produto);
}

function contato() {
    const email = document.querySelector(
        'input[type="email"]'
    );

    if (email.value.trim() === "") {
        alert("Digite seu e-mail!");
    } else {
        alert("Obrigado pelo contato!");
        email.value = "";
    }
}
