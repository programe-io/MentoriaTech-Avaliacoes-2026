
function enviar() {
    let nome = document.getElementById("nome").value;
        let idade = document.getElementById("idade").value;
            let telefone = document.getElementById("telefone").value;
                let historico = document.getElementById("historico").value;
                    let alergias = document.getElementById("alergias").value;

                        if (!nome || !idade || !telefone) {
                                alert("Preencha os campos obrigatórios!");
                                        return;
                                            }

                                                document.getElementById("resultado").innerHTML =
                                                        "<h3>Ficha cadastrada!</h3>" +
                                                                "<p>Nome: " + nome + "</p>" +
                                                                        "<p>Idade: " + idade + "</p>" +
                                                                                "<p>Telefone: " + telefone + "</p>" +
                                                                                        "<p>Histórico: " + historico + "</p>" +
                                                                                                "<p>Alergias: " + alergias + "</p>";
                                                                                                }
                                                                                                