
// 1. ESTRUTURA CONDICIONAL
function verificarNota() {

    let nota = Number(document.getElementById("nota").value);
    let resultado = document.getElementById("resultado1");

    if (document.getElementById("nota").value === "" ||
        nota < 0 || nota > 10) {

        resultado.innerHTML = "Digite uma nota entre 0 e 10!";

    } else if (nota >= 7) {

        resultado.innerHTML = "Aluno aprovado!";

    } else {

        resultado.innerHTML = "Aluno reprovado!";
    }
}


// 2. ESTRUTURA DE REPETIÇÃO
function contarNumeros() {

    let numero = Number(document.getElementById("numero").value);
    let resultado = document.getElementById("resultado2");

    resultado.innerHTML = "";

    if (document.getElementById("numero").value === "" ||
        !Number.isInteger(numero) || numero < 1 || numero > 20) {

        resultado.innerHTML = "Digite um número inteiro entre 1 e 20!";
        return;
    }

    for (let i = 1; i <= numero; i++) {

        resultado.innerHTML += "Número: " + i + "<br>";

    }
}


// 3. TRATAMENTO DE EXCEÇÕES
function verificarIdade() {

    let idade = Number(document.getElementById("idade").value);
    let resultado = document.getElementById("resultado3");

    try {

        if (document.getElementById("idade").value === "" ||
            !Number.isInteger(idade) || idade < 0) {

            throw new Error("Digite uma idade válida!");
        }

        if (idade >= 18) {

            resultado.innerHTML = "Maior de idade!";

        } else {

            resultado.innerHTML = "Menor de idade!";
        }

    } catch (erro) {

        resultado.innerHTML = "Erro: " + erro.message;

    } finally {

        console.log("Verificação finalizada!");

    }
}
