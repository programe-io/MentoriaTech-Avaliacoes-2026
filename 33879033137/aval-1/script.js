
// DATA ATUAL
document.getElementById("date").textContent =
    new Date().toLocaleDateString("pt-BR", {
            weekday: "long",
                    day: "numeric",
                            month: "long",
                                    year: "numeric"
                                        });

                                        // ESCOLHER HUMOR
                                        function chooseMood(button, mood) {
                                            document.querySelectorAll(".mood").forEach(b => {
                                                    b.classList.remove("selected");
                                                        });

                                                            button.classList.add("selected");

                                                                localStorage.setItem("mood", mood);

                                                                    document.getElementById("message").textContent =
                                                                            "Hoje você está se sentindo: " + mood + " ♡";
                                                                            }

                                                                            // CARREGAR HUMOR SALVO
                                                                            const savedMood = localStorage.getItem("mood");

                                                                            if (savedMood) {
                                                                                document.getElementById("message").textContent =
                                                                                        "Hoje você está se sentindo: " + savedMood + " ♡";
                                                                                        }

                                                                                        // SALVAR DIÁRIO
                                                                                        function saveDiary() {
                                                                                            const diary = document.getElementById("diary").value;

                                                                                                localStorage.setItem("diary", diary);

                                                                                                    document.getElementById("saved").textContent =
                                                                                                            "Seu diário foi salvo! ♡";
                                                                                                            }

                                                                                                            // CARREGAR DIÁRIO
                                                                                                            document.getElementById("diary").value =
                                                                                                                localStorage.getItem("diary") || "";

                                                                                                                // ADICIONAR SONHOS
                                                                                                                function addDream() {
                                                                                                                    const input = document.getElementById("dreamInput");
                                                                                                                        const dream = input.value.trim();

                                                                                                                            if (dream === "") {
                                                                                                                                    alert("Escreva um sonho primeiro! ♡");
                                                                                                                                            return;
                                                                                                                                                }

                                                                                                                                                    const dreams = JSON.parse(
                                                                                                                                                            localStorage.getItem("dreams") || "[]"
                                                                                                                                                                );

                                                                                                                                                                    dreams.push(dream);

                                                                                                                                                                        localStorage.setItem("dreams", JSON.stringify(dreams));

                                                                                                                                                                            input.value = "";

                                                                                                                                                                                renderDreams();
                                                                                                                                                                                }

                                                                                                                                                                                // REMOVER SONHOS
                                                                                                                                                                                function removeDream(index) {
                                                                                                                                                                                    const dreams = JSON.parse(
                                                                                                                                                                                            localStorage.getItem("dreams") || "[]"
                                                                                                                                                                                                );

                                                                                                                                                                                                    dreams.splice(index, 1);

                                                                                                                                                                                                        localStorage.setItem("dreams", JSON.stringify(dreams));

                                                                                                                                                                                                            renderDreams();
                                                                                                                                                                                                            }

                                                                                                                                                                                                            // MOSTRAR SONHOS
                                                                                                                                                                                                            function renderDreams() {
                                                                                                                                                                                                                const dreams = JSON.parse(
                                                                                                                                                                                                                        localStorage.getItem("dreams") || "[]"
                                                                                                                                                                                                                            );

                                                                                                                                                                                                                                const list = document.getElementById("dreamList");

                                                                                                                                                                                                                                    list.innerHTML = "";

                                                                                                                                                                                                                                        dreams.forEach((dream, index) => {
                                                                                                                                                                                                                                                const li = document.createElement("li");

                                                                                                                                                                                                                                                        const span = document.createElement("span");
                                                                                                                                                                                                                                                                span.textContent = "♡ " + dream;

                                                                                                                                                                                                                                                                        const button = document.createElement("button");
                                                                                                                                                                                                                                                                                button.textContent = "×";

                                                                                                                                                                                                                                                                                        button.onclick = function() {
                                                                                                                                                                                                                                                                                                    removeDream(index);
                                                                                                                                                                                                                                                                                                            };

                                                                                                                                                                                                                                                                                                                    li.appendChild(span);
                                                                                                                                                                                                                                                                                                                            li.appendChild(button);

                                                                                                                                                                                                                                                                                                                                    list.appendChild(li);
                                                                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                        // INICIALIZAR
                                                                                                                                                                                                                                                                                                                                        renderDreams();
                                                                                                                                                                                                                                                                                                                                        