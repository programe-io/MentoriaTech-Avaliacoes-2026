// 1. Mensagem de boas-vindas
function boasVindas() {
    alert("👋 Bem-vindo ao meu site!");
    }

    // 2. Muda o texto na tela
    function mudarTexto() {
        const paragrafo = document.getElementById("mensagem");
            paragrafo.textContent = "✅ O texto mudou!";
                paragrafo.style.color = "green";
                }

                // 3. Calcula dois números
                function somar() {
                    const num1 = parseFloat(document.getElementById("n1").value);
                        const num2 = parseFloat(document.getElementById("n2").value);
                            const resultado = num1 + num2;
                                document.getElementById("resultado").textContent = "Resultado: " + resultado;
                                }
                                