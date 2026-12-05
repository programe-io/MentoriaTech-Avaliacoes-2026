// jogo.js - Jogo de Adivinhação

// Número secreto de 1 a 10
let numeroSecreto = Math.floor(Math.random() * 10) + 1;
let tentativas = 0;
let pontos = 100;

const input = document.getElementById("palpite");
const botao = document.getElementById("btnTentar");
const mensagem = document.getElementById("mensagem");
const tentativasTexto = document.getElementById("tentativas");
const pontosTexto = document.getElementById("pontos");

botao.addEventListener("click", function() {
    let palpite = Number(input.value);

        if (!palpite || palpite < 1 || palpite > 10) {
                mensagem.textContent = "⚠️ Digita um número de 1 a 10!";
                        mensagem.style.color = "orange";
                                return;
                                    }

                                        tentativas++;
                                            tentativasTexto.textContent = "Tentativas: " + tentativas;

                                                if (palpite === numeroSecreto) {
                                                        mensagem.textContent = "🎉 ACERTOU! O número era " + numeroSecreto + "!";
                                                                mensagem.style.color = "#22c55e";
                                                                        pontosTexto.textContent = "Pontos: "