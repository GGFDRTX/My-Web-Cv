// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
}

// Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const icon = darkModeToggle.querySelector('i');
        icon.classList.toggle('fa-moon');
        icon.classList.toggle('fa-sun');
    });
}

// Back to Top Button
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.style.display = 'block';
    } else {
        backToTop.style.display = 'none';
    }
});

backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Scroll Progress Indicator
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    scrollProgress.style.setProperty('--scroll', `${scrolled}%`);
});

// Section Visibility Animation
const sections = document.querySelectorAll('section');
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// Project Tech Tags Animation
const projectTechTags = document.querySelectorAll('.project-tech span');
projectTechTags.forEach((tag, index) => {
    tag.style.setProperty('--i', index);
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Portfolio Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Testimonials Slider
const testimonialsSlider = document.querySelector('.testimonials-slider');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevButton = document.querySelector('.prev-testimonial');
const nextButton = document.querySelector('.next-testimonial');
let currentSlide = 0;

function updateSlider() {
    testimonialsSlider.style.transform = `translateX(-${currentSlide * 100}%)`;
}

if (prevButton && nextButton) {
    prevButton.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + testimonialCards.length) % testimonialCards.length;
        updateSlider();
    });

    nextButton.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % testimonialCards.length;
        updateSlider();
    });

    // Auto-slide testimonials
    setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonialCards.length;
        updateSlider();
    }, 5000);
}

// Language Switcher
const languageButtons = document.querySelectorAll('.language-btn');
const translations = {
    en: {
        // Navigation
        navAbout: 'About',
        navEducation: 'Education',
        navCertifications: 'Certifications',
        navSkills: 'Skills',
        navEvents: 'Events',
        navExperience: 'Experience',
        navProjects: 'Projects',
        navManifesto: 'Manifesto',
        navContact: 'Contact',

        // Hero Section
        heroName: 'Fady Bottros Samir',
        heroTitle: 'Network & IT Engineer | Cybersecurity Specialist',
        heroContactBtn: 'Get in Touch',
        heroViewCertsBtn: 'View Certifications',

        // About Section
        aboutMe: 'About Me',
        aboutText: 'Passionate Network and IT Engineer with expertise in cybersecurity and network infrastructure. Currently working as a Network and System Administrator while pursuing professional certifications. Skilled in implementing secure network solutions, managing IT infrastructure, and developing innovative projects.',
        languagesTitle: '4 Languages',
        languagesList: 'English (C1+), Italian (C1), French (A2), Arabic (Native)',
        educationTitle: 'Education',
        educationInstitution: 'Istituto Tecnico Industriale Salesiano - Don Bosco',

        // Education Section
        educationSectionTitle: 'Education',
        institutionName: 'Istituto Tecnico Industriale Salesiano - Don Bosco',
        educationPeriod: '2018 - 2022',
        educationDegree: 'Technical Diploma in Information Technology',
        educationDescription: 'Specialized in computer networking, cybersecurity, and systems administration. Graduated with honors, focusing on practical applications of IT infrastructure and security principles.',
        educationHighlight1: 'Advanced coursework in network design and implementation',
        educationHighlight2: 'Specialized training in cybersecurity principles and practices',
        educationHighlight3: 'Hands-on experience with server administration and virtualization',
        educationHighlight4: 'Participation in national IT competitions and hackathons',
        certificationsTitle: 'Certifications',
        certificationsList: 'CCNA, CCNP, CompTIA A+, AWS , Azure , CEH , CCST , MCSA , OSCP',

        // Certifications Section
        professionalCertifications: 'Professional Certifications',
        additionalCertifications: 'Additional Certifications',
        certCCNA: 'CCNA',
        certCCNADesc: 'Cisco Certified Network Associate',
        certCCNP: 'CCNP Enterprise',
        certCCNPDesc: 'Cisco Certified Network Professional',
        certValid: 'Valid',

        // Skills Section
        technicalSkills: 'Technical Skills',

        // Experience Section
        professionalExperience: 'Professional Experience',

        // Projects Section
        featuredProjects: 'Featured Projects',

        // Events Section
        events: 'Events',

        // Manifesto Section
        manifestoForChange: 'Manifesto for Change',

        // Contact Section
        getInTouch: 'Get in Touch',
        downloadResume: 'Download Resume',
        sendMessage: 'Send Message',
        name: 'Name',
        email: 'Email',
        message: 'Message',

        // Footer
        copyright: '© 2024 Fady Bottros Samir. All rights reserved.'
    },
    it: {
        // Navigation
        navAbout: 'Chi Sono',
        navCertifications: 'Certificazioni',
        navSkills: 'Competenze',
        navEvents: 'Eventi',
        navExperience: 'Esperienza',
        navProjects: 'Progetti',
        navManifesto: 'Manifesto',
        navContact: 'Contatti',

        // Hero Section
        heroName: 'Fady Bottros Samir',
        heroTitle: 'Ingegnere di Rete e IT | Specialista in Cybersecurity',
        heroContactBtn: 'Contattami',
        heroViewCertsBtn: 'Vedi Certificazioni',

        // About Section
        aboutMe: 'Chi Sono',
        aboutText: 'Appassionato Ingegnere di Rete e IT con esperienza in cybersecurity e infrastruttura di rete. Attualmente lavoro come Amministratore di Rete e Sistema mentre perseguo certificazioni professionali. Esperto nell\'implementazione di soluzioni di rete sicure, gestione dell\'infrastruttura IT e sviluppo di progetti innovativi.',
        languagesTitle: '4 Lingue',
        languagesList: 'Inglese (C1+), Italiano (C1), Francese (A2), Arabo (Madrelingua)',
        educationTitle: 'Formazione',
        educationInstitution: 'Istituto Tecnico Industriale Salesiano - Don Bosco',
        certificationsTitle: 'Certificazioni',
        certificationsList: 'CCNA, CCNP, CompTIA A+, AWS, Azure, CEH, CCST, MCSA, OSCP',

        // Certifications Section
        professionalCertifications: 'Certificazioni Professionali',
        additionalCertifications: 'Certificazioni Aggiuntive',
        certCCNA: 'CCNA',
        certCCNADesc: 'Cisco Certified Network Associate',
        certCCNP: 'CCNP Enterprise',
        certCCNPDesc: 'Cisco Certified Network Professional',
        certValid: 'Valida',

        // Skills Section
        technicalSkills: 'Competenze Tecniche',

        // Experience Section
        professionalExperience: 'Esperienza Professionale',

        // Projects Section
        featuredProjects: 'Progetti in Evidenza',

        // Events Section
        events: 'Eventi',

        // Manifesto Section
        manifestoForChange: 'Manifesto per il Cambiamento',

        // Contact Section
        getInTouch: 'Contattami',
        downloadResume: 'Scarica CV',
        sendMessage: 'Invia Messaggio',
        name: 'Nome',
        email: 'Email',
        message: 'Messaggio',

        // Footer
        copyright: '© 2024 Fady Bottros Samir. Tutti i diritti riservati.'
    },
    fr: {
        // Navigation
        navAbout: 'À Propos',
        navCertifications: 'Certifications',
        navSkills: 'Compétences',
        navEvents: 'Événements',
        navExperience: 'Expérience',
        navProjects: 'Projets',
        navManifesto: 'Manifeste',
        navContact: 'Contact',

        // Hero Section
        heroName: 'Fady Bottros Samir',
        heroTitle: 'Ingénieur Réseau et IT | Spécialiste en Cybersécurité',
        heroContactBtn: 'Me Contacter',
        heroViewCertsBtn: 'Voir les Certifications',

        // About Section
        aboutMe: 'À Propos de Moi',
        aboutText: 'Ingénieur Réseau et IT passionné avec expertise en cybersécurité et infrastructure réseau. Actuellement en poste comme Administrateur Réseau et Système tout en poursuivant des certifications professionnelles. Compétent dans l\'implémentation de solutions réseau sécurisées, la gestion d\'infrastructure IT et le développement de projets innovants.',
        languagesTitle: '4 Langues',
        languagesList: 'Anglais (C1+), Italien (C1), Français (A2), Arabe (Langue Maternelle)',
        educationTitle: 'Formation',
        educationInstitution: 'Istituto Tecnico Industriale Salesiano - Don Bosco',
        certificationsTitle: 'Certifications',
        certificationsList: 'CCNA, CCNP, CompTIA A+, AWS, Azure, CEH, CCST, MCSA, OSCP',

        // Certifications Section
        professionalCertifications: 'Certifications Professionnelles',
        additionalCertifications: 'Certifications Supplémentaires',
        certCCNA: 'CCNA',
        certCCNADesc: 'Cisco Certified Network Associate',
        certCCNP: 'CCNP Enterprise',
        certCCNPDesc: 'Cisco Certified Network Professional',
        certValid: 'Valide',

        // Skills Section
        technicalSkills: 'Compétences Techniques',

        // Experience Section
        professionalExperience: 'Expérience Professionnelle',

        // Projects Section
        featuredProjects: 'Projets en Vedette',

        // Events Section
        events: 'Événements',

        // Manifesto Section
        manifestoForChange: 'Manifeste pour le Changement',

        // Contact Section
        getInTouch: 'Me Contacter',
        downloadResume: 'Télécharger CV',
        sendMessage: 'Envoyer Message',
        name: 'Nom',
        email: 'Email',
        message: 'Message',

        // Footer
        copyright: '© 2024 Fady Bottros Samir. Tous droits réservés.'
    },
    ar: {
        // Navigation
        navAbout: 'نبذة عني',
        navCertifications: 'الشهادات',
        navSkills: 'المهارات',
        navEvents: 'الفعاليات',
        navExperience: 'الخبرة',
        navProjects: 'المشاريع',
        navManifesto: 'البيان',
        navContact: 'اتصل بي',

        // Hero Section
        heroName: 'فادي بطرس سمير',
        heroTitle: 'مهندس شبكات وتكنولوجيا المعلومات | متخصص في الأمن السيبراني',
        heroContactBtn: 'تواصل معي',
        heroViewCertsBtn: 'عرض الشهادات',

        // About Section
        aboutMe: 'نبذة عني',
        aboutText: 'مهندس شبكات وتكنولوجيا معلومات شغوف بخبرة في الأمن السيبراني وبنية الشبكات. أعمل حاليًا كمسؤول شبكات وأنظمة مع متابعة الشهادات المهنية. ماهر في تنفيذ حلول شبكات آمنة، وإدارة البنية التحتية لتكنولوجيا المعلومات، وتطوير مشاريع مبتكرة.',
        languagesTitle: '4 لغات',
        languagesList: 'الإنجليزية (C1+)، الإيطالية (C1)، الفرنسية (A2)، العربية (اللغة الأم)',
        educationTitle: 'التعليم',
        educationInstitution: 'المعهد التقني الصناعي السالزياني - دون بوسكو',
        certificationsTitle: 'الشهادات',
        certificationsList: 'CCNA, CCNP, CompTIA A+, AWS, Azure, CEH, CCST, MCSA, OSCP',

        // Certifications Section
        professionalCertifications: 'الشهادات المهنية',
        additionalCertifications: 'الشهادات الإضافية',
        certCCNA: 'CCNA',
        certCCNADesc: 'شهادة سيسكو المعتمدة لمشارك الشبكات',
        certCCNP: 'CCNP Enterprise',
        certCCNPDesc: 'شهادة سيسكو المهنية المعتمدة للشبكات',
        certValid: 'سارية',

        // Skills Section
        technicalSkills: 'المهارات التقنية',

        // Experience Section
        professionalExperience: 'الخبرة المهنية',

        // Projects Section
        featuredProjects: 'المشاريع المميزة',

        // Events Section
        events: 'الفعاليات',

        // Manifesto Section
        manifestoForChange: 'بيان التغيير',

        // Contact Section
        getInTouch: 'تواصل معي',
        downloadResume: 'تحميل السيرة الذاتية',
        sendMessage: 'إرسال رسالة',
        name: 'الاسم',
        email: 'البريد الإلكتروني',
        message: 'الرسالة',

        // Footer
        copyright: '© 2024 فادي بطرس سمير. جميع الحقوق محفوظة.'
    }
};

function updateLanguage(lang) {
    // Find all elements with data-translate attribute and update their text content
    const translatableElements = document.querySelectorAll('[data-translate]');

    translatableElements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];

            // Ensure button text colors remain white
            if (element.classList.contains('btn') ||
                element.classList.contains('btn-primary') ||
                element.classList.contains('btn-secondary') ||
                key === 'heroContactBtn' ||
                key === 'heroViewCertsBtn' ||
                key === 'getInTouch') {
                element.style.color = '#ffffff';
            }
        }
    });

    // Specifically target the 'Get in Touch' button
    const contactBtn = document.querySelector('a[href="#contact"].btn-primary');
    if (contactBtn) {
        contactBtn.style.color = '#ffffff';
    }

    // Special handling for elements with HTML content
    const resumeBtn = document.querySelector('.resume-btn');
    if (resumeBtn && translations[lang].downloadResume) {
        resumeBtn.innerHTML = `<i class="fas fa-download"></i> ${translations[lang].downloadResume}`;
    }

    // Update RTL for Arabic
    if (lang === 'ar') {
        document.body.dir = 'rtl';
        document.body.classList.add('rtl');
    } else {
        document.body.dir = 'ltr';
        document.body.classList.remove('rtl');
    }
}

languageButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        languageButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        // Update language
        const lang = button.getAttribute('data-lang');
        updateLanguage(lang);
    });
});

// Initialize AOS
document.addEventListener('DOMContentLoaded', function () {
    AOS.init({
        duration: 1000,
        once: true
    });
});

// Carousel functionality
document.addEventListener('DOMContentLoaded', function () {
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.carousel-button.next');
    const prevButton = document.querySelector('.carousel-button.prev');
    let currentIndex = 0;

    // Set initial position
    updateSlidePosition();

    // Next button click
    nextButton.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlidePosition();
    });

    // Previous button click
    prevButton.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlidePosition();
    });

    // Auto-advance slides every 5 seconds
    setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlidePosition();
    }, 5000);

    function updateSlidePosition() {
        const offset = -currentIndex * 100;
        track.style.transform = `translateX(${offset}%)`;
    }
});

// Auto-carousel functionality for three-frame gallery
document.addEventListener('DOMContentLoaded', function () {
    const autoCarousels = document.querySelectorAll('.auto-carousel .carousel-track');

    autoCarousels.forEach(carousel => {
        const slides = Array.from(carousel.children);
        let currentIndex = 0;

        // Set initial position
        updateSlidePosition(carousel, currentIndex);

        // Auto-advance slides every 4 seconds
        setInterval(() => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateSlidePosition(carousel, currentIndex);
        }, 4000);

        function updateSlidePosition(carousel, index) {
            const offset = -index * 100;
            carousel.style.transform = `translateX(${offset}%)`;
        }

        // Pause auto-advance on hover
        carousel.addEventListener('mouseenter', () => {
            carousel.style.animationPlayState = 'paused';
        });

        carousel.addEventListener('mouseleave', () => {
            carousel.style.animationPlayState = 'running';
        });
    });
}); 