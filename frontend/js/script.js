// Smooth scrolling and animations for SpaceX-inspired satellite property prediction website

document.addEventListener('DOMContentLoaded', function() {
    // Mobile navigation toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Smooth scroll to sections
    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const offsetTop = section.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    // Make scrollToSection globally available
    window.scrollToSection = scrollToSection;

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(0, 0, 0, 0.95)';
                navbar.style.backdropFilter = 'blur(15px)';
            } else {
                navbar.style.background = 'rgba(0, 0, 0, 0.9)';
                navbar.style.backdropFilter = 'blur(10px)';
            }
        });
    }

    // Active navigation link highlighting
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    function highlightNavLink() {
        let current = '';
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = sectionId;
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add animation classes to elements
    const animatedElements = document.querySelectorAll('.step, .tech-card, .team-member, .about-text, .about-visual, .result-card, .upload-area');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Add staggered animations
    const staggeredElements = document.querySelectorAll('.hero-stats .stat-item, .tech-grid .tech-card, .team-grid .team-member');
    staggeredElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });

    // Add micro-interactions
    const interactiveElements = document.querySelectorAll('.cta-button, .demo-button, .tech-card, .team-member, .step');
    interactiveElements.forEach(el => {
        el.classList.add('interactive-element');
    });

    // Add glow effects to specific elements
    const glowElements = document.querySelectorAll('.cta-button.primary, .analyze-button');
    glowElements.forEach(el => {
        el.classList.add('glow-effect');
    });

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    const earth = document.querySelector('.earth');
    const stars = document.querySelector('.stars');

    if (hero && earth && stars) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            
            if (scrolled < window.innerHeight) {
                earth.style.transform = `translateY(-50%) translateX(${scrolled * parallaxSpeed}px)`;
                stars.style.transform = `translateY(${scrolled * parallaxSpeed * 0.3}px)`;
            }
        });
    }

    // Tech card hover effects
    const techCards = document.querySelectorAll('.tech-card');
    techCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Step cards hover effects
    const stepCards = document.querySelectorAll('.step');
    stepCards.forEach(step => {
        step.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        step.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Team member hover effects
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        member.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Button hover effects
    const buttons = document.querySelectorAll('.cta-button, .demo-button, .submit-button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            const arrow = this.querySelector('.button-arrow');
            if (arrow) {
                arrow.style.transform = 'translateX(5px)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            const arrow = this.querySelector('.button-arrow');
            if (arrow) {
                arrow.style.transform = 'translateX(0)';
            }
        });
    });

    // Form submission handling (demo purposes)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Simple validation
            if (!name || !email || !message) {
                alert('Please fill in all fields.');
                return;
            }
            
            // Simulate form submission
            const submitButton = this.querySelector('.submit-button');
            const originalText = submitButton.innerHTML;
            
            submitButton.innerHTML = '<span>Sending...</span>';
            submitButton.disabled = true;
            
            setTimeout(() => {
                alert('Thank you for your message! We\'ll get back to you soon.');
                this.reset();
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
            }, 2000);
        });
    }

    // Demo button functionality
    const demoButton = document.querySelector('.demo-button');
    if (demoButton) {
        demoButton.addEventListener('click', function() {
            // Create a simple modal for demo concept
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            
            modal.innerHTML = `
                <div style="
                    background: #1a1a1a;
                    border: 1px solid #333;
                    border-radius: 10px;
                    padding: 40px;
                    max-width: 600px;
                    width: 90%;
                    text-align: center;
                    position: relative;
                    transform: scale(0.8);
                    transition: transform 0.3s ease;
                ">
                    <button onclick="this.parentElement.parentElement.remove()" style="
                        position: absolute;
                        top: 15px;
                        right: 15px;
                        background: none;
                        border: none;
                        color: #fff;
                        font-size: 24px;
                        cursor: pointer;
                    ">×</button>
                    <h3 style="color: #00d4ff; margin-bottom: 20px; font-size: 1.5rem;">Demo Concept</h3>
                    <p style="color: #ccc; margin-bottom: 20px; line-height: 1.6;">
                        Our satellite-based property prediction system analyzes high-resolution imagery to identify key factors that influence property values, including:
                    </p>
                    <ul style="color: #ccc; text-align: left; margin-bottom: 30px;">
                        <li>Neighborhood development patterns</li>
                        <li>Infrastructure proximity and quality</li>
                        <li>Environmental factors and green spaces</li>
                        <li>Urban growth indicators</li>
                        <li>Transportation accessibility</li>
                    </ul>
                    <p style="color: #ccc; font-size: 0.9rem;">
                        The AI model processes this data to generate accurate price predictions with confidence intervals.
                    </p>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            // Animate modal appearance
            setTimeout(() => {
                modal.style.opacity = '1';
                modal.querySelector('div').style.transform = 'scale(1)';
            }, 10);
            
            // Close modal when clicking outside
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.remove();
                }
            });
        });
    }

    // Add scroll-based animations for better visual appeal
    function addScrollAnimations() {
        const elements = document.querySelectorAll('.section-title, .about-description, .contact-subtitle');
        
        elements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        });
        
        const titleObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        elements.forEach(element => {
            titleObserver.observe(element);
        });
    }

    addScrollAnimations();

    // Add subtle cursor trail effect
    let mouseX = 0, mouseY = 0;
    let trail = [];

    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Create trail effect
        if (trail.length > 10) {
            trail.shift();
        }
        
        trail.push({ x: mouseX, y: mouseY });
        
        // Update trail elements
        trail.forEach((point, index) => {
            const opacity = (index + 1) / trail.length * 0.3;
            const size = (index + 1) / trail.length * 3;
            
            // Create or update trail element
            let trailElement = document.getElementById(`trail-${index}`);
            if (!trailElement) {
                trailElement = document.createElement('div');
                trailElement.id = `trail-${index}`;
                trailElement.style.cssText = `
                    position: fixed;
                    width: ${size}px;
                    height: ${size}px;
                    background: #00d4ff;
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9999;
                    opacity: ${opacity};
                    transition: all 0.1s ease;
                `;
                document.body.appendChild(trailElement);
            }
            
            trailElement.style.left = point.x - size/2 + 'px';
            trailElement.style.top = point.y - size/2 + 'px';
        });
    });

    // Performance optimization: throttle scroll events
    let ticking = false;
    
    function updateOnScroll() {
        highlightNavLink();
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    });

    // Image upload functionality
    const uploadArea = document.getElementById('uploadArea');
    const imageUpload = document.getElementById('imageUpload');
    const uploadPreview = document.getElementById('uploadPreview');
    const previewImage = document.getElementById('previewImage');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const removeBtn = document.getElementById('removeBtn');
    const analysisResults = document.getElementById('analysisResults');

    // File input change handler
    if (imageUpload) {
        imageUpload.addEventListener('change', handleFileSelect);
    }

    // Drag and drop functionality
    if (uploadArea) {
        uploadArea.addEventListener('dragover', handleDragOver);
        uploadArea.addEventListener('dragleave', handleDragLeave);
        uploadArea.addEventListener('drop', handleDrop);
        uploadArea.addEventListener('click', () => imageUpload.click());
    }

    // Analyze button click handler
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', analyzeImage);
    }

    // Remove button click handler
    if (removeBtn) {
        removeBtn.addEventListener('click', removeImage);
    }

    function handleFileSelect(event) {
        const file = event.target.files[0];
        if (file && file.type.startsWith('image/')) {
            displayImagePreview(file);
        } else {
            alert('Please select a valid image file.');
        }
    }

    function handleDragOver(event) {
        event.preventDefault();
        uploadArea.classList.add('dragover');
    }

    function handleDragLeave(event) {
        event.preventDefault();
        uploadArea.classList.remove('dragover');
    }

    function handleDrop(event) {
        event.preventDefault();
        uploadArea.classList.remove('dragover');
        
        const files = event.dataTransfer.files;
        if (files.length > 0) {
            const file = files[0];
            if (file.type.startsWith('image/')) {
                displayImagePreview(file);
            } else {
                alert('Please drop a valid image file.');
            }
        }
    }

    function displayImagePreview(file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            previewImage.src = e.target.result;
            uploadArea.style.display = 'none';
            uploadPreview.style.display = 'grid';
            
            // Update image info
            document.getElementById('fileName').textContent = file.name;
            document.getElementById('fileSize').textContent = formatFileSize(file.size);
            
            // Get image dimensions
            const img = new Image();
            img.onload = function() {
                document.getElementById('fileDimensions').textContent = `${img.width} × ${img.height}`;
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    function analyzeImage() {
        // Show loading state
        analyzeBtn.innerHTML = '<span>Analyzing...</span>';
        analyzeBtn.disabled = true;
        
        // Simulate AI analysis
        setTimeout(() => {
            // Generate mock analysis results
            const results = generateMockResults();
            displayAnalysisResults(results);
            
            // Reset button
            analyzeBtn.innerHTML = '<span>Analyze Image</span><div class="button-arrow">→</div>';
            analyzeBtn.disabled = false;
        }, 3000);
    }

    function generateMockResults() {
        return {
            neighborhood: Math.floor(Math.random() * 40) + 60, // 60-100
            accessibility: Math.floor(Math.random() * 30) + 70, // 70-100
            greenSpace: Math.floor(Math.random() * 50) + 50, // 50-100
            predictedPrice: Math.floor(Math.random() * 500000) + 300000 // $300k-$800k
        };
    }

    function displayAnalysisResults(results) {
        document.getElementById('neighborhoodScore').textContent = results.neighborhood + '/100';
        document.getElementById('accessibilityScore').textContent = results.accessibility + '/100';
        document.getElementById('greenSpaceScore').textContent = results.greenSpace + '/100';
        document.getElementById('predictedPrice').textContent = '$' + results.predictedPrice.toLocaleString();
        
        analysisResults.style.display = 'block';
        analysisResults.scrollIntoView({ behavior: 'smooth' });
        
        // Add animation to result cards
        const resultCards = analysisResults.querySelectorAll('.result-card');
        resultCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            setTimeout(() => {
                card.style.transition = 'all 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }

    function removeImage() {
        uploadArea.style.display = 'block';
        uploadPreview.style.display = 'none';
        analysisResults.style.display = 'none';
        imageUpload.value = '';
        previewImage.src = '';
        
        // Reset all info fields
        document.getElementById('fileName').textContent = '-';
        document.getElementById('fileSize').textContent = '-';
        document.getElementById('fileDimensions').textContent = '-';
    }

    // Add loading animation for analyze button
    function addLoadingAnimation() {
        const button = document.querySelector('.analyze-button');
        if (button) {
            button.addEventListener('click', function() {
                if (!this.disabled) {
                    this.style.position = 'relative';
                    this.style.overflow = 'hidden';
                    
                    const loadingBar = document.createElement('div');
                    loadingBar.style.cssText = `
                        position: absolute;
                        top: 0;
                        left: -100%;
                        width: 100%;
                        height: 100%;
                        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
                        animation: loading 2s ease-in-out;
                    `;
                    
                    this.appendChild(loadingBar);
                    
                    setTimeout(() => {
                        if (loadingBar.parentNode) {
                            loadingBar.parentNode.removeChild(loadingBar);
                        }
                    }, 2000);
                }
            });
        }
    }

    addLoadingAnimation();

    // Add CSS for loading animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes loading {
            0% { left: -100%; }
            100% { left: 100%; }
        }
    `;
    document.head.appendChild(style);

    console.log('🚀 Satellite.AI website loaded successfully!');
    console.log('🛰️ Ready for property prediction analysis');
    console.log('📸 Image upload functionality initialized');

    /* ================= Rocket Cursor JS ================= */
    const rocketCursor = document.getElementById('rocket-cursor');
    if (rocketCursor) {
        let ignitionTimeout;
        let initialized = false;

        const showCursor = () => {
            if (!initialized) {
                rocketCursor.style.opacity = '1';
                initialized = true;
            }
        };

        const onMove = (e) => {
            showCursor();
            rocketCursor.style.top = e.clientY + 'px';
            rocketCursor.style.left = e.clientX + 'px';
            rocketCursor.classList.add('igniting');

            // fade out fire after movement stops
            clearTimeout(ignitionTimeout);
            ignitionTimeout = setTimeout(() => {
                rocketCursor.classList.remove('igniting');
            }, 120);
        };

        window.addEventListener('mousemove', onMove);

        // Hide native cursor for a fuller effect only on desktops
        const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        if (!isTouch) {
            document.body.style.cursor = 'none';
        }

        // Accessibility: restore cursor if reduced motion and user presses Escape
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.body.style.cursor = '';
                rocketCursor.style.display = 'none';
            }
        });
    }
});
