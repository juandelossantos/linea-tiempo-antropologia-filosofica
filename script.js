// ========================================
// Inicialización de Swiper
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar Swiper
    const swiper = new Swiper('.swiper', {
        effect: 'slide',
        speed: 600,
        spaceBetween: 40,
        centeredSlides: true,
        slidesPerView: 'auto',
        keyboard: {
            enabled: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        breakpoints: {
            320: {
                spaceBetween: 20,
            },
            768: {
                spaceBetween: 30,
            },
            1024: {
                spaceBetween: 40,
            }
        }
    });
    
    // Elementos del DOM
    const epochFilter = document.getElementById('epoch-filter');
    const philosopherFilter = document.getElementById('philosopher-filter');
    const timelineCards = document.querySelectorAll('.timeline-card');
    const swiperSlides = document.querySelectorAll('.swiper-slide');
    
    // Estado actual de los filtros
    let currentEpoch = 'all';
    let currentPhilosopher = 'all';
    
    // Mapeo de filósofos a épocas
    const philosopherToEpoch = {
        'aristoteles': 'antiguedad',
        'tomas-de-aquino': 'edad-media',
        'descartes': 'modernidad',
        'pascal': 'modernidad',
        'foucault': 'contemporaneidad'
    };
    
    // ========================================
    // Función principal de filtrado
    // ========================================
    
    function filterCards() {
        let visibleIndices = [];
        
        timelineCards.forEach((card, index) => {
            const cardEpoch = card.getAttribute('data-epoch');
            const cardPhilosopher = card.getAttribute('data-philosopher');
            
            // Determinar si la tarjeta debe mostrarse
            let shouldShow = true;
            
            // Filtrar por época
            if (currentEpoch !== 'all' && cardEpoch !== currentEpoch) {
                shouldShow = false;
            }
            
            // Filtrar por filósofo
            if (currentPhilosopher !== 'all' && cardPhilosopher !== currentPhilosopher) {
                shouldShow = false;
            }
            
            // Aplicar visibilidad a slides
            const slide = swiperSlides[index];
            if (shouldShow) {
                slide.style.display = 'flex';
                visibleIndices.push(index);
            } else {
                slide.style.display = 'none';
            }
        });
        
        // Actualizar Swiper después de cambiar visibilidad
        swiper.update();
        
        // Si hay slides visibles, ir a la primera
        if (visibleIndices.length > 0) {
            swiper.slideTo(visibleIndices[0]);
        }
    }
    
    // ========================================
    // Manejador de filtros de época
    // ========================================
    
    epochFilter.addEventListener('change', function() {
        currentEpoch = this.value;
        
        // Si se selecciona una época específica y hay un filósofo seleccionado,
        // verificar si son compatibles
        if (currentEpoch !== 'all' && currentPhilosopher !== 'all') {
            const philosopherEpoch = philosopherToEpoch[currentPhilosopher];
            if (philosopherEpoch !== currentEpoch) {
                // Reset filtro de filósofo
                currentPhilosopher = 'all';
                philosopherFilter.value = 'all';
            }
        }
        
        // Aplicar filtros
        filterCards();
    });
    
    // ========================================
    // Manejador de filtros de filósofo
    // ========================================
    
    philosopherFilter.addEventListener('change', function() {
        currentPhilosopher = this.value;
        
        // Si se selecciona un filósofo específico, actualizar también el filtro de época
        if (currentPhilosopher !== 'all') {
            const correspondingEpoch = philosopherToEpoch[currentPhilosopher];
            
            // Actualizar el dropdown de época
            epochFilter.value = correspondingEpoch;
            currentEpoch = correspondingEpoch;
            
            // Navegar a la slide del filósofo
            const philosopherIndex = Array.from(timelineCards).findIndex(
                card => card.getAttribute('data-philosopher') === currentPhilosopher
            );
            if (philosopherIndex !== -1) {
                setTimeout(() => {
                    swiper.slideTo(philosopherIndex);
                }, 300);
            }
        } else {
            // Si se selecciona "Todos", resetear también el filtro de época
            currentEpoch = 'all';
            epochFilter.value = 'all';
        }
        
        // Aplicar filtros
        filterCards();
    });
    
    
    // ========================================
    // Inicialización
    // ========================================
    
    // Log para debugging
    console.log('Swiper y sistema de filtros inicializado correctamente');
    console.log(`Total de tarjetas: ${timelineCards.length}`);
    console.log(`Slide actual: ${swiper.activeIndex}`);
});
