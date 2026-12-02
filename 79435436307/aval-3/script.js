const area = document.getElementById("area");

function criarQuadrado() {
    const quad = document.createElement("div");
    quad.style.width = "30px";
    quad.style.height = "30px";
    quad.style.background = "red";
    quad.style.position = "absolute";
    quad.style.left = Math.random() * 270 + "px";
    quad.style.top = Math.random() * 270 + "px";

    quad.onclick = () => {
        quad.remove();
        criarQuadrado();
    };

    area.appendChild(quad);
}

criarQuadrado();