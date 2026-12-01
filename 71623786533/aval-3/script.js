
function mostrarReceita(nome) {

    const receitas = {
        "Bolo de Chocolate":
            "Ingredientes: farinha, açúcar, chocolate, ovos, leite e fermento. Misture os ingredientes e asse até ficar pronto.",

        "Cupcake":
            "Ingredientes: farinha, açúcar, ovos, leite e fermento. Prepare a massa, coloque em forminhas e asse.",

        "Doces Especiais":
            "Use sua criatividade! Você pode preparar brigadeiros, beijinhos e outros doces deliciosos."
    };

    alert(receitas[nome]);
}

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;

    alert("Obrigada pela mensagem, " + nome + "! 🍰");

    formulario.reset();
});
