document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursor = document.querySelector('.cursor-light');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if(navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Account for fixed header
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Intersection Observer for Fade-in on Scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections and their children that need animation
    document.querySelectorAll('.section').forEach(section => {
        const elements = section.querySelectorAll('h2, .timeline-item, .skill-category, .project-card, .cert-card');
        elements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            // Add a small stagger delay based on index for grouped items
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            el.style.transitionDelay = `${index * 0.1}s`;
            
            observer.observe(el);
        });
    });

    // Custom Observer callback implementation to handle the staggers dynamically
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section h2, .timeline-item, .skill-category, .project-card, .cert-card').forEach(el => {
        revealObserver.observe(el);
    });

    // Typewriter Effect for Hero Titles
    const nameEl = document.querySelector('.name');
    const roleEl = document.querySelector('.role');

    if (nameEl && roleEl) {
        const nameText = nameEl.textContent;
        const roleText = roleEl.textContent;

        // Clear contents immediately so they don't show before typing starts
        nameEl.textContent = '';
        roleEl.textContent = '';

        function typeWriter(element, text, speed = 80, callback = null) {
            let i = 0;
            element.classList.add('typing-cursor');
            
            function type() {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                } else {
                    element.classList.remove('typing-cursor');
                    if (callback) callback();
                }
            }
            
            type();
        }

        // Start typing after initial page load and fade-in delay (approx 800ms)
        setTimeout(() => {
            typeWriter(nameEl, nameText, 80, () => {
                setTimeout(() => {
                    typeWriter(roleEl, roleText, 60);
                }, 400); // small delay before typing out the role
            });
        }, 800);
    }

    // Toast Notification Utility
    window.showToast = function(message, icon = 'fas fa-check-circle') {
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
        
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="${icon}" style="color: var(--accent-primary);"></i> <span>${message}</span>`;
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    // Quick Copy Email Event
    const copyEmailBtns = document.querySelectorAll('.copy-email-btn');
    copyEmailBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            navigator.clipboard.writeText('sanjaykumars.tnj@gmail.com').then(() => {
                showToast('Email address copied to clipboard!');
            }).catch(() => {
                showToast('Email: sanjaykumars.tnj@gmail.com');
            });
        });
    });

    // Interactive CLI Terminal Handler
    const termBody = document.getElementById('terminal-body');
    const termInput = document.getElementById('terminal-input');
    const termBtns = document.querySelectorAll('.term-btn');

    const commands = {
        'help': `Available commands:
  • equinix   - Current role & microservice architecture
  • tejas     - WebNMS telecom experience & security hardening
  • zoho      - Endpoint Central & database optimization metrics
  • skills    - Primary tech stack JSON
  • clear     - Clear terminal output`,
        'equinix': `[Equinix] Backend Engineer (May 2026 - Present)
  ▸ Stack: Java 21, Spring Boot, Temporal, Kafka, OpenAPI, Docker, PostgreSQL
  ▸ Focus: Microservices, Cross-connect APIs, Durable Workflow Orchestration, Asset Validation
  ▸ Status: Active Cloud-Native Infrastructure Engineering`,
        'tejas': `[Tejas Networks] Backend Engineer (Feb 2025 - May 2026)
  ▸ Stack: Java, WebNMS, DWDM 400G Cards, Tomcat, CSRF Defense
  ▸ Impact: Full OWASP + ISO 27001 compliance, cut stress-test cycle times with multithreading`,
        'zoho': `[Zoho Corporation] Member of Technical Staff (March 2022 - Jan 2025)
  ▸ Product: ManageEngine Endpoint Central (Patch & Threats Management)
  ▸ Impact: 96% wait-time reduction (2 days -> 1 hr), 30% DB performance lift, 40% security hardening`,
        'skills': `{
  "languages": ["Java 21", "Python", "Groovy", "SQL"],
  "frameworks": ["Spring Boot", "Spring Cloud", "JPA/Hibernate", "JOOQ", "OpenAPI"],
  "distributed": ["Microservices", "Temporal", "Apache Kafka", "ActiveMQ"],
  "databases": ["PostgreSQL", "MySQL", "SQL Server", "Redis", "Flyway"],
  "devops": ["Docker", "Docker Compose", "Tomcat", "GCP", "AWS"]
}`
    };

    function runCommand(cmd) {
        cmd = cmd.trim().toLowerCase();
        if (!cmd) return;

        const cmdLine = document.createElement('div');
        cmdLine.className = 'terminal-line';
        cmdLine.innerHTML = `<span class="terminal-prompt-symbol">sanjay@backend:~$</span> <span>${cmd}</span>`;
        termBody.appendChild(cmdLine);

        if (cmd === 'clear') {
            termBody.innerHTML = '';
            return;
        }

        const outputLine = document.createElement('div');
        outputLine.className = 'terminal-line terminal-output';
        outputLine.textContent = commands[cmd] || `Command not found: '${cmd}'. Type 'help' for available commands.`;
        termBody.appendChild(outputLine);

        termBody.scrollTop = termBody.scrollHeight;
    }

    if (termInput) {
        termInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                runCommand(termInput.value);
                termInput.value = '';
            }
        });
    }

    termBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const cmd = btn.getAttribute('data-cmd');
            if (cmd && termInput) {
                termInput.value = cmd;
                runCommand(cmd);
                termInput.value = '';
            }
        });
    });
});

