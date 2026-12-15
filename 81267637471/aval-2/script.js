// ============================================
// MENTORIAS TÉCNICAS - JAVASCRIPT COMPLETO E GRANDE
// ============================================

// 1. QUANDO A PÁGINA CARREGAR
window.addEventListener('load', () => {
  console.log("Bem-vindo às Mentorias Técnicas! 🚀");
    mostrarHoraDoDia();
      atualizarVagas();
        carregarAlunosSalvos();
          mostrarAlunosInscritos();
          });

          // 2. MOSTRAR BOM DIA / BOA TARDE / BOA NOITE
          function mostrarHoraDoDia() {
            const agora = new Date();
              const hora = agora.getHours();
                const saudacao = document.getElementById('saudacao');

                  let texto = "";
                    if (hora >= 5 && hora < 12) {
                        texto = "Bom dia! ☀️ Bora estudar e crescer