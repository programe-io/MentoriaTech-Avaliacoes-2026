const infoPersonagens = {
        shoyo: {
                texto: "Shoyo Hinata é um garoto baixinho com um sonho enorme: ser como a 'Pequena Gigante' e levar o Karasuno ao topo! Ele não é alto, mas salta como ninguém e tem uma energia que contagia todo mundo. Seu salto e velocidade são suas maiores armas! 🏐🔥"
                    },
                        tobio: {
                                texto: "Tobio Kageyama é o levantador prodígio! Ele é incrivelmente talentoso e visionário em quadra, mas às vezes é meio teimoso. Junto com Hinata, forma a dupla mais improvável e incrível do Karasuno — o ataque rápido deles é impossível de defender! 👑🏐"
                                    },
                                        daichi: {
                                                texto: "Daichi Sawamura é o capitão do time. Sério, firme e sempre confiável. Quando o time está perdendo a cabeça, é ele que traz calma de volta. Defende tudo e é o coração da equipe. Sempre diz: 'Não pense que vamos perder!' 🛡️🦅"
                                                    },
                                                        tsukishima: {
                                                                texto: "Kei Tsukishima é o mais alto do time e muito inteligente. Às vezes parece desinteressado, mas quando entra em ação, bloqueia tudo que vem na sua direção. Calmo e calculista, ele é a muralha do Karasuno! 🗻🧱"
                                                                    }
                                                                    };

                                                                    function mostrarInfo(personagem) {
                                                                        document.getElementById('texto-historia').textContent = infoPersonagens[personagem].texto;
                                                                        }

                                                                        function mudarTema() {
                                                                            document.body.classList.toggle('escuro');
                                                                            }
                                                                            
}