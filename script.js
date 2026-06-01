document.addEventListener('DOMContentLoaded', () => {

    /* --- MENU HAMBÚRGUER --- */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* --- HEADER FIXO & LINK ATIVO NO SCROLL --- */
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky class on navbar
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }

        // Active link highlighting
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Ajuste para considerar a altura do navbar fixo
            if (window.scrollY >= (sectionTop - 150)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    /* --- EFEITO DE MÁQUINA DE ESCREVER (TYPEWRITER) --- */
    const typedTextSpan = document.getElementById('typed-text');
    const rolesArray = [
        "Game Designer",
        "Dev de Jogos (Godot Engine)",
        "Graduando em ADS (IFPE)",
        "Dev Mobile (Flutter & Dart)",
        "Criador de Mecânicas 2D/3D"
    ];
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newWordDelay = 2000; // Tempo de exibição da palavra
    let roleIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < rolesArray[roleIndex].length) {
            typedTextSpan.textContent += rolesArray[roleIndex].charAt(charIndexCharIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newWordDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = rolesArray[roleIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            roleIndex++;
            if (roleIndex >= rolesArray.length) roleIndex = 0;
            setTimeout(type, typingSpeed + 500);
        }
    }

    // Bugfix helper: charIndexCharIndex typo protection
    let charIndexCharIndex = 0;
    function typeSafe() {
        if (charIndex < rolesArray[roleIndex].length) {
            typedTextSpan.textContent += rolesArray[roleIndex].charAt(charIndex);
            charIndex++;
            setTimeout(typeSafe, typingSpeed);
        } else {
            setTimeout(eraseSafe, newWordDelay);
        }
    }
    function eraseSafe() {
        if (charIndex > 0) {
            typedTextSpan.textContent = rolesArray[roleIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(eraseSafe, erasingSpeed);
        } else {
            roleIndex++;
            if (roleIndex >= rolesArray.length) roleIndex = 0;
            setTimeout(typeSafe, typingSpeed + 500);
        }
    }

    // Iniciar efeito de digitação
    if (rolesArray.length) setTimeout(typeSafe, 1000);


    /* --- FILTRO INTERATIVO DE PROJETOS --- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Alterar botão ativo
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    // Mostrar com efeito suave
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    // Ocultar com efeito suave
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });


    /* --- ANIMATION REVEAL ON SCROLL (INTERSECTION OBSERVER) --- */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                // Parar de observar o elemento após a animação rodar
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null, // viewport
        threshold: 0.15 // dispara quando 15% do elemento está visível
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* --- CONTROLE DO FORMULÁRIO DE CONTATO & MODAL --- */
    const contactForm = document.getElementById('portfolio-contact-form');
    const successModal = document.getElementById('contact-success-modal');
    const closeModalBtn = document.getElementById('btn-close-modal');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Impede envio síncrono padrão
            
            // Simular animação/carregamento no botão
            const btnSubmit = document.getElementById('btn-submit-form');
            const originalBtnContent = btnSubmit.innerHTML;
            btnSubmit.disabled = true;
            btnSubmit.innerHTML = 'Enviando... <i class="fa-solid fa-spinner animate-spin"></i>';

            // Simula uma resposta do servidor após 1.5s
            setTimeout(() => {
                btnSubmit.disabled = false;
                btnSubmit.innerHTML = originalBtnContent;
                
                // Mostrar Modal de Sucesso
                successModal.classList.add('active');
                
                // Limpar campos do formulário
                contactForm.reset();
            }, 1500);
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('active');
        });
    }

    // Fechar modal clicando fora do conteúdo
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.classList.remove('active');
        }
    });

    /* --- AVISO LINKEDIN NÃO CONFIGURADO --- */
    const linkedinPlaceholderBtn = document.getElementById('linkedin-placeholder');
    if (linkedinPlaceholderBtn) {
        linkedinPlaceholderBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert("O link do LinkedIn está indisponível ou não foi fornecido. Você pode visualizar as demais redes (GitHub, Lattes, Twitter e Twitch) nos botões ao lado!");
        });
    }
});
