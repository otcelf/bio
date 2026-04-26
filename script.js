// Particles
const particlesContainer = document.getElementById('particles');

function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    const size = Math.random() * 4 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.animationDuration = (Math.random() * 8 + 5) + 's';
    particle.style.animationDelay = (Math.random() * 5) + 's';
    
    const colors = [
        'rgba(255, 0, 255, 0.9)',
        'rgba(138, 43, 226, 0.9)',
        'rgba(255, 255, 255, 0.9)',
        'rgba(200, 0, 255, 0.9)'
    ];
    const color = colors[Math.floor(Math.random() * colors.length)];
    particle.style.background = color;
    particle.style.boxShadow = `0 0 ${size * 3}px ${color}`;
    
    particlesContainer.appendChild(particle);
    
    setTimeout(() => particle.remove(), 13000);
}

const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
const particleInterval = isMobile ? 600 : 300;
const initialParticles = isMobile ? 8 : 20;

setInterval(createParticle, particleInterval);
for (let i = 0; i < initialParticles; i++) createParticle();

// 3D tilt — гироскоп на телефоне
const card = document.querySelector('.profile-card');

function applyTilt(rotateX, rotateY) {
    card.style.transition = 'transform 0.1s ease';
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}

function resetTilt() {
    card.style.transition = 'transform 0.8s ease';
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
}

// Гироскоп
if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', (e) => {
        const rotateX = Math.max(-12, Math.min(12, (e.beta - 45) * 0.3));
        const rotateY = Math.max(-12, Math.min(12, e.gamma * 0.3));
        applyTilt(rotateX, rotateY);
    });
}

// Тач-тилт как фолбэк
card.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rotateX = ((touch.clientY - centerY) / rect.height) * -15;
    const rotateY = ((touch.clientX - centerX) / rect.width) * 15;
    applyTilt(rotateX, rotateY);
}, { passive: true });

card.addEventListener('touchend', resetTilt);

// Мышь (для тех кто всё же с пк)
document.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rotateX = ((e.clientY - centerY) / window.innerHeight) * -15;
    const rotateY = ((e.clientX - centerX) / window.innerWidth) * 15;
    applyTilt(rotateX, rotateY);
});

document.addEventListener('mouseleave', resetTilt);

// Modal для соцсетей
const backdrop = document.getElementById('modalBackdrop');
const modalText = document.getElementById('modalText');
const modalIcon = document.getElementById('modalIcon');
const modalClose = document.getElementById('modalClose');

const platformIcons = {
    instagram: '📵',
    youtube: '🎬',
    github: '🔐'
};

document.querySelectorAll('.social-btn[data-modal]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const msg = btn.getAttribute('data-modal');
        const platform = btn.getAttribute('data-platform');
        modalIcon.textContent = platformIcons[platform] || '🚫';
        modalText.textContent = msg;
        backdrop.classList.add('active');
    });
});

modalClose.addEventListener('click', () => backdrop.classList.remove('active'));
backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) backdrop.classList.remove('active');
});

// Avatar fallback
const avatar = document.getElementById('avatarImg');
avatar.onerror = function() {
    this.style.display = 'none';
    const container = this.parentElement;
    const placeholder = document.createElement('div');
    placeholder.style.cssText = `
        width: 100%; height: 100%; border-radius: 50%;
        background: linear-gradient(135deg, rgba(255,0,255,0.4), rgba(138,43,226,0.6));
        display: flex; align-items: center; justify-content: center;
        font-size: 72px; border: 3px solid rgba(255,255,255,0.2);
        box-shadow: 0 0 40px rgba(255,0,255,0.4);
    `;
    placeholder.textContent = '👤';
    container.appendChild(placeholder);
};
