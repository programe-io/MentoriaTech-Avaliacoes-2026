
function cadastrar() {
    let nome = document.getElementById("nome").value;
        let idade = document.getElementById("idade").value;

            if (nome === "" || idade === "") {
                    document.getElementById("resultado").innerHTML =
                            "Preencha todos os campos!";
                                } else {
                                        document.getElementById("resultado").innerHTML =
                                                "Aluno " + nome + " cadastrado com sucesso! Idade: " + idade;
                                                    }
                                                    }
                                                    