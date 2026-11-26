/**
 * MURAL DA GENTILEZA
 * Sistema de Interatividade e Experiência Visual
 */

document.addEventListener('DOMContentLoaded', () => {
    initBackground();
    initOpening();
    initIntersectionObserver();
    initMural();
});

// --- FUNDO CINEMATOGRÁFICO ---
function initBackground() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    for (let i = 0; i < 50; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.width = Math.random() * 3 + 'px';
        p.style.height = p.style.width;
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 10 + 5) + 's';
        p.style.animationDelay = Math.random() * 5 + 's';
        particlesContainer.appendChild(p);
    }
}

// --- TELA DE ABERTURA ---
function initOpening() {
    const btnInit = document.getElementById('btn-init');
    const screen = document.getElementById('opening-screen');

    btnInit.addEventListener('click', () => {
        screen.style.transform = 'translateY(-100%)';
        screen.style.opacity = '0';

        setTimeout(() => {
            screen.classList.add('hidden');
            document.getElementById('main-content').classList.remove('hidden');
        }, 1000);
    });
}

// --- INTERSECTION OBSERVER ---
function initIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// --- LÓGICA DO MURAL ---
function initMural() {
    const btnAdd = document.getElementById('btn-add-mural');
    const input = document.getElementById('mural-text');
    const grid = document.getElementById('mural-grid');

    btnAdd.addEventListener('click', () => {
        const text = input.value.trim();
        if (text === '') return;

        const card = document.createElement('div');
        card.className = 'mural-card glass';
        card.innerHTML = `${text} <i class="fas fa-heart" style="color: var(--danger); margin-left: 10px;"></i>`;

        grid.prepend(card);
        input.value = '';
    });

    // Permitir adicionar com a tecla Enter
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            btnAdd.click();
        }
    });
}
