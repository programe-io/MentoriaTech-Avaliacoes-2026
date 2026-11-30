const canvas = document.getElementById('jogo');
const ctx = canvas.getContext('2d');

// Ajustar tamanho para mobile
function ajustarTela() {
    if(window.innerWidth < 800) {
            canvas.width = window.innerWidth - 20;
                    canvas.height = window.innerHeight - 180;
                        } else {
                                canvas.width = 800;
                                        canvas.height = 500;
                                            }
                                            }
                                            ajustarTela();
                                            window.addEventListener('resize', ajustarTela);

                                            // Raquete do jogador
                                            let jogadorY = canvas.height / 2 - 50;
                                            const jogadorAltura = 100;
                                            const jogadorLargura = 15;

                                            // Raquete do computador
                                            let pcY = canvas.height / 2 - 50;
                                            const pcAltura = 100;
                                            const pcLargura = 15;

                                            // Bola
                                            let bolaX = canvas.width / 2;
                                            let bolaY = canvas.height / 2;
                                            let bolaRaio = 10;
                                            let velX = 5;
                                            let velY = 3;

                                            // Placar
                                            let pontosJogador = 0;
                                            let pontosPC = 0;

                                            // 🖥️ Teclado (PC)
                                            document.addEventListener('keydown', (e) => {
                                                if(e.key === 'w' && jogadorY > 0) jogadorY -= 30;
                                                    if(e.key === 's' && jogadorY < canvas.height - jogadorAltura) jogadorY += 30;
                                                    });

                                                    // 📱 Toque / Arraste (Mobile)
                                                    canvas.addEventListener('touchmove', (e) => {
                                                        e.preventDefault();
                                                            const toqueY = e.touches[0].clientY - canvas.getBoundingClientRect().top;
                                                                jogadorY = toqueY - jogadorAltura / 2;
                                                                    
                                                                        // Limites
                                                                            if(jogadorY < 0) jogadorY = 0;
                                                                                if(jogadorY > canvas.height - jogadorAltura) jogadorY = canvas.height - jogadorAltura;
                                                                                });

                                                                                function desenhar() {
                                                                                    ctx.clearRect(0, 0, canvas.width, canvas.height);

                                                                                        // Linha do meio
                                                                                            ctx.setLineDash([15, 15]);
                                                                                                ctx.beginPath();
                                                                                                    ctx.moveTo(canvas.width / 2, 0);
                                                                                                        ctx.lineTo(canvas.width / 2, canvas.height);
                                                                                                            ctx.strokeStyle = 'white';
                                                                                                                ctx.stroke();
                                                                                                                    ctx.setLineDash([]);

                                                                                                                        // Raquete jogador (verde)
                                                                                                                            ctx.fillStyle = '#00ff00';
                                                                                                                                ctx.fillRect(20, jogadorY, jogadorLargura, jogadorAltura);

                                                                                                                                    // Raquete pc (vermelha)
                                                                                                                                        ctx.fillStyle = '#ff0000';
                                                                                                                                            ctx.fillRect(canvas.width - 35, pcY, pcLargura, pcAltura);

                                                                                                                                                // Bola
                                                                                                                                                    ctx.beginPath();
                                                                                                                                                        ctx.arc(bolaX, bolaY, bolaRaio, 0, Math.PI * 2);
                                                                                                                                                            ctx.fillStyle = '#ffffff';
                                                                                                                                                                ctx.fill();
                                                                                                                                                                }

                                                                                                                                                                function atualizar() {
                                                                                                                                                                    bolaX += velX;
                                                                                                                                                                        bolaY += velY;

                                                                                                                                                                            // Colisão cima e baixo
                                                                                                                                                                                if(bolaY < bolaRaio || bolaY > canvas.height - bolaRaio) {
                                                                                                                                                                                        velY *= -1;
                                                                                                                                                                                            }

                                                                                                                                                                                                // Colisão com raquete do jogador
                                                                                                                                                                                                    if(bolaX < 35 && bolaY > jogadorY && bolaY < jogadorY + jogadorAltura) {
                                                                                                                                                                                                            velX *= -1;
                                                                                                                                                                                                                }

                                                                                                                                                                                                                    // Colisão com raquete do pc
                                                                                                                                                                                                                        if(bolaX > canvas.width - 35 && bolaY > pcY && bolaY < pcY + pcAltura) {
                                                                                                                                                                                                                                velX *= -1;
                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                        // IA do computador
                                                                                                                                                                                                                                            if(pcY + pcAltura / 2 < bolaY) pcY += 4;
                                                                                                                                                                                                                                                if(pcY + pcAltura / 2 > bolaY) pcY -= 4;

                                                                                                                                                                                                                                                    // Pontos
                                                                                                                                                                                                                                                        if(bolaX < 0) {
                                                                                                                                                                                                                                                                pontosPC++;
                                                                                                                                                                                                                                                                        reiniciarBola();
                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                if(bolaX > canvas.width) {
                                                                                                                                                                                                                                                                                        pontosJogador++;
                                                                                                                                                                                                                                                                                                reiniciarBola();
                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                        document.getElementById('placar').textContent = `Você: ${pontosJogador} | Computador: ${pontosPC}`;
                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                        function reiniciarBola() {
                                                                                                                                                                                                                                                                                                            bolaX = canvas.width / 2;
                                                                                                                                                                                                                                                                                                                bolaY = canvas.height / 2;
                                                                                                                                                                                                                                                                                                                    velX *= -1;
                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                    function loop() {
                                                                                                                                                                                                                                                                                                                        desenhar();
                                                                                                                                                                                                                                                                                                                            atualizar();
                                                                                                                                                                                                                                                                                                                                requestAnimationFrame(loop);
                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                loop();
                                                                                                                                                                                                                                                                                                                                