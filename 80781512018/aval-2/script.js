
let nivel = 0;

const transformacoes = [
    "Goku Base",
        "Super Saiyajin",
            "Super Saiyajin 2",
                "Super Saiyajin 3",
                    "Super Saiyajin Blue",
                        "Instinto Superior"
                        ];

                        const poderes = [
                            "Nível de poder: 5.000",
                                "Nível de poder: 150 milhões",
                                    "Nível de poder: 300 milhões",
                                        "Nível de poder: 1,2 bilhão",
                                            "Nível de poder: 10 trilhões",
                                                "Nível de poder: Desconhecido"
                                                ];

                                                function transformar() {

                                                    nivel++;

                                                        if (nivel >= transformacoes.length) {
                                                                nivel = 0;
                                                                    }

                                                                        document.getElementById("transformacao").innerText =
                                                                                transformacoes[nivel];

                                                                                    document.getElementById("poder").innerText =
                                                                                            poderes[nivel];

                                                                                            }
                                                                                            