
function salvar() {

    let nome = document.getElementById("nome").value;
    let idade = document.getElementById("idade").value;
    let problema = document.getElementById("problema").value;

    document.getElementById("resultado").innerHTML =
    "Nome: " + nome +
    "<br>Idade: " + idade +
    "<br>Problema de saúde: " + problema;

}
