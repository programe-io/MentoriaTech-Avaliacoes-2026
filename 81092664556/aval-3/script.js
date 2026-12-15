function cadrastrar() {
    let nome = document.getElementById("nome").value;
    let email = Document.getElementById("email").value;
    let curso = document.getElementById("curso").value
    let resultado = document.getElementById("resultado")
    if (nome ==="" || email ==="" || curso ===""){
        resultado.style.color ="red";
        resultado.innerHTML = "preencha todos os campos!";
    } else {
        resultado.style.color = "green";
        resultado.innerHTML =
            "cadrastro realizado com sucesso! bem-vindo, " + nome +"!";
    }
}