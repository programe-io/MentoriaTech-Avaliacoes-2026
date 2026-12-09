const form = document.getElementById("market-form");
const itemInput = document.getElementById("item-input");
const qtyInput = document.getElementById("qty-input");
const categoryInput = document.getElementById("category-input");
const list = document.getElementById("market-list");
const summary = document.getElementById("summary");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCheckedBtn = document.getElementById("clear-checked-btn");

let items = JSON.parse(localStorage.getItem("supermercado_pt")) || [];
let currentCategory = "Todas";

function saveItems() {
  localStorage.setItem("supermercado_pt", JSON.stringify(items));
  }

  function updateSummary() {
    const total = items.length;
      const checkedCount = items.filter((item) => item.checked).length;
        summary.textContent = `${checkedCount} de ${total} ${
            total === 1 ? "item" : "itens"
              } no carrinho`;
              }

              function renderItems() {
                list.innerHTML = "";
                  updateSummary();

                    const filtered = items.filter((item) => {
                        if (currentCategory === "Todas") return true;
                            return item.category === currentCategory;
                              });

                                if (filtered.length === 0) {
                                    list.innerHTML =
                                          '<li class="empty">Nenhum item nesta categoria.</li>';
                                              return;
                                                }

                                                  filtered.forEach((item) => {
                                                      const li = document.createElement("li");
                                                          if (item.checked) li.classList.add("checked");

                                                              const left = document.createElement("div");
                                                                  left.className = "item-left";
                                                                      left.addEventListener("click", () => toggleItem(item.id));

                                                                          const checkbox = document.createElement("input");
                                                                              checkbox.type = "checkbox";
                                                                                  checkbox.checked = item.checked;

                                                                                      const info = document.createElement("div");
                                                                                          info.className = "item-info";

                                                                                              const nameSpan = document.createElement("span");
                                                                                                  nameSpan.className = "item-name";
                                                                                                      nameSpan.textContent = item.name;

                                                                                                          const qtySpan = document.createElement("span");
                                                                                                              qtySpan.className = "item-qty";
                                                                                                                  qtySpan.textContent = `x${item.qty}`;

                                                                                                                      const catSpan = document.createElement("span");
                                                                                                                          catSpan.className = "item-cat";
                                                                                                                              catSpan.textContent = item.category;

                                                                                                                                  info.append(nameSpan, qtySpan, catSpan);
                                                                                                                                      left.append(checkbox, info);

                                                                                                                                          const delBtn = document.createElement("button");
                                                                                                                                              delBtn.type = "button";
                                                                                                                                                  delBtn.className = "delete-btn";
                                                                                                                                                      delBtn.textContent = "✕";
                                                                                                                                                          delBtn.title = "Remover item";
                                                                                                                                                              delBtn.addEventListener("click", () => deleteItem(item.id));

                                                                                                                                                                  li.append(left, delBtn);
                                                                                                                                                                      list.appendChild(li);
                                                                                                                                                                        });
                                                                                                                                                                        }

                                                                                                                                                                        function addItem(name, qty, category) {
                                                                                                                                                                          items.unshift({
                                                                                                                                                                              id: Date.now(),
                                                                                                                                                                                  name: name.trim(),
                                                                                                                                                                                      qty: Math.max(1, Number(qty) || 1),
                                                                                                                                                                                          category,
                                                                                                                                                                                              checked: false,
                                                                                                                                                                                                });
                                                                                                                                                                                                  saveItems();
                                                                                                                                                                                                    renderItems();
                                                                                                                                                                                                    }

                                                                                                                                                                                                    function toggleItem(id) {
                                                                                                                                                                                                      items = items.map((item) =>
                                                                                                                                                                                                          item.id === id ? { ...item, checked: !item.checked } : item
                                                                                                                                                                                                            );
                                                                                                                                                                                                              saveItems();
                                                                                                                                                                                                                renderItems();
                                                                                                                                                                                                                }

                                                                                                                                                                                                                function deleteItem(id) {
                                                                                                                                                                                                                  items = items.filter((item) => item.id !== id);
                                                                                                                                                                                                                    saveItems();
                                                                                                                                                                                                                      renderItems();
                                                                                                                                                                                                                      }

                                                                                                                                                                                                                      function clearCheckedItems() {
                                                                                                                                                                                                                        items = items.filter((item) => !item.checked);
                                                                                                                                                                                                                          saveItems();
                                                                                                                                                                                                                            renderItems();
                                                                                                                                                                                                                            }

                                                                                                                                                                                                                            form.addEventListener("submit", (e) => {
                                                                                                                                                                                                                              e.preventDefault();
                                                                                                                                                                                                                                if (!itemInput.value.trim()) return;
                                                                                                                                                                                                                                  addItem(itemInput.value, qtyInput.value, categoryInput.value);
                                                                                                                                                                                                                                    itemInput.value = "";
                                                                                                                                                                                                                                      qtyInput.value = "1";
                                                                                                                                                                                                                                        itemInput.focus();
                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                        filterButtons.forEach((btn) => {
                                                                                                                                                                                                                                          btn.addEventListener("click", () => {
                                                                                                                                                                                                                                              filterButtons.forEach((b) => b.classList.remove("active"));
                                                                                                                                                                                                                                                  btn.classList.add("active");
                                                                                                                                                                                                                                                      currentCategory = btn.dataset.category;
                                                                                                                                                                                                                                                          renderItems();
                                                                                                                                                                                                                                                            });
                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                            clearCheckedBtn.addEventListener("click", clearCheckedItems);

                                                                                                                                                                                                                                                            renderItems();
                                                                                                                                                                                                                                                            