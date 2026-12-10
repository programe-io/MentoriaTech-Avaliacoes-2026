document.querySelectorAll(".btn-like").forEach((btn) => {
      btn.addEventListener("click", () => {
          const icon = btn.querySelector("i");
              const curtido = btn.classList.toggle("text-red-500");
                  btn.classList.toggle("text-slate-800", !curtido);

                      if (icon) {
                            icon.classList.toggle("bx-heart", !curtido);
                                  icon.classList.toggle("bxs-heart", curtido);
                                      }
                                        });
                                        });

                                        document.querySelectorAll(".btn-save").forEach((btn) => {
                                          btn.addEventListener("click", () => {
                                              const icon = btn.querySelector("i");
                                                  const salvo = btn.classList.toggle("text-slate-900");

                                                      if (icon) {
                                                            icon.classList.toggle("bx-bookmark", !salvo);
                                                                  icon.classList.toggle("bxs-bookmark", salvo);
                                                                      }
                                                                        });
                                                                        });

                                                                        document.querySelectorAll(".btn-follow").forEach((btn) => {
                                                                          btn.addEventListener("click", () => {
                                                                              const seguindo = btn.textContent.trim() === "Seguindo";
                                                                                  btn.textContent = seguindo ? "Seguir" : "Seguindo";
                                                                                      btn.classList.toggle("text-blue-500", seguindo);
                                                                                          btn.classList.toggle("text-slate-600", !seguindo);
                                                                                            });
                                                                                            });
})