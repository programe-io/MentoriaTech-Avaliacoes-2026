function calcularIMC() {

    // Receber os dados do paciente
    let nome = document.getElementById("nome").value.trim();

    let peso = Number(document.getElementById("peso").value);

    let altura = Number(document.getElementById("altura").value);

    // Verificar se os campos foram preenchidos
    if (
        nome === "" ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Calcular o IMC
    let imc = peso / (altura * altura);

    // Mostrar o resultado
    let resultado = document.getElementById("resultado");

    resultado.style.display = "block";

    // Exibir as informações
    let nomeSeguro = nome.replace(/[&<>"']/g, function(letra) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[letra];
    });

    resultado.innerHTML = `
        <h3>Resultado do Paciente</h3>

        <p><strong>Nome:</strong> ${nomeSeguro}</p>

        <p><strong>Peso:</strong> ${peso} kg</p>

        <p><strong>Altura:</strong> ${altura} m</p>

        <hr>

        <h2>IMC: ${imc.toFixed(2)}</h2>

        <h4>Informações sobre o IMC</h4>

        <p><strong>Fórmula:</strong></p>

        <p>Peso / (Altura × Altura)</p>

        <p><strong>Cálculo:</strong></p>

        <p>${peso} / (${altura} × ${altura})</p>

        <p><strong>Resultado:</strong> ${imc.toFixed(2)}</p>

        <p>O IMC é um indicador de triagem,
        não um diagnóstico de saúde.</p>

        <p>Para crianças e adolescentes,
        a interpretação considera idade e sexo.</p>
    `;

}

	
Quer receber notificações de mensagens?
O Gmail precisa de permissão para enviar notificações. Para ativá-las, clique em Continuar e em Permitir quando o navegador solicitar. Você pode mudar a quantidade de notificações recebidas nas configurações de conversa e do Gmail.