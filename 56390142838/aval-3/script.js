
const formulario = document.getElementById("formIMC");

formulario.addEventListener("submit", async function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    if (!nome || peso <= 0 || altura <= 0 ||
        !Number.isFinite(peso) || !Number.isFinite(altura)) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    try {
        const resposta = await fetch("/calcular", {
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
            throw new Error(dados.erro || "Erro ao calcular IMC.");
        }

        document.getElementById("resNome").textContent =
            "Paciente: " + dados.nome;

        document.getElementById("resPeso").textContent =
            "Peso: " + dados.peso + " kg";

        document.getElementById("resAltura").textContent =
            "Altura: " + dados.altura + " m";

        document.getElementById("resIMC").textContent =
            "IMC: " + dados.imc;

        document.getElementById("resClassificacao").textContent =
            "Classificação: " + dados.classificacao;

        document.getElementById("resultado").hidden = false;

    } catch (erro) {
        alert(erro.message);
    }

});
