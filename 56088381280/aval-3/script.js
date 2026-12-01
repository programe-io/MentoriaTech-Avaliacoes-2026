
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", async (evento) => {

    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    if (!nome || !Number.isFinite(peso) ||
        !Number.isFinite(altura) || peso <= 0 || altura <= 0) {

        alert("Digite todas as informações corretamente!");
        return;
    }

    try {

        const resposta = await fetch("/resultado", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                nome: nome,
                peso: peso,
                altura: altura
            })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.erro);
        }

        document.getElementById("nomeResultado").textContent =
            "Paciente: " + dados.nome;

        document.getElementById("valorIMC").textContent =
            dados.imc;

        document.getElementById("situacao").textContent =
            dados.situacao;

        document.getElementById("resultado").hidden = false;

    } catch (erro) {

        alert(erro.message || "Não foi possível calcular o IMC.");

    }

});
