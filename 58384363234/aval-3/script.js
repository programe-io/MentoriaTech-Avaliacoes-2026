
const formulario = document.getElementById("formAnamnese");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

        const nome = document.getElementById("nome").value;
            const idade = document.getElementById("idade").value;
                const telefone = document.getElementById("telefone").value;
                    const nascimento = document.getElementById("nascimento").value;
                        const doenca = document.getElementById("doenca").value;
                            const alergia = document.getElementById("alergia").value;
                                const medicamentos = document.getElementById("medicamentos").value;
                                    const historico = document.getElementById("historico").value;
                                        const queixa = document.getElementById("queixa").value;
                                            const observacoes = document.getElementById("observacoes").value;

                                                document.getElementById("resultado").innerHTML = `
                                                        <h2>Ficha cadastrada</h2>
                                                                <p><strong>Nome:</strong> ${nome}</p>
                                                                        <p><strong>Idade:</strong> ${idade}</p>
                                                                                <p><strong>Telefone:</strong> ${telefone}</p>
                                                                                        <p><strong>Nascimento:</strong> ${nascimento}</p>
                                                                                                <p><strong>Doença:</strong> ${doenca}</p>
                                                                                                        <p><strong>Alergia:</strong> ${alergia}</p>
                                                                                                                <p><strong>Medicamentos:</strong> ${medicamentos}</p>
                                                                                                                        <p><strong>Histórico:</strong> ${historico}</p>
                                                                                                                                <p><strong>Queixa:</strong> ${queixa}</p>
                                                                                                                                        <p><strong>Observações:</strong> ${observacoes}</p>
                                                                                                                                            `;
                                                                                                                                            });
                                                                                                                                            