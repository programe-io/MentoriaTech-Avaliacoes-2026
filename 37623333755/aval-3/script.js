
const times = [
    { nome: "Flamengo", pontos: 30, jogos: 14, vitorias: 9 },
    { nome: "Palmeiras", pontos: 28, jogos: 14, vitorias: 8 },
    { nome: "Corinthians", pontos: 25, jogos: 14, vitorias: 7 },
    { nome: "São Paulo", pontos: 23, jogos: 14, vitorias: 6 },
    { nome: "Grêmio", pontos: 20, jogos: 14, vitorias: 5 },
    { nome: "Santos", pontos: 18, jogos: 14, vitorias: 4 }
];

function mostrarClassificacao() {

    const tabela = document.getElementById("tabela-times");

    tabela.innerHTML = "";

    times.sort((a, b) => b.pontos - a.pontos);

    times.forEach((time, indice) => {

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${indice + 1}º</td>
            <td>${time.nome}</td>
            <td>${time.pontos}</td>
            <td>${time.jogos}</td>
            <td>${time.vitorias}</td>
        `;

        tabela.appendChild(linha);
    });
}

mostrarClassificacao();
