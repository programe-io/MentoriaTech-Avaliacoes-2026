
// =====================================
// MY LITTLE WORMS
// FRIENDSHIP IS SURVIVAL
// SYSTEM ARCHIVE
// =====================================


// ABRIR E FECHAR ARQUIVOS

function openFile(id) {

    const file = document.getElementById(id);

        if (!file) return;

            if (file.style.display === "block") {

                    file.style.display = "none";

                        } else {

                                file.style.display = "block";

                                    }
                                    }


                                    // MENSAGEM SECRETA

                                    let secretOpened = false;

                                    function secretMessage() {

                                        const secret = document.getElementById("secret");

                                            if (!secret || secretOpened) return;

                                                secretOpened = true;

                                                    secret.style.display = "block";

                                                        secret.innerHTML = `
                                                                <span style="color:#b74769">
                                                                        SOMETHING IS WRONG...
                                                                                </span>

                                                                                        <br><br>

                                                                                                You thought this was just
                                                                                                        another happy little world?

                                                                                                                <br><br>

                                                                                                                        Maybe you should look a little
                                                                                                                                closer.

                                                                                                                                        <br><br>

                                                                                                                                                <span style="color:#a52e55">
                                                                                                                                                        FRIENDSHIP IS SURVIVAL.
                                                                                                                                                                </span>

                                                                                                                                                                        <br><br>

                                                                                                                                                                                <span style="font-size:11px">
                                                                                                                                                                                        FILE STATUS: CORRUPTED
                                                                                                                                                                                                </span>
                                                                                                                                                                                                    `;

                                                                                                                                                                                                        document.body.style.background = "#21151e";
                                                                                                                                                                                                            document.body.style.color = "#e2c2d2";

                                                                                                                                                                                                            }


                                                                                                                                                                                                            // EFEITO DE FALHA NA TELA

                                                                                                                                                                                                            function screenGlitch() {

                                                                                                                                                                                                                document.body.classList.add("glitch");

                                                                                                                                                                                                                    setTimeout(() => {

                                                                                                                                                                                                                            document.body.classList.remove("glitch");

                                                                                                                                                                                                                                }, 250);

                                                                                                                                                                                                                                }


                                                                                                                                                                                                                                // MENSAGENS ALEATÓRIAS

                                                                                                                                                                                                                                const messages = [

                                                                                                                                                                                                                                    "EVERYTHING IS FINE! ♡",

                                                                                                                                                                                                                                        "DON'T WORRY, LITTLE FRIEND!",

                                                                                                                                                                                                                                            "WHY ARE YOU STILL HERE?",

                                                                                                                                                                                                                                                "SOMETHING IS WATCHING YOU.",

                                                                                                                                                                                                                                                    "PLEASE KEEP SMILING.",

                                                                                                                                                                                                                                                        "THIS IS NOT A HAPPY PLACE."

                                                                                                                                                                                                                                                        ];

                                                                                                                                                                                                                                                        function randomMessage() {

                                                                                                                                                                                                                                                            const random = Math.floor(
                                                                                                                                                                                                                                                                    Math.random() * messages.length
                                                                                                                                                                                                                                                                        );

                                                                                                                                                                                                                                                                            console.log(messages[random]);

                                                                                                                                                                                                                                                                            }


                                                                                                                                                                                                                                                                            // SISTEMA DE SURPRESA

                                                                                                                                                                                                                                                                            function surprise() {

                                                                                                                                                                                                                                                                                const horror = document.querySelector(".horror");

                                                                                                                                                                                                                                                                                    if (!horror) return;

                                                                                                                                                                                                                                                                                        horror.innerHTML = `
                                                                                                                                                                                                                                                                                                <h2>ERROR 404</h2>

                                                                                                                                                                                                                                                                                                        <p>
                                                                                                                                                                                                                                                                                                                THE HAPPY WORLD IS GONE.
                                                                                                                                                                                                                                                                                                                        <br><br>

                                                                                                                                                                                                                                                                                                                                YOU SHOULD HAVE LEFT.
                                                                                                                                                                                                                                                                                                                                        <br><br>

                                                                                                                                                                                                                                                                                                                                                CONNECTION UNSTABLE...
                                                                                                                                                                                                                                                                                                                                                        </p>
                                                                                                                                                                                                                                                                                                                                                            `;

                                                                                                                                                                                                                                                                                                                                                                horror.style.borderColor = "#a52e55";

                                                                                                                                                                                                                                                                                                                                                                    horror.style.background = "#080808";

                                                                                                                                                                                                                                                                                                                                                                    }


                                                                                                                                                                                                                                                                                                                                                                    // BOTÃO DE RETORNO

                                                                                                                                                                                                                                                                                                                                                                    function resetWorld() {

                                                                                                                                                                                                                                                                                                                                                                        location.reload();

                                                                                                                                                                                                                                                                                                                                                                        }


                                                                                                                                                                                                                                                                                                                                                                        // RELÓGIO DO SISTEMA

                                                                                                                                                                                                                                                                                                                                                                        function updateClock() {

                                                                                                                                                                                                                                                                                                                                                                            const clock = document.getElementById("clock");

                                                                                                                                                                                                                                                                                                                                                                                if (!clock) return;

                                                                                                                                                                                                                                                                                                                                                                                    clock.textContent =
                                                                                                                                                                                                                                                                                                                                                                                            new Date().toLocaleTimeString("pt-BR");

                                                                                                                                                                                                                                                                                                                                                                                            }


                                                                                                                                                                                                                                                                                                                                                                                            // INICIALIZAÇÃO

                                                                                                                                                                                                                                                                                                                                                                                            console.log("============================");
                                                                                                                                                                                                                                                                                                                                                                                            console.log("MY LITTLE WORMS ARCHIVE");
                                                                                                                                                                                                                                                                                                                                                                                            console.log("SYSTEM INITIALIZED");
                                                                                                                                                                                                                                                                                                                                                                                            console.log("EVERYTHING IS FINE ♡");
                                                                                                                                                                                                                                                                                                                                                                                            console.log("============================");


                                                                                                                                                                                                                                                                                                                                                                                            // EVENTOS AUTOMÁTICOS

                                                                                                                                                                                                                                                                                                                                                                                            setInterval(screenGlitch, 15000);

                                                                                                                                                                                                                                                                                                                                                                                            setInterval(randomMessage, 10000);

                                                                                                                                                                                                                                                                                                                                                                                            setInterval(updateClock, 1000);

                                                                                                                                                                                                                                                                                                                                                                                            