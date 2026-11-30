const infoPersonagens = {
        henry: {
                texto: "Henry Hart é um garoto comum que consegue o emprego dos sonhos: ser o ajudante do Capitão Man! Como Kid Danger, ele usa uma máscara e vive aventuras incríveis em Swellview. É engraçado, corajoso e sempre acaba se metendo em confusões! 🦸‍♂️⚡"
                    },
                        capitao: {
                                texto: "O Capitão Man é o protetor de Swellview! Tem superforça e é invulnerável, mas às vezes é meio atrapalhado. Ele precisa de Henry para completar as missões e salvar a cidade dos vilões. Juntos, eles são imbatíveis! 🛡️🦸"
                                    },
                                        chapa: {
                                                texto: "Charlotte é a melhor amiga de Henry e sabe seu segredo! Ela é super inteligente, prática e sempre tem um plano. É a pessoa mais sensata do grupo e ajuda a resolver os problemas quando tudo dá errado. 🧠✨"
                                                    },
                                                        piper: {
                                                                texto: "Piper é a irmã mais nova de Henry. Ela é esperta, um pouco mandona e sempre quer descobrir o que o irmão esconde. Mesmo brigando com ele às vezes, no fundo torce muito pelo Kid Danger! 😄💪"
                                                                    }
                                                                    };

                                                                    function mostrarInfo(personagem) {
                                                                        document.getElementById('texto-historia').textContent = infoPersonagens[personagem].texto;
                                                                        }

                                                                        function mudarTema() {
                                                                            document.body.classList.toggle('escuro');
                                                                            }

                                                                            
}