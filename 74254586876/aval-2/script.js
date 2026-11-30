const NOMES = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const KEY = "rotinas-v1";

let estado = JSON.parse(localStorage.getItem(KEY)) || { tarefas: [], feitas: {} };
let filtro = "hoje";

const hojeISO = () => {
  const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    };
    const salvar = () => localStorage.setItem(KEY, JSON.stringify(estado));

    // Seletor de dias
    const diasEl = document.getElementById("dias");
    NOMES.forEach((n, i) => {
      diasEl.insertAdjacentHTML("beforeend",
          `<label><input type="checkbox" value="${i}" checked><span>${n}</span></label>`);
          });

          // Cabeçalho com data
          document.getElementById("data").textContent =
            new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });

            // Adicionar
            document.getElementById("form").addEventListener("submit", e => {
              e.preventDefault();
                const nome = document.getElementById("nome").value.trim();
                  const hora = document.getElementById("hora").value;
                    const dias = [...diasEl.querySelectorAll("input:checked")].map(c => +c.value);
                      if (!nome) return;
                        if (!dias.length) return alert("Escolha pelo menos um dia.");
                          estado.tarefas.push({ id: Date.now(), nome, hora, dias });
                            salvar();
                              e.target.reset();
                                diasEl.querySelectorAll("input").forEach(c => c.checked = true);
                                  render();
                                  });

                                  // Abas
                                  document.querySelectorAll(".tabs button").forEach(b => {
                                    b.addEventListener("click", () => {
                                        filtro = b.dataset.f;
                                            document.querySelectorAll(".tabs button").forEach(x => x.classList.toggle("active", x === b));
                                                render();
                                                  });
                                                  });

                                                  function feita(id) { return (estado.feitas[hojeISO()] || []).includes(id); }

                                                  function alternar(id) {
                                                    const h = hojeISO();
                                                      const lista = estado.feitas[h] || [];
                                                        estado.feitas[h] = lista.includes(id) ? lista.filter(x => x !== id) : [...lista, id];
                                                          salvar();
                                                            render();
                                                            }

                                                            function remover(id) {
                                                              if (!confirm("Remover esta rotina?")) return;
                                                                estado.tarefas = estado.tarefas.filter(t => t.id !== id);
                                                                  Object.keys(estado.feitas).forEach(d => estado.feitas[d] = estado.feitas[d].filter(x => x !== id));
                                                                    salvar();
                                                                      render();
                                                                      }

                                                                      function resumoDias(dias) {
                                                                        if (dias.length === 7) return "Todo dia";
                                                                          return dias.map(d => NOMES[d]).join(", ");
                                                                          }

                                                                          function render() {
                                                                            const dow = new Date().getDay();
                                                                              const deHoje = estado.tarefas.filter(t => t.dias.includes(dow));

                                                                                // progresso
                                                                                  const total = deHoje.length;
                                                                                    const ok = deHoje.filter(t => feita(t.id)).length;
                                                                                      const pct = total ? Math.round(ok / total * 100) : 0;
                                                                                        document.getElementById("pct").textContent = `${pct}% (${ok}/${total})`;
                                                                                          document.getElementById("barra").style.width = pct + "%";

                                                                                            // lista
                                                                                              const base = filtro === "hoje" ? deHoje : estado.tarefas;
                                                                                                const ordenada = [...base].sort((a, b) => (a.hora || "99:99").localeCompare(b.hora || "99:99"));
                                                                                                  const ul = document.getElementById("lista");
                                                                                                    ul.innerHTML = "";

                                                                                                      if (!ordenada.length) {
                                                                                                          ul.innerHTML = `<p class="empty">${filtro === "hoje" ? "Nenhuma rotina para hoje 🎉" : "Nenhuma rotina cadastrada ainda."}</p>`;
                                                                                                              return;
                                                                                                                }

                                                                                                                  ordenada.forEach(t => {
                                                                                                                      const li = document.createElement("li");
                                                                                                                          const aplicaHoje = t.dias.includes(dow);
                                                                                                                              if (aplicaHoje && feita(t.id)) li.classList.add("done");

                                                                                                                                  const cb = document.createElement("input");
                                                                                                                                      cb.type = "checkbox";
                                                                                                                                          cb.checked = aplicaHoje && feita(t.id);
                                                                                                                                              cb.disabled = !aplicaHoje;
                                                                                                                                                  cb.addEventListener("change", () => alternar(t.id));

                                                                                                                                                      const info = document.createElement("div");
                                                                                                                                                          info.className = "info";
                                                                                                                                                              const nome = document.createElement("div");
                                                                                                                                                                  nome.className = "name";
                                                                                                                                                                      nome.textContent = t.nome;
                                                                                                                                                                          const meta = document.createElement("div");
                                                                                                                                                                              meta.className = "meta";
                                                                                                                                                                                  meta.textContent = (t.hora ? `⏰ ${t.hora} · ` : "") + resumoDias(t.dias);
                                                                                                                                                                                      info.append(nome, meta);

                                                                                                                                                                                          const del = document.createElement("button");
                                                                                                                                                                                              del.className = "del";
                                                                                                                                                                                                  del.title = "Remover";
                                                                                                                                                                                                      del.textContent = "✕";
                                                                                                                                                                                                          del.addEventListener("click", () => remover(t.id));

                                                                                                                                                                                                              li.append(cb, info, del);
                                                                                                                                                                                                                  ul.appendChild(li);
                                                                                                                                                                                                                    });
                                                                                                                                                                                                                    }

                                                                                                                                                                                                                    render();
                                                                                                                                                                                                                    