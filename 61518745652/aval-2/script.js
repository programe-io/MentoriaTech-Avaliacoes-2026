function mudarCor() {
        const cores = ["#ff9999", "#99ff99", "#9999ff", "#ffff99", "#ff99ff"];
            const corAleatoria = cores[Math.floor(Math.random() * cores.length)];
                document.body.style.backgroundColor = corAleatoria;
                }
                
}