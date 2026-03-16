/* =========================================================================
   SUDHANSHU SHUKLA PORTFOLIO - JS LOGIC
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* --- MOBILE MENU TOGGLE --- */
    const menuBtn = document.getElementById('menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* --- NAVBAR SCROLL EFFECT --- */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* --- ACTIVE LINK HIGHLIGHTING ON SCROLL --- */
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Adjust offset for navbar height
            if (window.scrollY >= (sectionTop - 120)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    /* --- SKILLS TABS --- */
    const skillTabs = document.querySelectorAll('.skill-tab-btn');
    const skillPanes = document.querySelectorAll('.skill-pane');

    skillTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active classes
            skillTabs.forEach(t => t.classList.remove('active'));
            skillPanes.forEach(p => p.classList.remove('active'));

            // Add active class to clicked tab and corresponding pane
            tab.classList.add('active');
            const target = tab.getAttribute('data-target');
            document.getElementById(target).classList.add('active');
        });
    });

    /* --- PROJECTS FILTERING --- */
    const projectFilters = document.querySelectorAll('.categories .filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    projectFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all buttons
            projectFilters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'flex'; // Use flex because of the card setup in CSS
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300); // Wait for transition
                }
            });
        });
    });

    /* --- CERTIFICATIONS FILTERING --- */
    const certFilters = document.querySelectorAll('.cert-filters .filter-btn');
    const certCards = document.querySelectorAll('.cert-card');

    certFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            certFilters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const year = btn.getAttribute('data-filter');

            certCards.forEach(card => {
                if (year === 'all' || card.getAttribute('data-year') === year) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    /* --- CONTACT FORM SUBMISSION (EMAILJS LOGIC) --- */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        // Initialize EmailJS ONLY if there's a public key available later
        // (function(){ emailjs.init("YOUR_PUBLIC_KEY"); })();
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalBtnText = btn.textContent;
            
            btn.textContent = 'Sending...';
            btn.disabled = true;

            // Mock submission for now since API keys are missing.
            // When real keys are placed:
            // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
            
            setTimeout(() => {
                formStatus.textContent = "Message simulated send successfully (keys needed)!";
                formStatus.style.color = "#10b981"; // emerald-500
                contactForm.reset();
                
                btn.textContent = originalBtnText;
                btn.disabled = false;
                
                setTimeout(() => {
                    formStatus.textContent = "";
                }, 4000);
            }, 1000);
        });
    }

});
