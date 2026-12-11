const form = document.querySelector("#form-anamnese");
const inputNome = document.querySelector("#nome");
const inputPeso = document.querySelector("#peso");
const inputAltura = document.querySelector("#altura");
const tabelaPessoas = document.querySelector("#tabela-pessoas");

// Lista que armazena os registros cadastrados
const pessoas = [];

// 2. Funções de Negócio (idênticas às mostradas no vídeo)
function calcularImc(peso, altura) {
    return peso / (altura * altura);
}

function classificarImc(imc) {
    if (imc < 18.5) return { texto: "Abaixo do peso", classe: "abaixo" };
    if (imc < 25) return { texto: "Peso normal", classe: "normal" };
    if (imc < 30) return { texto: "Sobrepeso", classe: "sobrepeso" };
    if (imc < 35) return { texto: "Obesidade grau I", classe: "obesidade" };
    if (imc < 40) return { texto: "Obesidade grau II", classe: "obesidade" };
    return { texto: "Obesidade grau III", classe: "obesidade" };
}
/* Fim das funções de negócio */

// 3. Renderização da tabela na tela
function render() {
    tabelaPessoas.innerHTML = "";

    pessoas.forEach((pessoa, index) => {
        const imc = calcularImc(pessoa.peso, pessoa.altura);
        const classificacao = classificarImc(imc);

        tabelaPessoas.innerHTML += `
            <tr>
                <td>${pessoa.nome}</td>
                <td>${pessoa.peso} kg</td>
                <td>${pessoa.altura} m</td>
                <td>${imc.toFixed(2)}</td>
                <td class="${classificacao.classe}">${classificacao.texto}</td>
                <td>
                    <button type="button" onclick="removerPessoa(${index})">Excluir</button>
                </td>
            </tr>
  `;
    });
}

// 4. Remover um registro da lista
function removerPessoa(index) {
    pessoas.splice(index, 1);
    render();
}

// 5. Captura do envio do formulário
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const novaPessoa = {
        nome: inputNome.value,
        peso: Number(inputPeso.value),
        altura: Number(inputAltura.value)
    };

    pessoas.push(novaPessoa);
    form.reset();
    render();
});