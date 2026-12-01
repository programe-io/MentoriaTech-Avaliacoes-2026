document.addEventListener('DOMContentLoaded', () => {

    // 1. Guia Interativo de Tipo de Pele
    const skinData = {
        oleosa: {
            title: "Pele Oleosa",
            desc: "Caracterizada pela produção excessiva de sebo e brilho aparente. Precisa de limpeza suave sem efeito rebote e hidratação leve.",
            actives: "Ácido Salicílico, Niacinamida, Zinco PCA",
            img: "https://unsplash.com"
        },
        seca: {
            title: "Pele Seca",
            desc: "Apresenta menor produção lipídica, podendo descamar ou perder viço. O foco principal é restaurar a barreira cutânea e reter água.",
            actives: "Ácido Hialurônico, Ceramidas, Pantenol, Esqualano",
            img: "https://unsplash.com"
        },
        mista: {
            title: "Pele Mista",
            desc: "Apresenta oleosidade concentrada na Zona T (testa, nariz e queixo) e áreas normais ou secas nas extremidades do rosto.",
            actives: "Niacinamida, Ácido Glicólico suave, Extrato de Chá Verde",
            img: "https://unsplash.com"
        },
        sensivel: {
            title: "Pele Sensível",
            desc: "Reage facilmente a mudanças climáticas, atrito ou cosméticos fortes. Requer fórmulas calmantes, sem fragrância e hipoalergênicas.",
            actives: "Centella Asiática, Água Termal, Alfa-Bisabolol, Alantoína",
            img: "https://unsplash.com"
        }
    };

    const skinButtons = document.querySelectorAll('.skin-btn');
    const skinTitle = document.getElementById('skin-title');
    const skinDesc = document.getElementById('skin-desc');
    const skinActives = document.getElementById('skin-actives');
    const skinImg = document.getElementById('skin-img');

    skinButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            skinButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const info = skinData[btn.dataset.skin];
            skinImg.style.opacity = 0;

            setTimeout(() => {
                skinTitle.textContent = info.title;
                skinDesc.textContent = info.desc;
                skinActives.textContent = info.actives;
                skinImg.src = info.img;
                skinImg.style.opacity = 1;
            }, 200);
        });
    });

    // 2. Alternador de Rotina (Dia vs Noite)
    const routines = {
        dia: [
            { step: "1", title: "Limpeza Suave", desc: "Remova impurezas acumuladas durante a noite sem agredir a barreira natural." },
            { step: "2", title: "Antioxidante", desc: "Aplique Vitamina C ou Niacinamida para combater radicais livres e iluminar." },
            { step: "3", title: "Hidratação", desc: "Mantenha a água na pele com textura adequada ao seu perfil cutâneo." },
            { step: "4", title: "Fotoproteção", desc: "Finalize com protetor solar FPS 30 ou superior, reaplicando a cada 3 horas." }
        ],
        noite: [
            { step: "1", title: "Demaquilante / Cleansing Oil", desc: "Dissolva resíduos de protetor solar, maquiagem e poluição urbana." },
            { step: "2", title: "Gel ou Espuma de Limpeza", desc: "Finalize a higienização deixando os poros livres para absorver os ativos." },
            { step: "3", title: "Ativo de Tratamento", desc: "Momento ideal para renovadores celulares (como Retinol ou ácidos prescritos)." },
            { step: "4", title: "Reparação Noturna", desc: "Hidratante reparador para auxiliar a regeneração celular durante o sono." }
        ]
    };

    const routineContainer = document.getElementById('routine-steps');
    const toggleButtons = document.querySelectorAll('.toggle-btn');

    function renderRoutine(period) {
        routineContainer.innerHTML = routines[period].map(item => `
            <div class="step-card">
                <span class="step-number">${item.step}</span>
                <h4>${item.title}</h4>
                <p>${item.desc}</p>
            </div>
        `).join('');
    }

    renderRoutine('dia');

    toggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            toggleButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderRoutine(btn.dataset.time);
        });
    });

    // 3. Recomendador Dinâmico de FPS (Widget UV)
    const uvSelect = document.getElementById('uv-select');
    const uvStatus = document.getElementById('uv-status');

    const uvRecommendations = {
        escritorio: "Luz Visível: FPS 30 com Cor (Reaplicar a cada 4h)",
        moderado: "Exposição Moderada: FPS 50 (Reaplicar a cada 3h)",
        intenso: "Sol Intenso: FPS 60+ Resistente à Água (Reaplicar a cada 2h)"
    };

    uvSelect.addEventListener('change', (e) => {
        uvStatus.textContent = uvRecommendations[e.target.value];
    });

    // 4. Modal de Agendamento
    const modal = document.getElementById('booking-modal');
    const btnAgendar = document.getElementById('btn-agendar');
    const closeModal = document.querySelector('.close-modal');
    const bookingForm = document.getElementById('booking-form');
    const feedbackMsg = document.getElementById('booking-feedback');

    btnAgendar.addEventListener('click', () => {
        feedbackMsg.textContent = "";
        modal.style.display = 'flex';
    });

    closeModal.addEventListener('click', () => modal.style.display = 'none');
    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        feedbackMsg.textContent = "✅ Solicitação recebida! Nossa recepção entrará em contato via WhatsApp.";
        bookingForm.reset();
        setTimeout(() => {
            modal.style.display = 'none';
        }, 2500);
    });
});
