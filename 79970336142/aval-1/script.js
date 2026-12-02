
const API_URL = "http://localhost:3000/api/avaliacoes";

// Enviar avaliação
async function enviarAvaliacao() {

    const avaliacao = {
        mentor: document.getElementById("mentor").value,
        mentorado: document.getElementById("mentorado").value,
        data: document.getElementById("data").value,
        nota: document.getElementById("nota").value,
        desempenho: document.getElementById("desempenho").value,
        positivos: document.getElementById("positivos").value,
        melhorias: document.getElementById("melhorias").value,
        comentarios: document.getElementById("comentarios").value
    };

    // Validar campos obrigatórios
    if (
        !avaliacao.mentor ||
        !avaliacao.mentorado ||
        !avaliacao.data ||
        !avaliacao.nota
    ) {
        alert("Por favor, preencha todos os campos obrigatórios!");
        return;
    }

    try {
        const resposta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(avaliacao)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.erro || "Erro ao enviar avaliação.");
        }

        alert("Avaliação enviada com sucesso!");

        document.getElementById("avaliacao").reset();

    } catch (erro) {
        console.error("Erro:", erro);
        alert("Não foi possível enviar a avaliação. Verifique o servidor HTTP.");
    }
}

// Consultar avaliações
async function consultarAvaliacoes() {
    try {
        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error("Erro ao consultar avaliações.");
        }

        const dados = await resposta.json();

        console.log("Avaliações cadastradas:", dados);

        return dados;

    } catch (erro) {
        console.error("Erro:", erro);
        return [];
    }
}
