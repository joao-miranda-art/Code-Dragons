// Animação para elementos quando entram na viewport
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.team-member, .gameplay-item, .feature-item').forEach(item => {
        observer.observe(item);
    });
}

// Efeito de digitação para textos
function typeWriterEffect(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Inicializar animações quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    animateOnScroll();
    
    // Aplicar efeito de digitação no primeiro slide após um delay
    setTimeout(() => {
        const tagline = document.querySelector('.tagline');
        if (tagline && currentSlide === 1) {
            const originalText = tagline.textContent;
            typeWriterEffect(tagline, originalText);
        }
    }, 1000);
});

// Efeito de parallax para elementos de fundo
function initParallax() {
    const presentation = document.querySelector('.presentation-container');
    
    presentation.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        
        document.querySelectorAll('.slide-content').forEach(content => {
            content.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
}

// Inicializar parallax após carregamento
window.addEventListener('load', initParallax);