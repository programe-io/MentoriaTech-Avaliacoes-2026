
// ELEMENTOS DA TELEVISÃO
let ligada = false;
let canalAtual = 1;
let volume = 20;

// LIGAR E DESLIGAR A TV
function ligarDesligar() {
    ligada = !ligada;

        let tela = document.getElementById("tela");
            let status = document.getElementById("status");

                if (ligada) {
                        tela.innerHTML = "📺 TV ligada";
                                status.innerHTML = "Televisão ligada";
                                    } else {
                                            tela.innerHTML = "TV DESLIGADA";
                                                    status.innerHTML = "Televisão desligada";
                                                        }
                                                        }

                                                        // TROCAR DE CANAL
                                                        function trocarCanal(numero) {
                                                            if (!ligada) {
                                                                    alert("Ligue a televisão primeiro!");
                                                                            return;
                                                                                }

                                                                                    canalAtual = numero;

                                                                                        document.getElementById("tela").innerHTML =
                                                                                                "Canal " + canalAtual;

                                                                                                    document.getElementById("canal").innerHTML =
                                                                                                            "Canal atual: " + canalAtual;
                                                                                                            }

                                                                                                            // AUMENTAR VOLUME
                                                                                                            function aumentarVolume() {
                                                                                                                if (!ligada) return;

                                                                                                                    if (volume < 100) {
                                                                                                                            volume += 10;
                                                                                                                                }

                                                                                                                                    atualizarVolume();
                                                                                                                                    }

                                                                                                                                    // DIMINUIR VOLUME
                                                                                                                                    function diminuirVolume() {
                                                                                                                                        if (!ligada) return;

                                                                                                                                            if (volume > 0) {
                                                                                                                                                    volume -= 10;
                                                                                                                                                        }

                                                                                                                                                            atualizarVolume();
                                                                                                                                                            }

                                                                                                                                                            // ATUALIZAR VOLUME
                                                                                                                                                            function atualizarVolume() {
                                                                                                                                                                document.getElementById("volume").innerHTML =
                                                                                                                                                                        "Volume: " + volume + "%";
                                                                                                                                                                        }
                                                                                                                                                                        