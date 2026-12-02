});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
          filterButtons.forEach((b) => b.classList.remove("active"));
              btn.classList.add("active");
                  renderTasks();
                    });
                    });

                    renderTasks();