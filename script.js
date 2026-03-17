document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'light') {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    }

    // Mobile Navigation Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Animated Roles Logic
    const roles = ['Full Stack Developer', 'UI/UX Designer', 'Graphic Designer', 'Video Editor'];
    const rolesElement = document.getElementById('animated-roles');
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function typeRoles() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            rolesElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            rolesElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at the end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500;
        }

        setTimeout(typeRoles, typeSpeed);
    }
    
    if (rolesElement) typeRoles();

    // Statistics Counter Animation
    const stats = document.querySelectorAll('.stat-number');
    const statsSection = document.querySelector('.about-stats');
    
    let observerStarted = false;
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !observerStarted) {
            observerStarted = true;
            stats.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;

                const updateCount = () => {
                    current += increment;
                    if (current < target) {
                        stat.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCount);
                    } else {
                        stat.textContent = target;
                    }
                };
                updateCount();
            });
        }
    }, { threshold: 0.5 });

    if (statsSection) statsObserver.observe(statsSection);

    // Particle Background Generation
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const size = Math.random() * 3 + 1 + 'px';
            particle.style.width = size;
            particle.style.height = size;
            
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            
            const duration = Math.random() * 10 + 5 + 's';
            const delay = Math.random() * 5 + 's';
            particle.style.animation = `float ${duration} ease-in-out infinite`;
            particle.style.animationDelay = delay;
            
            particlesContainer.appendChild(particle);
        }
    }

    // Project Modal Logic
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.querySelector('.modal-close');
    
    const projectsData = {
        '1': {
            title: 'E-Commerce Platform',
            description: 'A full-featured e-commerce platform built with React, Node.js, and MongoDB. Features secure user authentication, product management, shopping cart, and Stripe payment integration.',
            tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
            image: 'https://via.placeholder.com/600x400/1e3a8a/ffffff?text=E-Commerce+App'
        },
        '2': {
            title: 'Brand Identity Design',
            description: 'A comprehensive branding project for a modern tech startup. Included logo design, color theory, typography selection, and brand style guide documentation.',
            tech: ['Illustrator', 'Photoshop', 'Figma'],
            image: 'https://via.placeholder.com/600x400/1e3a8a/ffffff?text=Brand+Identity'
        },
        '3': {
            title: 'Promotional Video Campaign',
            description: 'A high-energy promotional video for a product launch, featuring professional motion graphics, cinematic color grading, and custom sound design.',
            tech: ['After Effects', 'Premiere Pro', 'Audition'],
            image: 'https://via.placeholder.com/600x400/1e3a8a/ffffff?text=Promotional+Video'
        },
        '4': {
            title: 'Analytics Dashboard',
            description: 'Real-time data visualization dashboard for business analytics. Built with Vue.js and D3.js, providing interactive charts and comprehensive reporting features.',
            tech: ['Vue.js', 'D3.js', 'Express', 'Socket.io'],
            image: 'https://via.placeholder.com/600x400/1e3a8a/ffffff?text=Dashboard+UI'
        }
    };

    document.querySelectorAll('.project-link[data-project]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = link.getAttribute('data-project');
            const project = projectsData[projectId];
            
            if (project) {
                modalBody.innerHTML = `
                    <div class="modal-project-header">
                        <img src="${project.image}" alt="${project.title}" class="modal-project-img">
                    </div>
                    <div class="modal-project-content">
                        <h2 class="modal-project-title">${project.title}</h2>
                        <p class="modal-project-description">${project.description}</p>
                        <div class="modal-project-tech">
                            ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                        </div>
                    </div>
                `;
                modal.style.display = 'block';
                body.style.overflow = 'hidden';
            }
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modal.style.display = 'none';
            body.style.overflow = 'auto';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            body.style.overflow = 'auto';
        }
    });

    // Contact Form Logic
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Basic validation is handled by HTML5 attributes (required, type="email")
            // Here we can add more complex validation or handle the submission

            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());

            // Mock submission process
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalBtnContent = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            try {
                // Simulate network delay
                await new Promise(resolve => setTimeout(resolve, 1500));

                console.log('Form Submitted Successfully:', data);

                // Show success message
                formStatus.textContent = 'Message sent successfully! I will get back to you soon.';
                formStatus.className = 'form-status success';
                
                // Reset form
                contactForm.reset();
            } catch (error) {
                console.error('Submission Error:', error);
                formStatus.textContent = 'Something went wrong. Please try again later.';
                formStatus.className = 'form-status error';
            } finally {
                submitBtn.innerHTML = originalBtnContent;
                submitBtn.disabled = false;

                // Clear status after 5 seconds
                setTimeout(() => {
                    formStatus.textContent = '';
                    formStatus.className = 'form-status';
                }, 5000);
            }
        });
    }
});
