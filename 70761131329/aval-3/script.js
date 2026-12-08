
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

        const nome = document.getElementById("nome").value;
            const idade = Number(document.getElementById("idade").value);
                const peso = Number(document.getElementById("peso").value);
                    const altura = Number(document.getElementById("altura").value);

                        if (idade <= 0 || peso <= 0 || altura <= 0) {
                                alert("Preencha os dados corretamente!");
                                        return;
                                            }

                                                const imc = peso / (altura * altura);

                                                    document.getElementById("resultado").innerHTML =
                                                            "Paciente: " + nome +
                                                                    "<br>IMC calculado: " + imc.toFixed(2);

                                                                        const linha = document.createElement("tr");

                                                                            linha.innerHTML = `
                                                                                    <td>${nome}</td>
                                                                                            <td>${idade}</td>
                                                                                                    <td>${imc.toFixed(2)}</td>
                                                                                                        `;

                                                                                                            document.getElementById("lista").appendChild(linha);

                                                                                                                formulario.reset();
                                                                                                                });
                                                                                                                