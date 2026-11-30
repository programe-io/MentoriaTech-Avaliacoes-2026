let cart = [];

const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const checkout = document.getElementById("checkout");

// Abrir carrinho
openCart.addEventListener("click", () => {
  cartOverlay.classList.add("open");
  });

  // Fechar carrinho
  closeCart.addEventListener("click", () => {
    cartOverlay.classList.remove("open");
    });

    // Fechar clicando fora
    cartOverlay.addEventListener("click", (e) => {
      if (e.target === cartOverlay) {
          cartOverlay.classList.remove("open");
            }
            });

            // Adicionar produtos
            document.querySelectorAll(".add-cart").forEach(button => {
              button.addEventListener("click", () => {
                  const name = button.dataset.name;
                      const price = Number(button.dataset.price);

                          const existing = cart.find(item => item.name === name);

                              if (existing) {
                                    existing.quantity++;
                                        } else {
                                              cart.push({
                                                      name: name,
                                                              price: price,
                                                                      quantity: 1
                                                                            });
                                                                                }

                                                                                    updateCart();

                                                                                        button.textContent = "Adicionado! 💗";

                                                                                            setTimeout(() => {
                                                                                                  button.textContent = "Adicionar ao carrinho";
                                                                                                      }, 1000);
                                                                                                        });
                                                                                                        });

                                                                                                        // Atualizar carrinho
                                                                                                        function updateCart() {
                                                                                                          cartItems.innerHTML = "";

                                                                                                            let total = 0;
                                                                                                              let count = 0;

                                                                                                                if (cart.length === 0) {
                                                                                                                    cartItems.innerHTML = `
                                                                                                                          <p class="empty">
                                                                                                                                  Seu carrinho está vazio 🍓
                                                                                                                                        </p>
                                                                                                                                            `;
                                                                                                                                              }

                                                                                                                                                cart.forEach((item, index) => {
                                                                                                                                                    const subtotal = item.price * item.quantity;

                                                                                                                                                        total += subtotal;
                                                                                                                                                            count += item.quantity;

                                                                                                                                                                const line = document.createElement("div");
                                                                                                                                                                    line.className = "cart-line";

                                                                                                                                                                        line.innerHTML = `
                                                                                                                                                                              <div>
                                                                                                                                                                                      <strong>${item.name}</strong>
                                                                                                                                                                                              <p>${formatMoney(item.price)} × ${item.quantity}</p>
                                                                                                                                                                                                      <strong>${formatMoney(subtotal)}</strong>
                                                                                                                                                                                                            </div>

                                                                                                                                                                                                                  <div>
                                                                                                                                                                                                                          <button onclick="changeQuantity(${index}, -1)">−</button>
                                                                                                                                                                                                                                  <button onclick="changeQuantity(${index}, 1)">+</button>
                                                                                                                                                                                                                                          <button onclick="removeItem(${index})">🗑️</button>
                                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                                    `;

                                                                                                                                                                                                                                                        cartItems.appendChild(line);
                                                                                                                                                                                                                                                          });

                                                                                                                                                                                                                                                            cartTotal.textContent = formatMoney(total);
                                                                                                                                                                                                                                                              cartCount.textContent = count;
                                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                                              // Alterar quantidade
                                                                                                                                                                                                                                                              function changeQuantity(index, amount) {
                                                                                                                                                                                                                                                                cart[index].quantity += amount;

                                                                                                                                                                                                                                                                  if (cart[index].quantity <= 0) {
                                                                                                                                                                                                                                                                      cart.splice(index, 1);
                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                          updateCart();
                                                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                                                          // Remover item
                                                                                                                                                                                                                                                                          function removeItem(index) {
                                                                                                                                                                                                                                                                            cart.splice(index, 1);
                                                                                                                                                                                                                                                                              updateCart();
                                                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                                                              // Formatar valores em reais
                                                                                                                                                                                                                                                                              function formatMoney(value) {
                                                                                                                                                                                                                                                                                return value.toLocaleString("pt-BR", {
                                                                                                                                                                                                                                                                                    style: "currency",
                                                                                                                                                                                                                                                                                        currency: "BRL"
                                                                                                                                                                                                                                                                                          });
                                                                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                                                                          // Finalizar pedido
                                                                                                                                                                                                                                                                                          checkout.addEventListener("click", () => {
                                                                                                                                                                                                                                                                                            if (cart.length === 0) {
                                                                                                                                                                                                                                                                                                alert("Seu carrinho está vazio! 🍫");
                                                                                                                                                                                                                                                                                                    return;
                                                                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                                                                        let message = "Olá! Gostaria de fazer um pedido:\n\n";

                                                                                                                                                                                                                                                                                                          cart.forEach(item => {
                                                                                                                                                                                                                                                                                                              message += `${item.quantity}x ${item.name} - ${formatMoney(item.price * item.quantity)}\n`;
                                                                                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                                                                                  const total = cart.reduce((sum, item) => {
                                                                                                                                                                                                                                                                                                                      return sum + item.price * item.quantity;
                                                                                                                                                                                                                                                                                                                        }, 0);

                                                                                                                                                                                                                                                                                                                          message += `\nTotal: ${formatMoney(total)}`;
                                                                                                                                                                                                                                                                                                                            message += "\n\nAguardo confirmação do pedido! 💗";

                                                                                                                                                                                                                                                                                                                              alert(message);

                                                                                                                                                                                                                                                                                                                                // Limpar o carrinho depois do pedido
                                                                                                                                                                                                                                                                                                                                  cart = [];
                                                                                                                                                                                                                                                                                                                                    updateCart();
                                                                                                                                                                                                                                                                                                                                      cartOverlay.classList.remove("open");
                                                                                                                                                                                                                                                                                                                                      });

                                                                                                                                                                                                                                                                                                                                      // Inicializar
                                                                                                                                                                                                                                                                                                                                      updateCart();