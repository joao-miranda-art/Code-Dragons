let currentSlide = 1;
const totalSlides = 7;

function showSlide(slideNumber) {
    // Esconder todos os slides
    document.querySelectorAll('.slide').forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Remover indicador ativo
    document.querySelectorAll('.indicator').forEach(indicator => {
        indicator.classList.remove('active');
    });
    
    // Mostrar slide atual
    const currentSlideElement = document.getElementById(`slide-${slideNumber}`);
    if (currentSlideElement) {
        currentSlideElement.classList.add('active');
    }
    
    // Atualizar indicador
    const currentIndicator = document.querySelector(`.indicator[data-slide="${slideNumber}"]`);
    if (currentIndicator) {
        currentIndicator.classList.add('active');
    }
    
    currentSlide = slideNumber;
}

function nextSlide() {
    if (currentSlide < totalSlides) {
        showSlide(currentSlide + 1);
    }
}

function prevSlide() {
    if (currentSlide > 1) {
        showSlide(currentSlide - 1);
    }
}

// Navegação por teclado
document.addEventListener('keydown', (event) => {
    switch(event.key) {
        case 'ArrowRight':
        case ' ':
            nextSlide();
            break;
        case 'ArrowLeft':
            prevSlide();
            break;
        case 'Home':
            showSlide(1);
            break;
        case 'End':
            showSlide(totalSlides);
            break;
    }
});

// Navegação por clique nos indicadores
document.querySelectorAll('.indicator').forEach(indicator => {
    indicator.addEventListener('click', () => {
        const slideNumber = parseInt(indicator.getAttribute('data-slide'));
        showSlide(slideNumber);
    });
});

// Inicializar apresentação
document.addEventListener('DOMContentLoaded', () => {
    showSlide(1);
    
    // Adicionar transições após o carregamento
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});