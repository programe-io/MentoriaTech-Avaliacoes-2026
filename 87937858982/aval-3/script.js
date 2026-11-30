
function calcular() {

    let valor = Number(
            document.getElementById("valor").value
                );

                    let parcelas = Number(
                            document.getElementById("parcelas").value
                                );

                                    let juros = Number(
                                            document.getElementById("juros").value
                                                ) / 100;

                                                    let resultado = document.getElementById("resultado");

                                                        if (
                                                                valor <= 0 ||
                                                                        parcelas <= 0 ||
                                                                                juros < 0 ||
                                                                                        !Number.isFinite(valor) ||
                                                                                                !Number.isInteger(parcelas) ||
                                                                                                        !Number.isFinite(juros)
                                                                                                            ) {
                                                                                                                    resultado.innerHTML =
                                                                                                                                "Preencha todos os campos corretamente.";
                                                                                                                                        return;
                                                                                                                                            }

                                                                                                                                                let prestacao;

                                                                                                                                                    if (juros === 0) {
                                                                                                                                                            prestacao = valor / parcelas;
                                                                                                                                                                } else {
                                                                                                                                                                        prestacao =
                                                                                                                                                                                    valor * juros /
                                                                                                                                                                                                (1 - Math.pow(1 + juros, -parcelas));
                                                                                                                                                                                                    }

                                                                                                                                                                                                        let total = prestacao * parcelas;

                                                                                                                                                                                                            resultado.innerHTML =
                                                                                                                                                                                                                    "Valor da parcela: R$ " +
                                                                                                                                                                                                                            prestacao.toFixed(2) +
                                                                                                                                                                                                                                    "<br>Valor total: R$ " +
                                                                                                                                                                                                                                            total.toFixed(2);
                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                            