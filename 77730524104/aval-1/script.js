const infoPersonagens = {
        optimus: {
                texto: "Optimus Prime é o nobre líder dos Autobots. Ele acredita na liberdade e na bondade. Com sua espada de fogo, luta para proteger a Terra e todos os seres vivos contra a tirania dos Decepticons. 💙🚛"
                    },
                        megatron: {
                                texto: "Megatron é o cruel líder dos Decepticons. Ele quer dominar o universo e obter o poder do Cubo. Foi amigo de Optimus no passado, mas o desejo por poder os separou. ❤️🔥"
                                    },
                                        bumblebee: {
                                                texto: "Bumblebee é pequeno mas muito corajoso! É o mais rápido dos Autobots e se transforma em um carro amarelo. Sempre leal a Optimus e um grande amigo dos humanos. 💛🚗"
                                                    },
                                                        ironhide: {
                                                                texto: "Ironhide é o guerreiro mais experiente e forte. Muito leal a Optimus Prime, é como um pai para os outros Autobots. Ele é duro na queda mas tem um coração enorme! 🖤🛡️"
                                                                    }
                                                                    };

                                                                    function mostrarInfo(personagem) {
                                                                        document.getElementById('texto-historia').textContent = infoPersonagens[personagem].texto;
                                                                        }

                                                                        function mudarTema() {
                                                                            document.body.classList.toggle('escuro');
                                                                            }

                                                                            
}