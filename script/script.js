// MENU TOGGLE
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

// HORIZONTAL SCROLL NAVIGATION
const container = document.querySelector('.sections-container');
const sections = document.querySelectorAll('.section');
const arrowLeft = document.getElementById('arrowLeft');
const arrowRight = document.getElementById('arrowRight');
const indicators = document.querySelectorAll('.indicator');

if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        menuToggle.classList.toggle('active');
        menu.classList.toggle('responsive');
    });
}


const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        menu.classList.remove('responsive');
    });
});


let currentSectionIndex = 0;


function scrollToSection(index) {
    if (index >= 0 && index < sections.length) {
        currentSectionIndex = index;
        const sectionWidth = container.clientWidth;
        
        container.style.scrollSnapType = 'none';

        container.scrollTo({
            left: sectionWidth * index,
            behavior: 'smooth'
        });

        // Réactive le scroll-snap une fois que l'animation est terminée (environ 600ms)
        setTimeout(() => {
            container.style.scrollSnapType = 'x mandatory';
        }, 600);

        updateArrows();
        updateIndicators();
    }
}

function updateArrows() {
    const isFirst = currentSectionIndex === 0;
    const isLast = currentSectionIndex === sections.length - 1;

    arrowLeft.classList.toggle('hidden', isFirst);
    arrowRight.classList.toggle('hidden', isLast);
}

function updateIndicators() {
    indicators.forEach((indicator, index) => {
        if (index === currentSectionIndex) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}


arrowRight.addEventListener('click', () => {
    if (currentSectionIndex < sections.length - 1) {
        scrollToSection(currentSectionIndex + 1);
    }
});

arrowLeft.addEventListener('click', () => {
    if (currentSectionIndex > 0) {
        scrollToSection(currentSectionIndex - 1);
    }
});


indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        scrollToSection(index);
    });
});


container.addEventListener('scroll', debounce(() => {
    const scrollLeft = container.scrollLeft;
    const sectionWidth = container.clientWidth;
    const index = Math.round(scrollLeft / sectionWidth);
    
    if (index !== currentSectionIndex) {
        currentSectionIndex = index;
        updateArrows();
        updateIndicators();
    }
}, 100));


function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}


document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'd') {
        if (currentSectionIndex < sections.length - 1) {
            scrollToSection(currentSectionIndex + 1);
        }
    } else if (e.key === 'ArrowLeft' || e.key === 'q') {
        if (currentSectionIndex > 0) {
            scrollToSection(currentSectionIndex - 1);
        }
    }
});

let touchStartX = 0;
let touchEndX = 0;

container.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

container.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const threshold = 100;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > threshold) {
        if (diff > 0) {
            // Swiped left - move right
            if (currentSectionIndex < sections.length - 1) {
                scrollToSection(currentSectionIndex + 1);
            }
        } else {
            if (currentSectionIndex > 0) {
                scrollToSection(currentSectionIndex - 1);
            }
        }
    }
}


updateArrows();
updateIndicators();


const contactForm = document.getElementById('contactForm');
const notification = document.getElementById('custom-notification');

function showNotification(message) {
    if (!notification) return;
    
    notification.textContent = message;
    notification.classList.add('show');
    
    // Masquer après 3 secondes
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        if (name.trim() && email.trim() && message.trim()) {
            showNotification(`Merci ${name}, message envoyé avec succès !`);
            contactForm.reset();
        } else {
            showNotification('Veuillez remplir tous les champs.');
        }
    });
}


navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // On n'intercepte le clic que si le lien a un attribut data-section
        if (link.dataset.section !== undefined) {
            e.preventDefault();
            const sectionIndex = parseInt(link.dataset.section);
            scrollToSection(sectionIndex);
        }
    });
});