function planeta(nome) {

    const dados = {
        Terra: "A Terra é o planeta onde vivemos.",
        Marte: "Marte é conhecido como planeta vermelho.",
        Júpiter: "Júpiter é o maior planeta do Sistema Solar.",
        Saturno: "Saturno é famoso por seus grandes anéis."
    };

    document.getElementById("nome").innerText = nome;

    document.getElementById("descricao").innerText =
        dados[nome];
}