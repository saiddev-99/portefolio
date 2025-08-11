// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    
    // =====================================
    // VARIABLES GLOBALES
    // =====================================
    
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const themeToggle = document.getElementById('theme-toggle');
    const navbar = document.getElementById('navbar');
    const contactForm = document.getElementById('contact-form');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // =====================================
    // NAVIGATION MOBILE
    // =====================================
    
    // Toggle du menu mobile
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Animation du hamburger
        const bars = hamburger.querySelectorAll('.bar');
        bars.forEach((bar, index) => {
            if (navMenu.classList.contains('active')) {
                if (index === 0) bar.style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                if (index === 1) bar.style.opacity = '0';
                if (index === 2) bar.style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            }
        });
    });
    
    // Fermer le menu mobile quand on clique sur un lien
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            
            // Réinitialiser l'animation du hamburger
            const bars = hamburger.querySelectorAll('.bar');
            bars.forEach(bar => {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            });
        });
    });
    
    // =====================================
    // MODE SOMBRE/CLAIR
    // =====================================
    
    // Récupérer le thème sauvegardé
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    // Mettre à jour l'icône du bouton thème
    updateThemeIcon(currentTheme);
    
    // Toggle du thème
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }
    
    // =====================================
    // NAVBAR AU SCROLL
    // =====================================
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.9)';
            navbar.style.boxShadow = 'none';
        }
        
        // Mise à jour pour le mode sombre
        if (document.documentElement.getAttribute('data-theme') === 'dark') {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            } else {
                navbar.style.background = 'rgba(15, 23, 42, 0.9)';
            }
        }
    });
    
    // =====================================
    // NAVIGATION FLUIDE
    // =====================================
    
    // Ajouter un décalage pour la navbar fixe
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // 80px pour la navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // =====================================
    // HIGHLIGHT NAVIGATION ACTIVE
    // =====================================
    
    function updateActiveNav() {
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                // Retirer la classe active de tous les liens
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                
                // Ajouter la classe active au lien correspondant
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }
    
    // Ajouter les styles pour la navigation active
    const style = document.createElement('style');
    style.textContent = `
        .nav-link.active {
            color: var(--primary-color) !important;
        }
        .nav-link.active::after {
            width: 100% !important;
        }
    `;
    document.head.appendChild(style);
    
    window.addEventListener('scroll', updateActiveNav);
    
    // =====================================
    // ANIMATIONS D'ENTRÉE
    // =====================================
    
    // Observer pour les animations d'entrée
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const animatedElements = document.querySelectorAll('.project-card, .skill-category, .stat, .contact-form, .contact-info');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // =====================================
    // EMAILJS CONFIGURATION
    // =====================================
    
    // Configuration EmailJS - À remplacer par vos vrais IDs
    const EMAIL_CONFIG = {
        publicKey: 'VOTRE_PUBLIC_KEY', // Remplacez par votre clé publique
        serviceId: 'VOTRE_SERVICE_ID', // Remplacez par votre ID de service
        templateId: 'VOTRE_TEMPLATE_ID' // Remplacez par votre ID de template
    };
    
    // Initialiser EmailJS
    emailjs.init(EMAIL_CONFIG.publicKey);
    
    // =====================================
    // FORMULAIRE DE CONTACT
    // =====================================
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupérer les données du formulaire
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Validation simple
        if (!name || !email || !subject || !message) {
            showNotification('Veuillez remplir tous les champs', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Veuillez entrer une adresse email valide', 'error');
            return;
        }
        
        // Préparer les données pour EmailJS
        const templateParams = {
            from_name: name,
            from_email: email,
            subject: subject,
            message: message,
            to_name: 'Ahmed-Said',
            to_email: 'saidnsangou99@gmail.com'
        };
        
        // Envoyer l'email avec EmailJS
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Envoi en cours...';
        submitBtn.disabled = true;
        
        emailjs.send(EMAIL_CONFIG.serviceId, EMAIL_CONFIG.templateId, templateParams)
            .then(function(response) {
                console.log('Email envoyé avec succès!', response.status, response.text);
                
                // Réinitialiser le formulaire
                contactForm.reset();
                
                // Afficher le message de succès
                showNotification('Message envoyé avec succès ! Je vous répondrai bientôt.', 'success');
            })
            .catch(function(error) {
                console.error('Erreur lors de l\'envoi:', error);
                
                // Vérifier si c'est une erreur de configuration
                if (EMAIL_CONFIG.publicKey === 'VOTRE_PUBLIC_KEY') {
                    showNotification('Configuration EmailJS requise. Consultez la console pour plus d\'infos.', 'error');
                    console.log('🔧 Configuration EmailJS requise:');
                    console.log('1. Créez un compte sur https://emailjs.com');
                    console.log('2. Remplacez les valeurs dans EMAIL_CONFIG');
                    console.log('3. Créez un template email');
                } else {
                    showNotification('Erreur lors de l\'envoi. Veuillez réessayer.', 'error');
                }
            })
            .finally(function() {
                // Réinitialiser le bouton
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
    });
    
    // =====================================
    // FONCTIONS UTILITAIRES
    // =====================================
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function showNotification(message, type) {
        // Créer l'élément notification
        const notification = document.createElement('div');
        notification.classList.add('notification', `notification-${type}`);
        notification.textContent = message;
        
        // Ajouter les styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        `;
        
        if (type === 'success') {
            notification.style.background = '#10b981';
        } else if (type === 'error') {
            notification.style.background = '#ef4444';
        }
        
        // Ajouter au DOM
        document.body.appendChild(notification);
        
        // Animation d'entrée
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Supprimer après 4 secondes
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 4000);
    }
    
    // =====================================
    // AMÉLIORATION DE L'EXPÉRIENCE
    // =====================================
    
    // Préloader les liens hover
    const projectLinks = document.querySelectorAll('.project-link');
    projectLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
    
    // Animation des compétences au survol
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
    
    // =====================================
    // EFFETS PARALLAXE LÉGERS
    // =====================================
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroAvatar = document.querySelector('.hero-avatar');
        
        if (heroAvatar) {
            heroAvatar.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
    
    // =====================================
    // GESTION DU REDIMENSIONNEMENT
    // =====================================
    
    window.addEventListener('resize', function() {
        // Fermer le menu mobile si on agrandit l'écran
        if (window.innerWidth > 768) {
            navMenu.classList.remove('active');
            
            // Réinitialiser l'animation du hamburger
            const bars = hamburger.querySelectorAll('.bar');
            bars.forEach(bar => {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            });
        }
    });
    
    // =====================================
    // EASTER EGG
    // =====================================
    
    // Konami Code pour une surprise
    let konamiCode = [];
    const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.keyCode);
        
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            // Activer l'effet arc-en-ciel
            document.body.style.background = 'linear-gradient(45deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #9400d3)';
            document.body.style.backgroundSize = '400% 400%';
            document.body.style.animation = 'rainbow 3s ease infinite';
            
            // Ajouter l'animation CSS
            if (!document.querySelector('#rainbow-animation')) {
                const rainbowStyle = document.createElement('style');
                rainbowStyle.id = 'rainbow-animation';
                rainbowStyle.textContent = `
                    @keyframes rainbow {
                        0% { background-position: 0% 50%; }
                        50% { background-position: 100% 50%; }
                        100% { background-position: 0% 50%; }
                    }
                `;
                document.head.appendChild(rainbowStyle);
            }
            
            showNotification('🎉 Konami Code activé ! 🌈', 'success');
            
            // Réinitialiser après 5 secondes
            setTimeout(() => {
                document.body.style.background = '';
                document.body.style.backgroundSize = '';
                document.body.style.animation = '';
            }, 5000);
            
            konamiCode = [];
        }
    });
    
    // =====================================
    // INITIALISATION TERMINÉE
    // =====================================
    
    console.log('🚀 Portefeuille initialisé avec succès !');
    console.log('💡 Astuce : Essayez le code Konami pour une surprise !');
    
}); 