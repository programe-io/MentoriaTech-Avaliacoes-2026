// 1. Função que mostra uma mensagem
function dizerOla() {
    alert("👋 Olá! Tudo bem com você?");
    }

    // 2. Função que muda um texto na página
    function mudarTexto() {
        const paragrafo = document.getElementById("meuTexto");
            paragrafo.textContent = "✅ O texto mudou! Funcionou!";
                paragrafo.style.color = "blue";
                }

                // 3. Função que soma dois números
                function somarNumeros() {
                    const n1 = Number(document.getElementById("num1").value);
                        const n2 = Number(document.getElementById("num2").value);
                            const resultado = n1 + n2;
                                document.getElementById("resultado").textContent = "Resultado: " + resultado;
                                }
                                