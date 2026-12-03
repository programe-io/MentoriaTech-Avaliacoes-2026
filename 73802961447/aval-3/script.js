let count = 0;
const valueDisplay = document.getElementById("counter-value");

document.getElementById("increment").addEventListener("click", () => {
  count++;
    valueDisplay.textContent = count;
    });

    document.getElementById("decrement").addEventListener("click", () => {
      count--;
        valueDisplay.textContent = count;
        });

        document.getElementById("reset").addEventListener("click", () => {
          count = 0;
            valueDisplay.textContent = count;
            });