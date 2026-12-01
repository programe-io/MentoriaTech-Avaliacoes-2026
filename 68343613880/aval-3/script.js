
async function buscarDados() {
    try {
        let resposta = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        let dados = await resposta.json();

        console.log(dados);

    } catch (erro) {
        console.log("Erro:", erro);
    }
}

buscarDados();
