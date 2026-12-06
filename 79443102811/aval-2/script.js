
let titulo = "História da Internet";

let ano = 1969;
let origem = "ARPANET";

let curiosidades = [
    "A Internet surgiu a partir de pesquisas nos Estados Unidos.",
        "A ARPANET foi uma precursora da Internet.",
            "A Internet permite conectar pessoas do mundo inteiro.",
                "Atualmente, é utilizada para estudar, trabalhar e pesquisar."
                ];

                console.log(titulo);
                console.log("Ano importante:", ano);
                console.log("Origem:", origem);

                console.log("Curiosidades sobre a Internet:");

                for (let i = 0; i < curiosidades.length; i++) {
                    console.log((i + 1) + " - " + curiosidades[i]);
                    }
                    