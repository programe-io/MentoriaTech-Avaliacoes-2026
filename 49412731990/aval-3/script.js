document.addEventListener('DOMContentLoaded', () => {
  // 1. Header com efeito glass ao rolar
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });

  // 2. Menu Responsivo Mobile
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  mobileToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', isOpen);
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // 3. Animação de entrada na rolagem (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => revealObserver.observe(el));

  // 4. Contadores Animados (Hero Metrics)
  const counters = document.querySelectorAll('.metric-number');
  let countersStarted = false;

  const startCounters = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 1600;
      const stepTime = 20;
      const increment = target / (duration / stepTime);
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.ceil(current);
          setTimeout(updateCounter, stepTime);
        } else {
          counter.textContent = target;
        }
      };
      updateCounter();
    });
  };

  const heroSection = document.querySelector('.hero');
  const counterObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !countersStarted) {
      countersStarted = true;
      startCounters();
    }
  }, { threshold: 0.3 });

  if (heroSection) counterObserver.observe(heroSection);

  // 5. Efeito interativo sutil nos cards conforme o mouse
  const cards = document.querySelectorAll('.glass-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(57, 255, 136, 0.08), rgba(16, 22, 34, 0.75) 60%)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });

  // 6. Simulação de envio do formulário de acesso antecipado
  const leadForm = document.getElementById('lead-form');
  const emailInput = document.getElementById('email-input');
  const formFeedback = document.getElementById('form-feedback');

  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      if (email) {
        formFeedback.textContent = `Solicitação registrada para ${email}. Nossa equipe entrará em contato em breve.`;
        emailInput.value = '';
      }
    });
  }
});