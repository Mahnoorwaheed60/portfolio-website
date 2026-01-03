
        // Loading Animation
        document.addEventListener('DOMContentLoaded', function() {
            const loadingScreen = document.getElementById('loading-screen');
            
            // Simulate loading delay
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                
                // Remove loading screen after fade out
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 800);
            }, 2500);
        });

        // Mobile Menu Toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const closeMenuBtn = document.getElementById('closeMenuBtn');
        const mobileNav = document.getElementById('mobileNav');
        
        mobileMenuBtn.addEventListener('click', () => {
            mobileNav.classList.add('active');
        });
        
        closeMenuBtn.addEventListener('click', () => {
            mobileNav.classList.remove('active');
        });
        
        // Close mobile menu when clicking on a link
        const mobileNavLinks = document.querySelectorAll('.mobile-nav .nav-link');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('active');
            });
        });

        // Custom Cursor
        const cursorTracker = document.getElementById('cursorTracker');
        
        document.addEventListener('mousemove', (e) => {
            cursorTracker.style.left = e.clientX + 'px';
            cursorTracker.style.top = e.clientY + 'px';
        });
        
        // Cursor hover effect on buttons
        const buttons = document.querySelectorAll('.hero-btn, .nav-link');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                cursorTracker.style.width = '40px';
                cursorTracker.style.height = '40px';
            });
            
            button.addEventListener('mouseleave', () => {
                cursorTracker.style.width = '20px';
                cursorTracker.style.height = '20px';
            });
        });

        // Particle Field Animation
        const canvas = document.getElementById('particle-field');
        const ctx = canvas.getContext('2d');
        
        // Set canvas size
        function setCanvasSize() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }
        
        setCanvasSize();
        window.addEventListener('resize', setCanvasSize);
        
        // Create particles
        const particles = [];
        const particleCount = 80;
        
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 1,
                speedX: Math.random() * 0.5 - 0.25,
                speedY: Math.random() * 0.5 - 0.25,
                opacity: Math.random() * 0.5 + 0.3
            });
        }
        
        // Mouse position for particle interaction
        let mouseX = 0;
        let mouseY = 0;
        let mouseInCanvas = false;
        
        canvas.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;
            mouseInCanvas = true;
        });
        
        canvas.addEventListener('mouseleave', () => {
            mouseInCanvas = false;
        });
        
        // Animate particles
        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Update and draw particles
            particles.forEach(particle => {
                // Move particle
                particle.x += particle.speedX;
                particle.y += particle.speedY;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = canvas.width;
                if (particle.x > canvas.width) particle.x = 0;
                if (particle.y < 0) particle.y = canvas.height;
                if (particle.y > canvas.height) particle.y = 0;
                
                // Mouse interaction
                if (mouseInCanvas) {
                    const dx = mouseX - particle.x;
                    const dy = mouseY - particle.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 100) {
                        // Push particle away from cursor
                        particle.x -= dx * 0.02;
                        particle.y -= dy * 0.02;
                    }
                }
                
                // Draw particle
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 255, 153, ${particle.opacity})`;
                ctx.fill();
                
                // Draw connecting lines
                particles.forEach(otherParticle => {
                    const dx = particle.x - otherParticle.x;
                    const dy = particle.y - otherParticle.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 100) {
                        ctx.beginPath();
                        ctx.moveTo(particle.x, particle.y);
                        ctx.lineTo(otherParticle.x, otherParticle.y);
                        ctx.strokeStyle = `rgba(0, 255, 153, ${0.1 * (1 - distance/100)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                });
            });
            
            requestAnimationFrame(animateParticles);
        }
        
        animateParticles();

        // Floating shapes interaction
        const floatingShapes = document.querySelectorAll('.floating-shape');
        
        document.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            floatingShapes.forEach((shape, index) => {
                const speed = index === 0 ? 0.02 : index === 1 ? 0.015 : 0.01;
                const x = (mouseX - 0.5) * speed * 100;
                const y = (mouseY - 0.5) * speed * 100;
                
                shape.style.transform = `translate(${x}px, ${y}px)`;
            });
        });

        // About Section
        // Initialize when page loads
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize cursor tracker
            initCursorTracker();
            
            // Initialize animations
            initAnimations();
            
            // Add hover effects for interactive elements
            addHoverEffects();
        });

        // Cursor Tracker Functionality
        function initCursorTracker() {
            const cursorTracker = document.getElementById('cursorTracker');
            let mouseX = 0;
            let mouseY = 0;
            let trackerX = 0;
            let trackerY = 0;
            
            // Track mouse position
            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                
                // Show cursor tracker on desktop
                cursorTracker.style.opacity = '1';
            });
            
            // Hide cursor when leaving the about section
            const aboutSection = document.querySelector('.about-section');
            aboutSection.addEventListener('mouseleave', () => {
                cursorTracker.style.opacity = '0';
            });
            
            aboutSection.addEventListener('mouseenter', () => {
                cursorTracker.style.opacity = '1';
            });
            
            // Smooth follow animation with delay
            function animateCursor() {
                // Easing factor for magnetic movement
                const easing = 0.15;
                
                // Calculate distance to target
                const dx = mouseX - trackerX;
                const dy = mouseY - trackerY;
                
                // Apply easing with distance-based adjustment
                const distance = Math.sqrt(dx * dx + dy * dy);
                const adjustedEasing = easing * (1 + distance * 0.001);
                
                // Update tracker position
                trackerX += dx * adjustedEasing;
                trackerY += dy * adjustedEasing;
                
                // Apply position
                cursorTracker.style.left = `${trackerX}px`;
                cursorTracker.style.top = `${trackerY}px`;
                
                requestAnimationFrame(animateCursor);
            }
            
            // Start animation
            animateCursor();
            
            // Handle touch for mobile (simplified)
            document.addEventListener('touchmove', (e) => {
                if (e.touches.length > 0) {
                    mouseX = e.touches[0].clientX;
                    mouseY = e.touches[0].clientY;
                    
                    // On mobile, hide the cursor tracker for better performance
                    if (window.innerWidth <= 768) {
                        cursorTracker.style.opacity = '0';
                    }
                }
            });
            
            // On mobile touch start, briefly show cursor
            document.addEventListener('touchstart', () => {
                if (window.innerWidth <= 768) {
                    cursorTracker.style.opacity = '0.5';
                    setTimeout(() => {
                        cursorTracker.style.opacity = '0';
                    }, 300);
                }
            });
        }

        // Initialize animations
        function initAnimations() {
            // Animate dashed lines
            const dashedLines = document.querySelectorAll('.dashed-line');
            
            // Check if element is in viewport
            function isInViewport(element) {
                const rect = element.getBoundingClientRect();
                return (
                    rect.top >= 0 &&
                    rect.left >= 0 &&
                    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
                );
            }
            
            // Animate elements when they come into view
            function checkVisibility() {
                dashedLines.forEach(line => {
                    if (isInViewport(line)) {
                        line.style.animationPlayState = 'running';
                    }
                });
                
                // Animate subsections
                const subsections = document.querySelectorAll('.subsection');
                subsections.forEach(subsection => {
                    if (isInViewport(subsection)) {
                        subsection.style.animationPlayState = 'running';
                    }
                });
            }
            
            // Check on scroll and load
            window.addEventListener('scroll', checkVisibility);
            window.addEventListener('load', checkVisibility);
            
            // Trigger initial check
            setTimeout(checkVisibility, 100);
        }

        // Add hover effects for interactive elements
        function addHoverEffects() {
            const cursorTracker = document.getElementById('cursorTracker');
            const subsections = document.querySelectorAll('.subsection');
            const skillBadges = document.querySelectorAll('.skill-badge');
            
            // Subsection hover effect
            subsections.forEach(subsection => {
                subsection.addEventListener('mouseenter', () => {
                    cursorTracker.classList.add('hovered');
                });
                
                subsection.addEventListener('mouseleave', () => {
                    cursorTracker.classList.remove('hovered');
                });
            });
            
            // Skill badge hover effect
            skillBadges.forEach(badge => {
                badge.addEventListener('mouseenter', () => {
                    cursorTracker.classList.add('hovered-small');
                });
                
                badge.addEventListener('mouseleave', () => {
                    cursorTracker.classList.remove('hovered-small');
                });
            });
            
            // Highlighted text hover effect
            const highlights = document.querySelectorAll('.highlight');
            highlights.forEach(highlight => {
                highlight.addEventListener('mouseenter', () => {
                    cursorTracker.classList.add('hovered-small');
                });
                
                highlight.addEventListener('mouseleave', () => {
                    cursorTracker.classList.remove('hovered-small');
                });
            });
        }

        // Handle responsive behavior
        window.addEventListener('resize', function() {
            const cursorTracker = document.getElementById('cursorTracker');
            
            // On mobile, hide cursor tracker
            if (window.innerWidth <= 768) {
                cursorTracker.style.display = 'none';
            } else {
                cursorTracker.style.display = 'block';
            }
        });

        // Trigger initial responsive check
        window.dispatchEvent(new Event('resize'));
    
  // contact Us
        // Initialize when page loads
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize scroll animations
            initScrollAnimations();
            
            // Initialize cursor tracker
            initCursorTracker();
            
            // Initialize form submission
            initContactForm();
            
            // Add hover effects
            addHoverEffects();
        });

        // Scroll animations
        function initScrollAnimations() {
            const whatsappCard = document.getElementById('whatsappCard');
            const emailCard = document.getElementById('emailCard');
            const icons = document.querySelectorAll('.icon-link');
            
            // Check if element is in viewport
            function isInViewport(element) {
                const rect = element.getBoundingClientRect();
                return (
                    rect.top >= 0 &&
                    rect.left >= 0 &&
                    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) * 1.5 &&
                    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
                );
            }
            
            // Animate elements when they come into view
            function checkVisibility() {
                // Animate cards
                if (isInViewport(whatsappCard)) {
                    whatsappCard.classList.add('visible');
                }
                
                if (isInViewport(emailCard)) {
                    emailCard.classList.add('visible');
                }
                
                // Animate icons with delay
                icons.forEach((icon, index) => {
                    if (isInViewport(icon)) {
                        setTimeout(() => {
                            icon.classList.add('visible');
                        }, index * 100);
                    }
                });
            }
            
            // Check on scroll and load
            window.addEventListener('scroll', checkVisibility);
            window.addEventListener('load', checkVisibility);
            
            // Trigger initial check
            setTimeout(checkVisibility, 100);
        }

        // Cursor Tracker
        function initCursorTracker() {
            const cursorTracker = document.getElementById('cursorTracker');
            let mouseX = 0;
            let mouseY = 0;
            let trackerX = 0;
            let trackerY = 0;
            
            // Track mouse position
            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                
                // Show cursor tracker on desktop
                cursorTracker.style.opacity = '1';
            });
            
            // Hide cursor when leaving the contact section
            const contactSection = document.querySelector('.contact-section');
            contactSection.addEventListener('mouseleave', () => {
                cursorTracker.style.opacity = '0';
            });
            
            contactSection.addEventListener('mouseenter', () => {
                cursorTracker.style.opacity = '1';
            });
            
            // Smooth follow animation with magnetic effect
            function animateCursor() {
                const easing = 0.15;
                const dx = mouseX - trackerX;
                const dy = mouseY - trackerY;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const adjustedEasing = easing * (1 + distance * 0.001);
                
                trackerX += dx * adjustedEasing;
                trackerY += dy * adjustedEasing;
                
                cursorTracker.style.left = `${trackerX}px`;
                cursorTracker.style.top = `${trackerY}px`;
                
                requestAnimationFrame(animateCursor);
            }
            
            // Start animation
            animateCursor();
            
            // Mobile touch handling
            if (window.innerWidth <= 768) {
                cursorTracker.style.display = 'none';
            }
        }

        // Contact Form Submission
        function initContactForm() {
            const contactForm = document.getElementById('contactForm');
            const successMessage = document.getElementById('successMessage');
            
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form data
                const name = this.querySelector('input[type="text"]').value;
                const email = this.querySelector('input[type="email"]').value;
                
                // Simulate sending data (in production, connect to backend)
                console.log('Form submitted:', { name, email });
                
                // Show success message with animation
                successMessage.style.display = 'block';
                
                // Reset form
                this.reset();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
                
                // Add visual feedback
                const sendBtn = this.querySelector('.send-btn');
                const originalText = sendBtn.innerHTML;
                
                sendBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
                sendBtn.style.background = 'var(--neon-green)';
                sendBtn.style.color = '#000';
                
                setTimeout(() => {
                    sendBtn.innerHTML = originalText;
                    sendBtn.style.background = 'transparent';
                    sendBtn.style.color = 'var(--neon-green)';
                }, 2000);
            });
        }

        // Add hover effects
        function addHoverEffects() {
            const cursorTracker = document.getElementById('cursorTracker');
            const contactCards = document.querySelectorAll('.contact-card');
            const buttons = document.querySelectorAll('.whatsapp-btn, .send-btn');
            const icons = document.querySelectorAll('.icon-link');
            const inputs = document.querySelectorAll('.form-input');
            
            // Contact cards hover
            contactCards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    cursorTracker.classList.add('hovered');
                });
                
                card.addEventListener('mouseleave', () => {
                    cursorTracker.classList.remove('hovered');
                });
            });
            
            // Buttons hover
            buttons.forEach(button => {
                button.addEventListener('mouseenter', () => {
                    cursorTracker.classList.add('hovered-btn');
                });
                
                button.addEventListener('mouseleave', () => {
                    cursorTracker.classList.remove('hovered-btn');
                });
            });
            
            // Icons hover
            icons.forEach(icon => {
                icon.addEventListener('mouseenter', () => {
                    cursorTracker.classList.add('hovered-icon');
                });
                
                icon.addEventListener('mouseleave', () => {
                    cursorTracker.classList.remove('hovered-icon');
                });
            });
            
            // Input focus effects
            inputs.forEach(input => {
                input.addEventListener('focus', () => {
                    cursorTracker.classList.add('hovered-icon');
                });
                
                input.addEventListener('blur', () => {
                    cursorTracker.classList.remove('hovered-icon');
                });
            });
        }

        // Handle responsive behavior
        window.addEventListener('resize', function() {
            const cursorTracker = document.getElementById('cursorTracker');
            
            // On mobile, hide cursor tracker
            if (window.innerWidth <= 768) {
                cursorTracker.style.display = 'none';
            } else {
                cursorTracker.style.display = 'block';
            }
        });

        // Trigger initial responsive check
        window.dispatchEvent(new Event('resize'));

         function skill(){
    
        // Initialize when page loads
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize scroll animations
            initScrollAnimations();
            
            // Initialize cursor tracker
            initCursorTracker();
            
            // Initialize proficiency bars
            initProficiencyBars();
            
            // Add hover effects
            addHoverEffects();
        });

        // Scroll animations with wave effect
        function initScrollAnimations() {
            const skillsTitle = document.getElementById('skillsTitle');
            const skillsSubtitle = document.getElementById('skillsSubtitle');
            const cards = document.querySelectorAll('.flip-card');
            
            // Check if element is in viewport
            function isInViewport(element) {
                const rect = element.getBoundingClientRect();
                return (
                    rect.top >= 0 &&
                    rect.left >= 0 &&
                    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) * 1.2 &&
                    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
                );
            }
            
            // Animate elements when they come into view
            function checkVisibility() {
                // Animate title and subtitle
                if (isInViewport(skillsTitle)) {
                    skillsTitle.classList.add('visible');
                }
                
                if (isInViewport(skillsSubtitle)) {
                    skillsSubtitle.classList.add('visible');
                }
                
                // Animate cards with wave delay
                cards.forEach((card, index) => {
                    if (isInViewport(card)) {
                        setTimeout(() => {
                            card.classList.add('visible');
                            // Animate proficiency bar for this card
                            const fill = card.querySelector('.proficiency-fill');
                            if (fill) {
                                const width = fill.getAttribute('data-width');
                                setTimeout(() => {
                                    fill.style.width = width + '%';
                                }, 300);
                            }
                        }, index * 100); // Wave effect delay
                    }
                });
            }
            
            // Check on scroll and load
            window.addEventListener('scroll', checkVisibility);
            window.addEventListener('load', checkVisibility);
            
            // Trigger initial check
            setTimeout(checkVisibility, 100);
        }

        // Cursor Tracker
        function initCursorTracker() {
            const cursorTracker = document.getElementById('cursorTracker');
            let mouseX = 0;
            let mouseY = 0;
            let trackerX = 0;
            let trackerY = 0;
            
            // Track mouse position
            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                
                // Show cursor tracker on desktop
                cursorTracker.style.opacity = '1';
            });
            
            // Hide cursor when leaving the skills section
            const skillsSection = document.querySelector('.skills-section');
            skillsSection.addEventListener('mouseleave', () => {
                cursorTracker.style.opacity = '0';
            });
            
            skillsSection.addEventListener('mouseenter', () => {
                cursorTracker.style.opacity = '1';
            });
            
            // Smooth follow animation with magnetic effect
            function animateCursor() {
                const easing = 0.15;
                const dx = mouseX - trackerX;
                const dy = mouseY - trackerY;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const adjustedEasing = easing * (1 + distance * 0.001);
                
                trackerX += dx * adjustedEasing;
                trackerY += dy * adjustedEasing;
                
                cursorTracker.style.left = `${trackerX}px`;
                cursorTracker.style.top = `${trackerY}px`;
                
                requestAnimationFrame(animateCursor);
            }
            
            // Start animation
            animateCursor();
            
            // Mobile touch handling
            if (window.innerWidth <= 768) {
                cursorTracker.style.display = 'none';
            }
        }

        // Initialize proficiency bars with animation
        function initProficiencyBars() {
            const proficiencyFills = document.querySelectorAll('.proficiency-fill');
            
            // Set initial width to 0
            proficiencyFills.forEach(fill => {
                fill.style.width = '0%';
            });
            
            // Animate bars when they come into view
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const fill = entry.target.querySelector('.proficiency-fill');
                        if (fill) {
                            const width = fill.getAttribute('data-width');
                            setTimeout(() => {
                                fill.style.width = width + '%';
                            }, 300);
                        }
                    }
                });
            }, { threshold: 0.5 });
            
            // Observe each card
            const cards = document.querySelectorAll('.flip-card');
            cards.forEach(card => {
                observer.observe(card);
            });
        }

        // Add hover effects
        function addHoverEffects() {
            const cursorTracker = document.getElementById('cursorTracker');
            const cards = document.querySelectorAll('.flip-card');
            
            // Cards hover effect
            cards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    cursorTracker.classList.add('hovered');
                    
                    // Add extra glow effect
                    const inner = card.querySelector('.flip-card-inner');
                    if (inner) {
                        inner.style.boxShadow = '0 0 25px rgba(0, 255, 153, 0.4)';
                    }
                });
                
                card.addEventListener('mouseleave', () => {
                    cursorTracker.classList.remove('hovered');
                    
                    // Remove extra glow
                    const inner = card.querySelector('.flip-card-inner');
                    if (inner) {
                        inner.style.boxShadow = '';
                    }
                });
            });
            
            // Add touch support for mobile devices
            cards.forEach(card => {
                card.addEventListener('touchstart', function(e) {
                    e.preventDefault();
                    const inner = this.querySelector('.flip-card-inner');
                    if (inner.style.transform === 'rotateY(180deg) scale(1.05)' || 
                        inner.style.transform === 'matrix3d(-1, 0, 0, 0, 0, 1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1) scale(1.05)') {
                        inner.style.transform = '';
                    } else {
                        inner.style.transform = 'rotateY(180deg) scale(1.05)';
                    }
                });
            });
        }

        // Handle responsive behavior
        window.addEventListener('resize', function() {
            const cursorTracker = document.getElementById('cursorTracker');
            
            // On mobile, hide cursor tracker
            if (window.innerWidth <= 768) {
                cursorTracker.style.display = 'none';
            } else {
                cursorTracker.style.display = 'block';
            }
        });

        // Trigger initial responsive check
        window.dispatchEvent(new Event('resize'));

       

  } ;

      function project(){
            
        // Initialize when page loads
        document.addEventListener('DOMContentLoaded', function () {
            console.log("Page loaded successfully!");

            // Initialize cursor tracker
            initCursorTracker();

            // Initialize all sliders
            initSliders();

            // Add hover effects
            addHoverEffects();

            // Show everything immediately
            showAllElements();
        });

        // Function to show all elements immediately
        function showAllElements() {
            // Show title and underline immediately
            const title = document.getElementById('projectsTitle');
            const underline = document.getElementById('titleUnderline');

            if (title) {
                title.style.opacity = '1';
                title.style.transform = 'none';
            }

            if (underline) {
                underline.style.opacity = '1';
                underline.style.transform = 'scaleX(1)';
            }

            // Show all project cards immediately
            const cards = document.querySelectorAll('.project-card');
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'none';
                }, index * 100);
            });
        }

        // Cursor Tracker
        function initCursorTracker() {
            const cursorTracker = document.getElementById('cursorTracker');
            let mouseX = 0;
            let mouseY = 0;
            let trackerX = 0;
            let trackerY = 0;
            let cursorVisible = false;

            // Track mouse position
            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;

                if (!cursorVisible && window.innerWidth > 768) {
                    cursorTracker.style.opacity = '1';
                    cursorVisible = true;
                }
            });

            // Magnetic follow animation
            function animateCursor() {
                const easing = 0.15;
                const dx = mouseX - trackerX;
                const dy = mouseY - trackerY;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const adjustedEasing = easing * (1 + distance * 0.001);

                trackerX += dx * adjustedEasing;
                trackerY += dy * adjustedEasing;

                cursorTracker.style.left = `${trackerX}px`;
                cursorTracker.style.top = `${trackerY}px`;

                requestAnimationFrame(animateCursor);
            }

            // Start animation
            animateCursor();

            // Handle window resize
            window.addEventListener('resize', () => {
                if (window.innerWidth <= 768) {
                    cursorTracker.style.display = 'none';
                } else {
                    cursorTracker.style.display = 'block';
                }
            });

            // Initial check
            window.dispatchEvent(new Event('resize'));
        }

        // Initialize image sliders
        function initSliders() {
            const projectCards = document.querySelectorAll('.project-card');
            console.log(`Found ${projectCards.length} project cards`);

            projectCards.forEach((card, cardIndex) => {
                const sliderImages = card.querySelectorAll('.slider-image');
                const prevBtn = card.querySelector('.slider-nav.prev');
                const nextBtn = card.querySelector('.slider-nav.next');
                const dots = card.querySelectorAll('.slider-dot');
                let currentSlide = 0;

                console.log(`Card ${cardIndex + 1}: ${sliderImages.length} images, ${dots.length} dots`);

                // Function to show slide
                function showSlide(index) {
                    // Hide all slides
                    sliderImages.forEach(img => img.classList.remove('active'));
                    dots.forEach(dot => dot.classList.remove('active'));

                    // Show current slide
                    sliderImages[index].classList.add('active');
                    dots[index].classList.add('active');

                    currentSlide = index;
                }

                // Next slide
                function nextSlide() {
                    currentSlide = (currentSlide + 1) % sliderImages.length;
                    showSlide(currentSlide);
                }

                // Previous slide
                function prevSlide() {
                    currentSlide = (currentSlide - 1 + sliderImages.length) % sliderImages.length;
                    showSlide(currentSlide);
                }

                // Auto slide every 5 seconds
                let slideInterval = setInterval(nextSlide, 5000);

                // Reset interval on interaction
                function resetInterval() {
                    clearInterval(slideInterval);
                    slideInterval = setInterval(nextSlide, 5000);
                }

                // Event listeners for navigation buttons
                if (prevBtn) {
                    prevBtn.addEventListener('click', () => {
                        prevSlide();
                        resetInterval();
                    });
                }

                if (nextBtn) {
                    nextBtn.addEventListener('click', () => {
                        nextSlide();
                        resetInterval();
                    });
                }

                // Dot click events
                dots.forEach((dot, index) => {
                    dot.addEventListener('click', () => {
                        showSlide(index);
                        resetInterval();
                    });
                });

                // Touch swipe for mobile
                let touchStartX = 0;
                let touchEndX = 0;

                card.addEventListener('touchstart', (e) => {
                    touchStartX = e.changedTouches[0].screenX;
                });

                card.addEventListener('touchend', (e) => {
                    touchEndX = e.changedTouches[0].screenX;
                    handleSwipe();
                });

                function handleSwipe() {
                    const swipeThreshold = 50;

                    if (touchStartX - touchEndX > swipeThreshold) {
                        nextSlide();
                        resetInterval();
                    } else if (touchEndX - touchStartX > swipeThreshold) {
                        prevSlide();
                        resetInterval();
                    }
                }

                // Initialize first slide
                showSlide(0);
            });
        }

        // Add hover effects
        function addHoverEffects() {
            const cursorTracker = document.getElementById('cursorTracker');
            const interactiveElements = document.querySelectorAll(
                '.project-card, .project-link, .slider-nav, .tech-tag, .project-likes'
            );

            interactiveElements.forEach(element => {
                element.addEventListener('mouseenter', () => {
                    if (window.innerWidth > 768 && cursorTracker) {
                        cursorTracker.style.width = '40px';
                        cursorTracker.style.height = '40px';
                        cursorTracker.style.borderColor = 'var(--neon-green)';
                    }
                });

                element.addEventListener('mouseleave', () => {
                    if (window.innerWidth > 768 && cursorTracker) {
                        cursorTracker.style.width = '20px';
                        cursorTracker.style.height = '20px';
                        cursorTracker.style.borderColor = 'rgba(0, 255, 153, 0.6)';
                    }
                });
            });
        }

        // Like button functionality
        function likeProject(button) {
            const currentCount = parseInt(button.querySelector('span').textContent);
            const heartIcon = button.querySelector('i');

            // Check if already liked
            if (button.classList.contains('liked')) {
                // Unlike
                button.querySelector('span').textContent = currentCount - 1;
                button.classList.remove('liked');
                heartIcon.style.color = '#ff4444';
                button.style.background = 'rgba(255, 68, 68, 0.1)';
            } else {
                // Like
                button.querySelector('span').textContent = currentCount + 1;
                button.classList.add('liked');
                heartIcon.style.color = '#ff0000';
                button.style.background = 'rgba(255, 68, 68, 0.3)';

                // Add animation
                heartIcon.style.animation = 'none';
                void heartIcon.offsetWidth; // Trigger reflow
                heartIcon.style.animation = 'heartbeat 0.5s';
            }
        }

      };

    function contact(){
        
        // Initialize when page loads
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize scroll animations
            initScrollAnimations();
            
            // Initialize cursor tracker
            initCursorTracker();
            
            // Initialize form submission
            initContactForm();
            
            // Add hover effects
            addHoverEffects();
        });

        // Scroll animations
        function initScrollAnimations() {
            const whatsappCard = document.getElementById('whatsappCard');
            const emailCard = document.getElementById('emailCard');
            const icons = document.querySelectorAll('.icon-link');
            
            // Check if element is in viewport
            function isInViewport(element) {
                const rect = element.getBoundingClientRect();
                return (
                    rect.top >= 0 &&
                    rect.left >= 0 &&
                    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) * 1.5 &&
                    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
                );
            }
            
            // Animate elements when they come into view
            function checkVisibility() {
                // Animate cards
                if (isInViewport(whatsappCard)) {
                    whatsappCard.classList.add('visible');
                }
                
                if (isInViewport(emailCard)) {
                    emailCard.classList.add('visible');
                }
                
                // Animate icons with delay
                icons.forEach((icon, index) => {
                    if (isInViewport(icon)) {
                        setTimeout(() => {
                            icon.classList.add('visible');
                        }, index * 100);
                    }
                });
            }
            
            // Check on scroll and load
            window.addEventListener('scroll', checkVisibility);
            window.addEventListener('load', checkVisibility);
            
            // Trigger initial check
            setTimeout(checkVisibility, 100);
        }

        // Cursor Tracker
        function initCursorTracker() {
            const cursorTracker = document.getElementById('cursorTracker');
            let mouseX = 0;
            let mouseY = 0;
            let trackerX = 0;
            let trackerY = 0;
            
            // Track mouse position
            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                
                // Show cursor tracker on desktop
                cursorTracker.style.opacity = '1';
            });
            
            // Hide cursor when leaving the contact section
            const contactSection = document.querySelector('.contact-section');
            contactSection.addEventListener('mouseleave', () => {
                cursorTracker.style.opacity = '0';
            });
            
            contactSection.addEventListener('mouseenter', () => {
                cursorTracker.style.opacity = '1';
            });
            
            // Smooth follow animation with magnetic effect
            function animateCursor() {
                const easing = 0.15;
                const dx = mouseX - trackerX;
                const dy = mouseY - trackerY;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const adjustedEasing = easing * (1 + distance * 0.001);
                
                trackerX += dx * adjustedEasing;
                trackerY += dy * adjustedEasing;
                
                cursorTracker.style.left = `${trackerX}px`;
                cursorTracker.style.top = `${trackerY}px`;
                
                requestAnimationFrame(animateCursor);
            }
            
            // Start animation
            animateCursor();
            
            // Mobile touch handling
            if (window.innerWidth <= 768) {
                cursorTracker.style.display = 'none';
            }
        }

        // Contact Form Submission
        function initContactForm() {
            const contactForm = document.getElementById('contactForm');
            const successMessage = document.getElementById('successMessage');
            
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form data
                const name = this.querySelector('input[type="text"]').value;
                const email = this.querySelector('input[type="email"]').value;
                
                // Simulate sending data (in production, connect to backend)
                console.log('Form submitted:', { name, email });
                
                // Show success message with animation
                successMessage.style.display = 'block';
                
                // Reset form
                this.reset();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
                
                // Add visual feedback
                const sendBtn = this.querySelector('.send-btn');
                const originalText = sendBtn.innerHTML;
                
                sendBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
                sendBtn.style.background = 'var(--neon-green)';
                sendBtn.style.color = '#000';
                
                setTimeout(() => {
                    sendBtn.innerHTML = originalText;
                    sendBtn.style.background = 'transparent';
                    sendBtn.style.color = 'var(--neon-green)';
                }, 2000);
            });
        }

        // Add hover effects
        function addHoverEffects() {
            const cursorTracker = document.getElementById('cursorTracker');
            const contactCards = document.querySelectorAll('.contact-card');
            const buttons = document.querySelectorAll('.whatsapp-btn, .send-btn');
            const icons = document.querySelectorAll('.icon-link');
            const inputs = document.querySelectorAll('.form-input');
            
            // Contact cards hover
            contactCards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    cursorTracker.classList.add('hovered');
                });
                
                card.addEventListener('mouseleave', () => {
                    cursorTracker.classList.remove('hovered');
                });
            });
            
            // Buttons hover
            buttons.forEach(button => {
                button.addEventListener('mouseenter', () => {
                    cursorTracker.classList.add('hovered-btn');
                });
                
                button.addEventListener('mouseleave', () => {
                    cursorTracker.classList.remove('hovered-btn');
                });
            });
            
            // Icons hover
            icons.forEach(icon => {
                icon.addEventListener('mouseenter', () => {
                    cursorTracker.classList.add('hovered-icon');
                });
                
                icon.addEventListener('mouseleave', () => {
                    cursorTracker.classList.remove('hovered-icon');
                });
            });
            
            // Input focus effects
            inputs.forEach(input => {
                input.addEventListener('focus', () => {
                    cursorTracker.classList.add('hovered-icon');
                });
                
                input.addEventListener('blur', () => {
                    cursorTracker.classList.remove('hovered-icon');
                });
            });
        }

        // Handle responsive behavior
        window.addEventListener('resize', function() {
            const cursorTracker = document.getElementById('cursorTracker');
            
            // On mobile, hide cursor tracker
            if (window.innerWidth <= 768) {
                cursorTracker.style.display = 'none';
            } else {
                cursorTracker.style.display = 'block';
            }
        });

        // Trigger initial responsive check
        window.dispatchEvent(new Event('resize'));
 
    };


    skill();
    project();
    contact();