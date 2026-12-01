document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sistema Interativo de Nível de Procurado (Estrelas)
    const wantedContainer = document.querySelector('.wanted-container');
    const stars = document.querySelectorAll('.star');
    let wantedLevel = 0;

    wantedContainer.addEventListener('click', () => {
        wantedLevel = (wantedLevel + 1) % 6; // Vai de 0 a 5 estrelas
        
        stars.forEach((star, index) => {
            star.classList.remove('active', 'flashing');
            if (index < wantedLevel) {
                star.classList.add('active');
                if (wantedLevel === 5) {
                    star.classList.add('flashing'); // Pisca vermelho e azul no nível máximo
                }
            }
        });
    });

    // 2. Alternador de Protagonistas (Lucia vs Jason)
    const charactersData = {
        lucia: {
            name: "LUCIA",
            bio: "Determinada e estrategista, Lucia busca virar o jogo em Vice City após enfrentar o sistema prisional de Leonida. Confiança é sua única moeda.",
            img: "https://unsplash.com",
            stats: { drive: "85%", stealth: "90%", combat: "80%" }
        },
        jason: {
            name: "JASON",
            bio: "Ex-militar com habilidades táticas afiadas, Jason conhece os submundos de Leonida e fará de tudo para proteger Lucia nos assaltos mais arriscados.",
            img: "https://unsplash.com",
            stats: { drive: "95%", stealth: "75%", combat: "92%" }
        }
    };

    const charButtons = document.querySelectorAll('.char-btn');
    const charName = document.getElementById('char-name');
    const charBio = document.getElementById('char-bio');
    const charImg = document.getElementById('char-img');
    const statDrive = document.getElementById('stat-drive');
    const statStealth = document.getElementById('stat-stealth');
    const statCombat = document.getElementById('stat-combat');

    charButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            charButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const selected = charactersData[btn.dataset.char];
            
            // Efeito suave de transição na imagem
            charImg.style.opacity = 0;
            setTimeout(() => {
                charName.textContent = selected.name;
                charBio.textContent = selected.bio;
                charImg.src = selected.img;
                statDrive.style.width = selected.stats.drive;
                statStealth.style.width = selected.stats.stealth;
                statCombat.style.width = selected.stats.combat;
                charImg.style.opacity = 1;
            }, 200);
        });
    });

    // 3. Sintonizador de Rádio Vice City
    const stations = [
        "FLASH FM - 80s HITS",
        "V-ROCK - HEAVY METAL",
        "FEVER 105 - DISCO & SOUL",
        "EMOTION 98.3 - POWER BALLADS",
        "LEONIDA TRAP & BASS"
    ];
    let currentStation = 0;
    const stationDisplay = document.getElementById('radio-station');
    const nextStationBtn = document.getElementById('next-station');

    nextStationBtn.addEventListener('click', () => {
        currentStation = (currentStation + 1) % stations.length;
        stationDisplay.textContent = stations[currentStation];
    });

    // 4. Contador Regressivo Dinâmico (30 dias a partir do acesso)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // 5. Controle do Modal de Prévia
    const modal = document.getElementById('video-modal');
    const btnTrailer = document.getElementById('btn-trailer');
    const closeModal = document.querySelector('.close-modal');

    btnTrailer.addEventListener('click', () => modal.style.display = 'flex');
    closeModal.addEventListener('click', () => modal.style.display = 'none');
    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });
});
