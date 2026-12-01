class TemporizadorRegressivo {
  constructor(segundosIniciais, aoAtualizar, aoFinalizar) {
    this.segundosIniciais = Math.max(0, Math.floor(segundosIniciais));
    this.restante = this.segundosIniciais;
    this.aoAtualizar = aoAtualizar;
    this.aoFinalizar = aoFinalizar;
    this.intervaloId = null;
  }

  formatarTempo(totalSegundos = this.restante) {
    const minutos = Math.floor(totalSegundos / 60);
    const segundos = totalSegundos % 60;
    return `${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}`;
  }

  iniciar() {
    if (this.intervaloId !== null || this.restante <= 0) return;

    this.intervaloId = setInterval(() => {
      this.restante -= 1;

      if (typeof this.aoAtualizar === "function") {
        this.aoAtualizar(this.restante, this.formatarTempo(this.restante));
      }

      if (this.restante <= 0) {
        this.pausar();
        if (typeof this.aoFinalizar === "function") {
          this.aoFinalizar();
        }
      }
    }, 1000);
  }

  pausar() {
    if (this.intervaloId !== null) {
      clearInterval(this.intervaloId);
      this.intervaloId = null;
    }
  }

  resetar() {
    this.pausar();
    this.restante = this.segundosIniciais;
    if (typeof this.aoAtualizar === "function") {
      this.aoAtualizar(this.restante, this.formatarTempo(this.restante));
    }
  }
}

// Exemplo de uso:
const timer = new TemporizadorRegressivo(
  90,
  (_, tempoFormatado) => console.log("Tempo restante:", tempoFormatado),
  () => console.log("Tempo encerrado!")
);

console.log("Início:", timer.formatarTempo());
timer.iniciar();