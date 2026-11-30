
function converter() {

    let celsius = document.getElementById("celsius").value;

    if (celsius === "") {
        alert("Digite uma temperatura!");
        return;
    }

    celsius = Number(celsius);

    let fahrenheit = (celsius * 9/5) + 32;
    let kelvin = celsius + 273.15;

    document.getElementById("fahrenheit").innerHTML =
        "Fahrenheit: " + fahrenheit.toFixed(2) + " °F";

    document.getElementById("kelvin").innerHTML =
        "Kelvin: " + kelvin.toFixed(2) + " K";
}
