
// CALCULADORA EM JAVASCRIPT

function somar(a, b) {
    return a + b;
}

function subtrair(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    if (b === 0) {
        return "Não é possível dividir por zero!";
    }

    return a / b;
}

// TESTANDO A CALCULADORA

console.log("Soma: " + somar(10, 5));

console.log("Subtração: " + subtrair(10, 5));

console.log("Multiplicação: " + multiplicar(10, 5));

console.log("Divisão: " + dividir(10, 5));
