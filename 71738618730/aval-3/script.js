javascript
const questions = [
  {
      question: "Qual método seleciona o primeiro elemento que corresponde a um seletor CSS?",
          options: ["getElementById", "querySelector", "querySelectorAll", "getElementsByClassName"],
              answer: 1
                },
                  {
                      question: "Qual palavra-chave declara uma constante em JavaScript?",
                          options: ["var", "let", "const", "static"],
                              answer: 2
                                },
                                  {
                                      question: "Qual método adiciona um item ao final de um array?",
                                          options: ["push()", "pop()", "shift()", "unshift()"],
                                              answer: 0
                                                }
                                                ];

                                                let currentIndex = 0;
                                                let selectedOption = null;
                                                let score = 0;

                                                const quizEl = document.getElementById("quiz");
                                                const questionEl = document.getElementById("question");
                                                const optionsEl = document.getElementById("options");
                                                const nextBtn = document.getElementById("next-btn");
                                                const resultEl = document.getElementById("result");
                                                const scoreTextEl = document.getElementById("score-text");
                                                const restartBtn = document.getElementById("restart-btn");

                                                function renderQuestion() {
                                                  selectedOption = null;
                                                    nextBtn.disabled = true;
                                                      optionsEl.innerHTML = "";

                                                        const current = questions[currentIndex];
                                                          questionEl.textContent = `${currentIndex + 1}. ${current.question}`;

                                                            current.options.forEach((option, index) => {
                                                                const btn = document.createElement("button");
                                                                    btn.type = "button";
                                                                        btn.className = "option-btn";
                                                                            btn.textContent = option;
                                                                                btn.addEventListener("click", () => selectOption(index, btn));
                                                                                    optionsEl.appendChild(btn);
                                                                                      });
                                                                                      }

                                                                                      function selectOption(index, clickedBtn) {
                                                                                        selectedOption = index;
                                                                                          document.querySelectorAll(".option-btn").forEach((btn) => {
                                                                                              btn.classList.remove("selected");
                                                                                                });
                                                                                                  clickedBtn.classList.add("selected");
                                                                                                    nextBtn.disabled = false;
                                                                                                    }

                                                                                                    function showResult() {
                                                                                                      quizEl.classList.add("hidden");
                                                                                                        resultEl.classList.remove("hidden");
                                                                                                          scoreTextEl.textContent = `Você acertou ${score} de ${questions.length} perguntas.`;
                                                                                                          }

                                                                                                          nextBtn.addEventListener("click", () => {
                                                                                                            if (selectedOption === questions[currentIndex].answer) {
                                                                                                                score++;
                                                                                                                  }
                                                                                                                    currentIndex++;

                                                                                                                      if (currentIndex < questions.length) {
                                                                                                                          renderQuestion();
                                                                                                                            } else {
                                                                                                                                showResult();
                                                                                                                                  }
                                                                                                                                  });

                                                                                                                                  restartBtn.addEventListener("click", () => {
                                                                                                                                    currentIndex = 0;
                                                                                                                                      score = 0;
                                                                                                                                        resultEl.classList.add("hidden");
                                                                                                                                          quizEl.classList.remove("hidden");
                                                                                                                                            renderQuestion();
                                                                                                                                            });

                                                                                                                                            renderQuestion();