function mostrarDados() {
    let nome = document.getElementById("nome").value;
    let idade = Number(document.getElementById("idade").value);
    let altura = Number(document.getElementById("altura").value);

    const resultado = document.getElementById("resultado");

    if (nome.trim() === "" || idade <= 0 || altura <= 0) {
        resultado.textContent = "Preencha todos os campos corretamente!";
        return;
    }

    let aprovado = idade >= 18;

    resultado.innerHTML = `
        <h3>Dados do usuário</h3>
        <p>Nome: ${nome}</p>
        <p>Idade: ${idade} anos</p>
        <p>Altura: ${altura} m</p>
        <p>Maior de idade: ${aprovado ? "Sim" : "Não"}</p>
    `;

    console.log(`Nome: ${nome}`);
    console.log(`Idade: ${idade}`);
    console.log(`Altura: ${altura}`);
    console.log(`Maior de idade: ${aprovado}`);
}