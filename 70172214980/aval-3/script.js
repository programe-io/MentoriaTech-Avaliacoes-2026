const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
        output: process.stdout
        });

        rl.question("Digite o nome do paciente: ", (nome) => {
            rl.question("Digite o peso (kg): ", (peso) => {
                    rl.question("Digite a altura (m): ", (altura) => {

                                peso = Number(peso);
                                            altura = Number(altura);

                                                        if (peso <= 0 || altura <= 0 || !Number.isFinite(peso) || !Number.isFinite(altura)) {
                                                                        console.log("Digite valores válidos!");
                                                                                        rl.close();
                                                                                                        return;
                                                                                                                    }

                                                                                                                                const imc = peso / (altura * altura);

                                                                                                                                            console.log("\n===== RESULTADO DO IMC =====");
                                                                                                                                                        console.log("Paciente: " + nome);
                                                                                                                                                                    console.log("Peso: " + peso + " kg");
                                                                                                                                                                                console.log("Altura: " + altura + " m");
                                                                                                                                                                                            console.log("IMC: " + imc.toFixed(2));

                                                                                                                                                                                                        console.log("\nInformações:");
                                                                                                                                                                                                                    console.log("O IMC é calculado dividindo o peso pela altura ao quadrado.");
                                                                                                                                                                                                                                console.log("Para interpretar o resultado, é necessário considerar a idade e outros fatores.");

                                                                                                                                                                                                                                            rl.close();
                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                        });