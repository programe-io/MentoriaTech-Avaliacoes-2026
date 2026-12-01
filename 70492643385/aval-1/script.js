
let roupas = [];

function adicionarRoupa() {
    const nome = document.getElementById("nome").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const preco = Number(document.getElementById("preco").value);

    if (nome.trim() === "" || quantidade <= 0 || preco <= 0) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    roupas.push({
        nome: nome,
        quantidade: quantidade,
        preco: preco
    });

    document.getElementById("nome").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("preco").value = "";

    mostrarRoupas();
}

function mostrarRoupas() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    roupas.forEach((roupa, index) => {
        lista.innerHTML += `
            <tr>
                <td>${roupa.nome}</td>
                <td>${roupa.quantidade}</td>
                <td>R$ ${roupa.preco.toFixed(2)}</td>
                <td>
                    <button class="excluir" onclick="excluirRoupa(${index})">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });
}

function excluirRoupa(index) {
    roupas.splice(index, 1);
    mostrarRoupas();
}
