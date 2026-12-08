const questions = [
      {
          question: "Qual é o maior planeta do Sistema Solar?",
              answers: ["Terra", "Marte", "Júpiter", "Saturno"],
                  correct: 2
                    },
                      {
                          question: "Quantos continentes existem?",
                              answers: ["Quatro", "Cinco", "Seis", "Sete"],
                                  correct: 3
                                    },
                                      {
                                          question: "Qual é a capital do Brasil?",
                                              answers: ["São Paulo", "Brasília", "Rio de Janeiro", "Salvador"],
                                                  correct: 1
                                                    },
                                                      {
                                                          question: "Qual é o símbolo químico da água?",
                                                              answers: ["CO2", "O2", "H2O", "NaCl"],
                                                                  correct: 2
                                                                    },
                                                                      {
                                                                          question: "Quem escreveu Dom Casmurro?",
                                                                              answers: [
                                                                                    "Machado de Assis",
                                                                                          "José de Alencar",
                                                                                                "Carlos Drummond",
                                                                                                      "Monteiro Lobato"
                                                                                                          ],
                                                                                                              correct: 0
                                                                                                                },
                                                                                                                  {
                                                                                                                      question: "Qual animal é conhecido como rei da selva?",
                                                                                                                          answers: ["Elefante", "Tigre", "Leão", "Girafa"],
                                                                                                                              correct: 2
                                                                                                                                },
                                                                                                                                  {
                                                                                                                                      question: "Em qual continente fica o Egito?",
                                                                                                                                          answers: ["Europa", "África", "Ásia", "América"],
                                                                                                                                              correct: 1
                                                                                                                                                },
                                                                                                                                                  {
                                                                                                                                                      question: "Quantos lados tem um hexágono?",
                                                                                                                                                          answers: ["Cinco", "Seis", "Sete", "Oito"],
                                                                                                                                                              correct: 1
                                                                                                                                                                }
                                                                                                                                                                ];

                                                                                                                                                                let currentQuestion = 0;
                                                                                                                                                                let points = 0;
                                                                                                                                                                let answered = false;

                                                                                                                                                                function showQuestion() {
                                                                                                                                                                  answered = false;

                                                                                                                                                                    const q = questions[currentQuestion];

                                                                                                                                                                      document.getElementById("question-number").textContent =
                                                                                                                                                                          `Pergunta ${currentQuestion + 1} de ${questions.length}`;

                                                                                                                                                                            document.getElementById("question").textContent = q.question;

                                                                                                                                                                              document.getElementById("progress-bar").style.width =
                                                                                                                                                                                  `${(currentQuestion / questions.length) * 100}%`;

                                                                                                                                                                                    document.getElementById("feedback").textContent = "";

                                                                                                                                                                                      document.getElementById("next-btn").hidden = true;

                                                                                                                                                                                        const answersDiv = document.getElementById("answers");
                                                                                                                                                                                          answersDiv.innerHTML = "";

                                                                                                                                                                                            q.answers.forEach((answer, index) => {
                                                                                                                                                                                                const button = document.createElement("button");

                                                                                                                                                                                                    button.textContent = answer;
                                                                                                                                                                                                        button.className = "answer-btn";

                                                                                                                                                                                                            button.onclick = () => checkAnswer(index, button);

                                                                                                                                                                                                                answersDiv.appendChild(button);
                                                                                                                                                                                                                  });
                                                                                                                                                                                                                  }

                                                                                                                                                                                                                  function checkAnswer(selected, button) {
                                                                                                                                                                                                                    if (answered) return;

                                                                                                                                                                                                                      answered = true;

                                                                                                                                                                                                                        const q = questions[currentQuestion];
                                                                                                                                                                                                                          const buttons = document.querySelectorAll(".answer-btn");

                                                                                                                                                                                                                            buttons.forEach(btn => btn.disabled = true);

                                                                                                                                                                                                                              if (selected === q.correct) {
                                                                                                                                                                                                                                  points++;
                                                                                                                                                                                                                                      button.classList.add("correct");
                                                                                                                                                                                                                                          document.getElementById("feedback").textContent =
                                                                                                                                                                                                                                                "Muito bem! Você acertou!";
                                                                                                                                                                                                                                                    document.getElementById("feedback").style.color = "green";
                                                                                                                                                                                                                                                      } else {
                                                                                                                                                                                                                                                          button.classList.add("wrong");
                                                                                                                                                                                                                                                              buttons[q.correct].classList.add("correct");

                                                                                                                                                                                                                                                                  document.getElementById("feedback").textContent =
                                                                                                                                                                                                                                                                        "Não foi dessa vez! Confira a alternativa correta.";
                                                                                                                                                                                                                                                                            document.getElementById("feedback").style.color = "red";
                                                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                                                                document.getElementById("next-btn").hidden = false;

                                                                                                                                                                                                                                                                                  document.getElementById("next-btn").textContent =
                                                                                                                                                                                                                                                                                      currentQuestion === questions.length - 1
                                                                                                                                                                                                                                                                                            ? "Ver resultado"
                                                                                                                                                                                                                                                                                                  : "Próxima pergunta";
                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                  function nextQuestion() {
                                                                                                                                                                                                                                                                                                    currentQuestion++;

                                                                                                                                                                                                                                                                                                      if (currentQuestion < questions.length) {
                                                                                                                                                                                                                                                                                                          showQuestion();
                                                                                                                                                                                                                                                                                                            } else {
                                                                                                                                                                                                                                                                                                                showResult();
                                                                                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                                  function showResult() {
                                                                                                                                                                                                                                                                                                                    document.getElementById("quiz").hidden = true;
                                                                                                                                                                                                                                                                                                                      document.getElementById("result").hidden = false;

                                                                                                                                                                                                                                                                                                                        document.getElementById("progress-bar").style.width = "100%";

                                                                                                                                                                                                                                                                                                                          document.getElementById("score").textContent =
                                                                                                                                                                                                                                                                                                                              `Você acertou ${points} de ${questions.length} perguntas!`;

                                                                                                                                                                                                                                                                                                                                let message = "";

                                                                                                                                                                                                                                                                                                                                  if (points === 8) {
                                                                                                                                                                                                                                                                                                                                      message = "Excelente! Você acertou todas!";
                                                                                                                                                                                                                                                                                                                                        } else if (points >= 5) {
                                                                                                                                                                                                                                                                                                                                            message = "Muito bom! Você conhece bastante!";
                                                                                                                                                                                                                                                                                                                                              } else {
                                                                                                                                                                                                                                                                                                                                                  message = "Continue praticando! Você consegue melhorar!";
                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                      document.getElementById("message").textContent = message;
                                                                                                                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                                                                                                                      function restartQuiz() {
                                                                                                                                                                                                                                                                                                                                                        currentQuestion = 0;
                                                                                                                                                                                                                                                                                                                                                          points = 0;

                                                                                                                                                                                                                                                                                                                                                            document.getElementById("quiz").hidden = false;
                                                                                                                                                                                                                                                                                                                                                              document.getElementById("result").hidden = true;

                                                                                                                                                                                                                                                                                                                                                                showQuestion();
                                                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                                                showQuestion();
]