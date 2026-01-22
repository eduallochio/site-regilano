// ==========================================
// MINIMAL NAVIGATION
// ==========================================
const menuIcon = document.querySelector('.menu-icon');
const menuClose = document.querySelector('.menu-close');
const fullscreenMenu = document.querySelector('.fullscreen-menu');
const menuLinks = document.querySelectorAll('.menu-links a, .menu-footer a');

// Open menu
menuIcon.addEventListener('click', () => {
    menuIcon.classList.add('active');
    fullscreenMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close menu
menuClose.addEventListener('click', () => {
    menuIcon.classList.remove('active');
    fullscreenMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close menu when clicking on a link
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('active');
        fullscreenMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Smooth scroll for work link
const workLink = document.querySelector('.work-link');
workLink.addEventListener('click', (e) => {
    e.preventDefault();
    const targetSection = document.querySelector('#projetos');
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }
});

// ==========================================
// HERO SLIDESHOW - AUTO PLAY ONLY
// ==========================================
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function showSlide(index) {
    // Remove active from all slides
    slides.forEach(slide => slide.classList.remove('active'));
    
    // Add active to current slide
    slides[index].classList.add('active');
    currentSlide = index;
}

function nextSlide() {
    let next = (currentSlide + 1) % slides.length;
    showSlide(next);
}

// Auto-play slideshow every 5 seconds
setInterval(nextSlide, 5000);

// ==========================================
// PROJECTS FILTER
// ==========================================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filterValue === 'all') {
                card.classList.remove('hidden');
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                const category = card.getAttribute('data-category');
                if (category === filterValue) {
                    card.classList.remove('hidden');
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.classList.add('hidden');
                    }, 300);
                }
            }
        });
    });
});

// ==========================================
// TESTIMONIALS SLIDER
// ==========================================
const testimonials = document.querySelectorAll('.testimonial');
const prevButton = document.querySelector('.testimonial-prev');
const nextButton = document.querySelector('.testimonial-next');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        if (i === index) {
            testimonial.classList.add('active');
        } else {
            testimonial.classList.remove('active');
        }
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
}

if (nextButton && prevButton) {
    nextButton.addEventListener('click', nextTestimonial);
    prevButton.addEventListener('click', prevTestimonial);
    
    // Auto-rotate testimonials every 5 seconds
    setInterval(nextTestimonial, 5000);
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animation
const animateOnScroll = document.querySelectorAll('.project-card, .process-step, .about-content, .contact-content');
animateOnScroll.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(element);
});

// ==========================================
// CONTACT FORM
// ==========================================
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Here you would typically send the data to a server
        console.log('Form submitted:', data);
        
        // Show success message
        alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        
        // Reset form
        contactForm.reset();
    });
    
    // Form validation
    const inputs = contactForm.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                input.style.borderColor = '#e74c3c';
            } else {
                input.style.borderColor = 'rgba(0, 0, 0, 0.1)';
            }
        });
    });
}

// ==========================================
// PARALLAX EFFECT
// ==========================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.project-image img');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5;
        const yPos = -(scrolled * speed);
        
        // Only apply parallax if element is in viewport
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            element.style.transform = `translateY(${yPos * 0.1}px)`;
        }
    });
});

// ==========================================
// SCROLL TO TOP ON LOGO CLICK (REMOVED - NO LOGO)
// ==========================================

// ==========================================
// LOADING ANIMATION
// ==========================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// ==========================================
// CURSOR EFFECT (OPTIONAL ENHANCEMENT)
// ==========================================
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    const speed = 0.2;
    cursorX += (mouseX - cursorX) * speed;
    cursorY += (mouseY - cursorY) * speed;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    
    requestAnimationFrame(animateCursor);
}

// Only enable custom cursor on desktop
if (window.innerWidth > 768) {
    animateCursor();
    
    // Add hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
        });
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
        });
    });
}

// ==========================================
// IMAGE LAZY LOADING WITH ANIMATION
// ==========================================
const images = document.querySelectorAll('img[loading="lazy"]');

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            
            // Wait for image to load
            if (img.complete) {
                img.classList.add('loaded');
            } else {
                img.addEventListener('load', () => {
                    setTimeout(() => {
                        img.classList.add('loaded');
                    }, 100);
                });
            }
            
            observer.unobserve(img);
        }
    });
}, {
    rootMargin: '50px'
});

images.forEach(img => {
    imageObserver.observe(img);
});

// ==========================================
// PREVENT FOUC (Flash of Unstyled Content)
// ==========================================
document.documentElement.style.visibility = 'visible';

// ==========================================
// BUDGET FORM HANDLING
// ==========================================
const budgetForm = document.getElementById('budgetForm');

if (budgetForm) {
    budgetForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const formData = {
            nome: document.getElementById('nome').value,
            email: document.getElementById('email').value,
            telefone: document.getElementById('telefone').value,
            tipoProjeto: document.getElementById('tipoProjeto').value,
            ambiente: document.getElementById('ambiente').value,
            metragem: document.getElementById('metragem').value,
            orcamento: document.getElementById('orcamento').value,
            prazo: document.getElementById('prazo').value,
            descricao: document.getElementById('descricao').value,
            comoConheceu: document.getElementById('comoConheceu').value
        };

        // Format WhatsApp message
        let message = `*📋 Nova Solicitação de Orçamento*\n\n`;
        message += `*Nome:* ${formData.nome}\n`;
        message += `*Email:* ${formData.email}\n`;
        message += `*Telefone:* ${formData.telefone}\n\n`;
        
        // Get label text for tipo projeto
        const tipoProjetoSelect = document.getElementById('tipoProjeto');
        const tipoProjetoText = tipoProjetoSelect.options[tipoProjetoSelect.selectedIndex].text;
        message += `*Tipo de Projeto:* ${tipoProjetoText}\n`;
        
        if (formData.ambiente) {
            message += `*Ambiente:* ${formData.ambiente}\n`;
        }
        
        if (formData.metragem) {
            message += `*Metragem:* ${formData.metragem}\n`;
        }
        
        if (formData.orcamento) {
            const orcamentoSelect = document.getElementById('orcamento');
            const orcamentoText = orcamentoSelect.options[orcamentoSelect.selectedIndex].text;
            message += `*Orçamento:* ${orcamentoText}\n`;
        }
        
        if (formData.prazo) {
            const prazoSelect = document.getElementById('prazo');
            const prazoText = prazoSelect.options[prazoSelect.selectedIndex].text;
            message += `*Prazo:* ${prazoText}\n`;
        }
        
        message += `\n*Detalhes do Projeto:*\n${formData.descricao}\n`;
        
        if (formData.comoConheceu) {
            const comoConheceuSelect = document.getElementById('comoConheceu');
            const comoConheceuText = comoConheceuSelect.options[comoConheceuSelect.selectedIndex].text;
            message += `\n*Como conheceu:* ${comoConheceuText}`;
        }

        // Encode message for WhatsApp URL
        const encodedMessage = encodeURIComponent(message);
        const whatsappNumber = '5511999999999'; // Atualizar com número real
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

        // Open WhatsApp
        window.open(whatsappURL, '_blank');

        // Optional: Reset form after sending
        setTimeout(() => {
            budgetForm.reset();
            alert('✅ Formulário enviado! Você será redirecionado para o WhatsApp. Em breve entraremos em contato.');
        }, 500);
    });

    // Phone mask
    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length <= 11) {
                if (value.length <= 10) {
                    value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
                } else {
                    value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
                }
            }
            
            e.target.value = value;
        });
    }
}
