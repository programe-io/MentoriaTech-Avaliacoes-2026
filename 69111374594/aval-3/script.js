
let tamanho = 18;

document.getElementById("aumentar").onclick = function() {
    tamanho += 2;
    document.body.style.fontSize = tamanho + "px";
};

document.getElementById("diminuir").onclick = function() {
    if (tamanho > 12) {
        tamanho -= 2;
        document.body.style.fontSize = tamanho + "px";
    }
};

document.getElementById("contraste").onclick = function() {
    document.body.classList.toggle("alto-contraste");
};
