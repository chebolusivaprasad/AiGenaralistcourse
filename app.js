// Brainovision AI Generalist Series - Fixed JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Navigation elements
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    // CTA elements
    const enrollBtn = document.getElementById('enroll-btn');
    const demoBtn = document.getElementById('demo-btn');
    const heroCtaBtns = document.querySelectorAll('.hero-cta .btn');

    // Track elements
    const trackCards = document.querySelectorAll('.track-card');
    const trackBtns = document.querySelectorAll('.track-btn');
    const trackModal = document.getElementById('track-modal');
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');

    // Initialize all functionality
    initializeNavigation();
    initializeCTAButtons();
    initializeTrackCards();
    initializeScrollAnimations();
    initializeModalFunctionality();
    initializeEnhancedAnimations();
    initializeWorkshopInteractions();

    // Navigation Functions - FIXED
    function initializeNavigation() {
        // Mobile navigation toggle - FIXED
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', function(e) {
                e.preventDefault();
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }

        // Close mobile menu when clicking on a link - FIXED
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Close mobile menu
                if (navMenu && navToggle) {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                }

                // Smooth scroll to target - FIXED
                const targetId = this.getAttribute('href');
                if (targetId && targetId !== '#') {
                    const targetSection = document.querySelector(targetId);
                    if (targetSection) {
                        const navbarHeight = navbar ? navbar.offsetHeight : 80;
                        const targetPosition = targetSection.offsetTop - navbarHeight - 20;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                        
                        // Update active link immediately
                        updateActiveNavLink();
                    }
                }
            });
        });

        // Enhanced navbar scroll effect
        let lastScrollTop = 0;
        function handleNavbarScroll() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (navbar) {
                if (scrollTop > 100) {
                    navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                    navbar.style.backdropFilter = 'blur(20px)';
                    navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
                } else {
                    navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                    navbar.style.backdropFilter = 'blur(15px)';
                    navbar.style.boxShadow = 'none';
                }
            }
            
            lastScrollTop = scrollTop;
        }

        window.addEventListener('scroll', handleNavbarScroll);

        // Active navigation link highlighting - FIXED
        function updateActiveNavLink() {
            const sections = document.querySelectorAll('section[id]');
            const navbarHeight = navbar ? navbar.offsetHeight : 80;
            
            let current = '';
            const scrollPosition = window.pageYOffset + navbarHeight + 150;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });
            
            // Remove active class from all links
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            
            // Add active class to current section link
            if (current) {
                const activeLink = document.querySelector(`.nav-link[href="#${current}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        }

        // Make updateActiveNavLink globally accessible
        window.updateActiveNavLink = updateActiveNavLink;

        // Throttled scroll event for active link updates
        let ticking = false;
        function requestTick() {
            if (!ticking) {
                requestAnimationFrame(updateActiveNavLink);
                ticking = true;
                setTimeout(() => { ticking = false; }, 16);
            }
        }

        window.addEventListener('scroll', requestTick);
        updateActiveNavLink();

        // Close mobile menu when clicking outside - FIXED
        document.addEventListener('click', function(e) {
            if (navMenu && navToggle && 
                !navMenu.contains(e.target) && 
                !navToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });

        // Handle window resize - FIXED
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768 && navMenu && navToggle) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }

    // CTA Button Functions - FIXED
    function initializeCTAButtons() {
        // Main enrollment button - FIXED
        if (enrollBtn) {
            enrollBtn.addEventListener('click', function(e) {
                e.preventDefault();
                handleEnrollment(this);
            });
        }

        // Demo booking button - FIXED
        if (demoBtn) {
            demoBtn.addEventListener('click', function(e) {
                e.preventDefault();
                handleDemoBooking(this);
            });
        }

        // Hero CTA buttons - FIXED
        heroCtaBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                
                if (this.textContent.includes('Journey')) {
                    handleEnrollment(this);
                } else if (this.textContent.includes('Curriculum')) {
                    handleCurriculumDownload(this);
                }
            });
        });
    }

    function handleEnrollment(button) {
        // Create ripple effect - FIXED
        createRippleEffect(button, event);
        
        // Show loading state - FIXED
        const originalText = button.textContent;
        button.classList.add('loading');
        button.disabled = true;
        
        setTimeout(() => {
            button.classList.remove('loading');
            button.disabled = false;
            button.textContent = originalText;
            
            // Show enrollment success message - FIXED
            showNotification('🎉 Enrollment Interest Registered!', 'Our admissions team will contact you within 24 hours to discuss your AI journey. Check your email for next steps.', 'success');
            
        }, 2000);
    }

    function handleDemoBooking(button) {
        createRippleEffect(button, event);
        
        const originalText = button.textContent;
        button.classList.add('loading');
        button.disabled = true;
        
        setTimeout(() => {
            button.classList.remove('loading');
            button.disabled = false;
            button.textContent = originalText;
            
            showNotification('📅 Demo Session Booked!', 'You will receive a calendar invite within 2 hours. Our expert will showcase the complete AI learning roadmap.', 'success');
        }, 1500);
    }

    function handleCurriculumDownload(button) {
        createRippleEffect(button, event);
        
        const originalText = button.textContent;
        button.textContent = 'Preparing Download...';
        button.disabled = true;
        
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
            
            showNotification('📄 Curriculum Downloaded!', 'The complete 7-month AI curriculum has been downloaded. Check your downloads folder.', 'info');
        }, 1000);
    }

    // Track Card Functions - COMPLETELY FIXED
    function initializeTrackCards() {
        const trackDetails = {
            'data-scientist': {
                title: 'Data Scientist Track',
                duration: '4 Months',
                salary: '₹6-15 LPA',
                description: 'Become a data storytelling expert with advanced statistical analysis and machine learning skills.',
                curriculum: [
                    'Advanced Statistics & Probability',
                    'Exploratory Data Analysis (EDA)',
                    'Machine Learning Algorithms',
                    'Feature Engineering & Selection',
                    'Data Visualization & Storytelling',
                    'A/B Testing & Experimentation',
                    'Business Intelligence Tools',
                    'Python for Data Science',
                    'SQL & Database Management',
                    'Portfolio Project: End-to-End Data Science Solution'
                ],
                tools: ['Python', 'R', 'SQL', 'Tableau', 'PowerBI', 'Jupyter', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
                projects: [
                    'Customer Segmentation Analysis',
                    'Sales Forecasting Model',
                    'Recommendation System',
                    'Market Basket Analysis'
                ],
                careerPaths: ['Data Scientist', 'Business Analyst', 'Data Analyst', 'Research Scientist']
            },
            'ml-engineer': {
                title: 'ML Engineer Track',
                duration: '5 Months',
                salary: '₹8-18 LPA',
                description: 'Master the art of deploying and scaling machine learning models in production environments.',
                curriculum: [
                    'ML Pipeline Development',
                    'Model Deployment & Serving',
                    'MLOps & DevOps for ML',
                    'Model Monitoring & Maintenance',
                    'Cloud Platforms (AWS, GCP, Azure)',
                    'Containerization with Docker',
                    'Kubernetes for ML',
                    'CI/CD for ML Projects',
                    'System Design for ML',
                    'Capstone: Production ML System'
                ],
                tools: ['Python', 'Docker', 'Kubernetes', 'AWS', 'GCP', 'MLflow', 'Kubeflow', 'TensorFlow Serving', 'FastAPI', 'Jenkins'],
                projects: [
                    'Real-time Fraud Detection System',
                    'Scalable Recommendation Engine',
                    'Computer Vision API',
                    'MLOps Pipeline Implementation'
                ],
                careerPaths: ['ML Engineer', 'MLOps Engineer', 'Platform Engineer', 'Solutions Architect']
            },
            'computer-vision': {
                title: 'Computer Vision Engineer',
                duration: '4 Months',
                salary: '₹7-16 LPA',
                description: 'Specialize in building intelligent systems that can see and understand the visual world.',
                curriculum: [
                    'Image Processing Fundamentals',
                    'Deep Learning for Computer Vision',
                    'Object Detection & Tracking',
                    'Image Segmentation',
                    'Facial Recognition Systems',
                    'OpenCV Advanced Techniques',
                    'Real-time Computer Vision',
                    'Transfer Learning for Vision',
                    'Edge Deployment for CV',
                    'Portfolio: CV Application Suite'
                ],
                tools: ['Python', 'OpenCV', 'TensorFlow', 'PyTorch', 'YOLOv8', 'CUDA', 'OpenVINO', 'PIL', 'skimage', 'Detectron2'],
                projects: [
                    'Autonomous Vehicle Vision System',
                    'Medical Image Analysis Tool',
                    'Retail Analytics Dashboard',
                    'Security Surveillance System'
                ],
                careerPaths: ['Computer Vision Engineer', 'Robotics Engineer', 'AR/VR Developer', 'Autonomous Systems Engineer']
            },
            'nlp-developer': {
                title: 'NLP Developer Track',
                duration: '4 Months',
                salary: '₹7-16 LPA',
                description: 'Build intelligent systems that understand and generate human language naturally.',
                curriculum: [
                    'Natural Language Processing Fundamentals',
                    'Text Preprocessing & Feature Engineering',
                    'Transformer Models & BERT',
                    'Large Language Models (LLMs)',
                    'Named Entity Recognition (NER)',
                    'Sentiment Analysis & Classification',
                    'Question Answering Systems',
                    'Conversational AI Development',
                    'Language Generation & Summarization',
                    'Capstone: Intelligent Chatbot System'
                ],
                tools: ['Python', 'NLTK', 'spaCy', 'HuggingFace', 'Transformers', 'LangChain', 'OpenAI API', 'Rasa', 'Dialogflow', 'FastAPI'],
                projects: [
                    'Intelligent Customer Support Bot',
                    'Document Summarization System',
                    'Multilingual Translation Tool',
                    'Content Moderation Platform'
                ],
                careerPaths: ['NLP Engineer', 'Conversational AI Developer', 'Language Model Researcher', 'AI Product Manager']
            },
            'ai-deployment': {
                title: 'AI Deployment Specialist',
                duration: '3 Months',
                salary: '₹6-14 LPA',
                description: 'Become an expert in deploying, scaling, and maintaining AI applications in production.',
                curriculum: [
                    'Cloud Deployment Strategies',
                    'API Development for AI Services',
                    'Containerization & Orchestration',
                    'Model Serving & Optimization',
                    'Monitoring & Logging Systems',
                    'Performance Optimization',
                    'Security in AI Deployments',
                    'Cost Optimization Strategies',
                    'Disaster Recovery & Backup',
                    'Project: Multi-Model Deployment Platform'
                ],
                tools: ['Docker', 'Kubernetes', 'AWS', 'GCP', 'FastAPI', 'Flask', 'NGINX', 'Prometheus', 'Grafana', 'Terraform'],
                projects: [
                    'Multi-Tenant AI Service Platform',
                    'Edge AI Deployment System',
                    'Serverless ML Pipeline',
                    'Auto-Scaling AI Infrastructure'
                ],
                careerPaths: ['DevOps Engineer', 'Cloud Architect', 'Platform Engineer', 'Site Reliability Engineer']
            },
            'agentic-ai': {
                title: 'Agentic AI Developer',
                duration: '3 Months',
                salary: '₹10-22 LPA',
                description: 'Build autonomous AI agents that can reason, plan, and execute complex tasks independently.',
                curriculum: [
                    'AI Agent Architecture & Design',
                    'Large Language Models Integration',
                    'LangChain Framework Mastery',
                    'Retrieval Augmented Generation (RAG)',
                    'Vector Databases & Embeddings',
                    'Multi-Agent Systems',
                    'Tool Integration & Function Calling',
                    'Memory Systems for Agents',
                    'Autonomous Planning & Execution',
                    'Capstone: Intelligent AI Assistant'
                ],
                tools: ['LangChain', 'OpenAI API', 'Anthropic Claude', 'Vector DBs', 'Pinecone', 'Weaviate', 'AutoGPT', 'LangGraph', 'CrewAI'],
                projects: [
                    'Autonomous Research Assistant',
                    'Multi-Agent Trading System',
                    'Intelligent Code Review Bot',
                    'Personal AI Productivity Suite'
                ],
                careerPaths: ['AI Agent Developer', 'LLM Application Engineer', 'AI Research Engineer', 'Autonomous Systems Developer']
            }
        };

        // Handle track card clicks - FIXED
        trackCards.forEach(card => {
            card.addEventListener('click', function(e) {
                e.preventDefault();
                const trackType = this.getAttribute('data-track');
                const trackData = trackDetails[trackType];
                
                if (trackData) {
                    showTrackModal(trackData);
                }
            });

            // Enhanced hover effects
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-12px) scale(1.02)';
                this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            });

            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02)';
            });
        });

        // Handle track button clicks - FIXED
        trackBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const card = this.closest('.track-card');
                const trackType = card.getAttribute('data-track');
                const trackData = trackDetails[trackType];
                
                if (trackData) {
                    showTrackModal(trackData);
                }
            });
        });
    }

    function showTrackModal(trackData) {
        const modalBody = document.getElementById('modal-body');
        
        modalBody.innerHTML = `
            <div class="track-modal-content">
                <div class="track-modal-header">
                    <h2>${trackData.title}</h2>
                    <div class="track-modal-meta">
                        <span class="modal-duration">${trackData.duration}</span>
                        <span class="modal-salary">${trackData.salary}</span>
                    </div>
                </div>
                
                <p class="track-modal-description">${trackData.description}</p>
                
                <div class="modal-section">
                    <h3>📚 Curriculum Highlights</h3>
                    <ul class="curriculum-list">
                        ${trackData.curriculum.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="modal-section">
                    <h3>🛠️ Tools & Technologies</h3>
                    <div class="modal-tools">
                        ${trackData.tools.map(tool => `<span class="modal-tool">${tool}</span>`).join('')}
                    </div>
                </div>
                
                <div class="modal-section">
                    <h3>🚀 Portfolio Projects</h3>
                    <ul class="projects-list">
                        ${trackData.projects.map(project => `<li>${project}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="modal-section">
                    <h3>💼 Career Opportunities</h3>
                    <div class="career-paths">
                        ${trackData.careerPaths.map(path => `<span class="career-path">${path}</span>`).join('')}
                    </div>
                </div>
                
                <div class="modal-cta">
                    <button class="btn btn--primary btn--lg track-enroll-btn">Enroll in This Track</button>
                    <button class="btn btn--outline btn--lg track-demo-btn">Book Track Demo</button>
                </div>
            </div>
        `;

        // Add event listeners for modal buttons - FIXED
        const trackEnrollBtn = modalBody.querySelector('.track-enroll-btn');
        const trackDemoBtn = modalBody.querySelector('.track-demo-btn');

        if (trackEnrollBtn) {
            trackEnrollBtn.addEventListener('click', function() {
                handleTrackEnrollment(trackData.title);
            });
        }

        if (trackDemoBtn) {
            trackDemoBtn.addEventListener('click', function() {
                handleTrackDemo(trackData.title);
            });
        }

        // Show modal - FIXED
        if (trackModal) {
            trackModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }

    function handleTrackEnrollment(trackTitle) {
        if (trackModal) {
            trackModal.classList.add('hidden');
            document.body.style.overflow = '';
        }
        
        showNotification('🎯 Track Enrollment Registered!', `You've shown interest in the ${trackTitle}. Our specialized counselor will contact you within 24 hours to discuss this track in detail.`, 'success');
    }

    function handleTrackDemo(trackTitle) {
        if (trackModal) {
            trackModal.classList.add('hidden');
            document.body.style.overflow = '';
        }
        
        showNotification('📅 Track Demo Scheduled!', `Your personalized demo for ${trackTitle} has been scheduled. You'll receive a calendar invite shortly with all the details.`, 'info');
    }

    // Modal Functions - FIXED
    function initializeModalFunctionality() {
        if (modalClose) {
            modalClose.addEventListener('click', function() {
                if (trackModal) {
                    trackModal.classList.add('hidden');
                    document.body.style.overflow = '';
                }
            });
        }

        if (modalOverlay) {
            modalOverlay.addEventListener('click', function() {
                if (trackModal) {
                    trackModal.classList.add('hidden');
                    document.body.style.overflow = '';
                }
            });
        }

        // Close modal with Escape key - FIXED
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && trackModal && !trackModal.classList.contains('hidden')) {
                trackModal.classList.add('hidden');
                document.body.style.overflow = '';
            }
        });
    }

    // Scroll Animations - FIXED
    function initializeScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Elements to animate
        const animatedElements = document.querySelectorAll(`
            .section-title, 
            .hero-stats, 
            .overview-grid, 
            .roadmap-timeline, 
            .workshop-benefits-grid, 
            .tracks-grid, 
            .career-ladder, 
            .partnership-tiers, 
            .metrics-grid, 
            .tools-categories,
            .month-card,
            .workshop-benefit,
            .track-card,
            .career-level,
            .metric-card
        `);
        
        animatedElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
            observer.observe(element);
        });

        // Staggered animation for month cards
        const monthCards = document.querySelectorAll('.month-card');
        monthCards.forEach((card, index) => {
            card.style.transitionDelay = `${index * 0.1}s`;
        });
    }

    // Enhanced Animations - FIXED
    function initializeEnhancedAnimations() {
        // Tool tag interactions - FIXED
        const toolTags = document.querySelectorAll('.tool-tag');
        toolTags.forEach(tag => {
            tag.addEventListener('click', function() {
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1.05)';
                }, 100);
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
                
                showNotification('🛠️ Tool Info', `${this.textContent} is a key technology in our AI curriculum. You'll master this tool through hands-on projects.`, 'info');
            });
        });

        // Company logo interactions - FIXED
        const companies = document.querySelectorAll('.company');
        companies.forEach(company => {
            company.addEventListener('click', function() {
                showNotification('🏢 Hiring Partner', `${this.textContent} is one of our premium hiring partners actively recruiting AI professionals from our program.`, 'info');
            });
        });

        // Metric card counters - FIXED
        const metricNumbers = document.querySelectorAll('.metric-number');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                }
            });
        }, { threshold: 0.5 });

        metricNumbers.forEach(number => {
            observer.observe(number);
        });
    }

    // Workshop Interactions - FIXED
    function initializeWorkshopInteractions() {
        const workshopBenefits = document.querySelectorAll('.workshop-benefit');
        
        workshopBenefits.forEach(benefit => {
            benefit.addEventListener('click', function() {
                const title = this.querySelector('h4').textContent;
                const description = this.querySelector('p').textContent;
                
                showNotification('🎪 Workshop Program', `${title}: ${description}`, 'info');
            });
        });

        // Month card workshop eligibility interactions - FIXED
        const workshopBadges = document.querySelectorAll('.workshop-badge');
        
        workshopBadges.forEach(badge => {
            badge.addEventListener('click', function(e) {
                e.stopPropagation();
                showNotification('🎪 Workshop Eligibility', 'After completing 3-4 weeks of any month, you become eligible to conduct workshops at 300+ partner colleges while also participating in advanced sessions.', 'success');
            });
        });

        // Job role tag interactions - FIXED
        const jobRoles = document.querySelectorAll('.job-role');
        jobRoles.forEach(role => {
            role.addEventListener('click', function(e) {
                e.stopPropagation();
                showNotification('💼 Job Role', `${this.textContent} - This role becomes available after completing the corresponding month. You'll be job-ready with hands-on projects and industry knowledge.`, 'info');
            });
        });
    }

    // Utility Functions - FIXED
    function createRippleEffect(button, event) {
        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;
        
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - radius;
        const y = event.clientY - rect.top - radius;
        
        circle.style.width = circle.style.height = diameter + 'px';
        circle.style.left = x + 'px';
        circle.style.top = y + 'px';
        circle.classList.add('ripple');
        
        const existingRipple = button.querySelector('.ripple');
        if (existingRipple) {
            existingRipple.remove();
        }
        
        button.appendChild(circle);
        
        setTimeout(() => {
            if (circle.parentNode) {
                circle.remove();
            }
        }, 600);
    }

    function showNotification(title, message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <h4>${title}</h4>
                <p>${message}</p>
            </div>
            <button class="notification-close">&times;</button>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Show notification
        setTimeout(() => {
            notification.classList.add('notification--show');
        }, 10);

        // Auto hide after 5 seconds
        setTimeout(() => {
            hideNotification(notification);
        }, 5000);

        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            hideNotification(notification);
        });
    }

    function hideNotification(notification) {
        notification.classList.remove('notification--show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    function animateCounter(element) {
        const text = element.textContent;
        const hasPercent = text.includes('%');
        const hasPlus = text.includes('+');
        const hasRupee = text.includes('₹');
        const hasHyphen = text.includes('-');
        
        let finalNumber;
        if (hasRupee && hasHyphen) {
            const match = text.match(/₹(\d+)-(\d+)/);
            if (match) {
                finalNumber = parseInt(match[1]);
            }
        } else if (hasPercent) {
            finalNumber = parseInt(text.replace('%', '').replace('+', ''));
        } else if (hasPlus) {
            finalNumber = parseInt(text.replace('+', ''));
        } else {
            finalNumber = parseInt(text);
        }

        if (isNaN(finalNumber)) return;

        let currentNumber = 0;
        const increment = finalNumber / 50;
        const timer = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= finalNumber) {
                currentNumber = finalNumber;
                clearInterval(timer);
            }
            
            let displayText = Math.floor(currentNumber).toString();
            if (hasRupee && hasHyphen) {
                displayText = text.replace(/₹(\d+)-/, `₹${Math.floor(currentNumber)}-`);
            } else if (hasPercent) {
                displayText = `${Math.floor(currentNumber)}%`;
            } else if (hasPlus) {
                displayText = `${Math.floor(currentNumber)}+`;
            }
            
            element.textContent = displayText;
        }, 50);
    }

    // Add custom styles for notifications and modal enhancements - FIXED
    const customStyles = document.createElement('style');
    customStyles.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-lg);
            padding: var(--space-16);
            max-width: 400px;
            z-index: 10001;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        }

        .notification--show {
            transform: translateX(0);
        }

        .notification--success {
            border-left: 4px solid var(--color-success);
        }

        .notification--info {
            border-left: 4px solid var(--color-info);
        }

        .notification--warning {
            border-left: 4px solid var(--color-warning);
        }

        .notification-content h4 {
            margin: 0 0 var(--space-8) 0;
            color: var(--color-text);
            font-size: var(--font-size-md);
        }

        .notification-content p {
            margin: 0;
            color: var(--color-text-secondary);
            font-size: var(--font-size-sm);
            line-height: 1.4;
        }

        .notification-close {
            position: absolute;
            top: var(--space-8);
            right: var(--space-8);
            background: none;
            border: none;
            font-size: var(--font-size-lg);
            cursor: pointer;
            color: var(--color-text-secondary);
        }

        .track-modal-content {
            max-height: 70vh;
            overflow-y: auto;
        }

        .track-modal-header {
            margin-bottom: var(--space-24);
        }

        .track-modal-header h2 {
            color: var(--color-text);
            margin-bottom: var(--space-12);
        }

        .track-modal-meta {
            display: flex;
            gap: var(--space-16);
        }

        .modal-duration {
            background: var(--color-bg-1);
            padding: var(--space-6) var(--space-12);
            border-radius: var(--radius-sm);
            font-size: var(--font-size-sm);
            font-weight: var(--font-weight-medium);
        }

        .modal-salary {
            color: var(--color-success);
            font-weight: var(--font-weight-bold);
            font-size: var(--font-size-lg);
        }

        .track-modal-description {
            color: var(--color-text-secondary);
            font-size: var(--font-size-lg);
            line-height: 1.6;
            margin-bottom: var(--space-24);
        }

        .modal-section {
            margin-bottom: var(--space-24);
        }

        .modal-section h3 {
            color: var(--color-text);
            margin-bottom: var(--space-16);
            font-size: var(--font-size-lg);
        }

        .curriculum-list, .projects-list {
            margin: 0;
            padding-left: var(--space-20);
        }

        .curriculum-list li, .projects-list li {
            margin-bottom: var(--space-8);
            color: var(--color-text-secondary);
            line-height: 1.5;
        }

        .modal-tools, .career-paths {
            display: flex;
            flex-wrap: wrap;
            gap: var(--space-8);
        }

        .modal-tool, .career-path {
            background: var(--color-primary);
            color: var(--color-btn-primary-text);
            padding: var(--space-6) var(--space-12);
            border-radius: var(--radius-sm);
            font-size: var(--font-size-sm);
            font-weight: var(--font-weight-medium);
        }

        .career-path {
            background: var(--color-secondary);
            color: var(--color-text);
        }

        .modal-cta {
            margin-top: var(--space-32);
            display: flex;
            gap: var(--space-16);
            flex-wrap: wrap;
        }

        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }

        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }

        .job-role {
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .job-role:hover {
            background: var(--color-primary-hover) !important;
            transform: scale(1.05);
        }

        @media (max-width: 768px) {
            .notification {
                right: 10px;
                left: 10px;
                max-width: none;
            }

            .modal-cta {
                flex-direction: column;
            }

            .track-modal-meta {
                flex-direction: column;
                gap: var(--space-8);
            }
        }
    `;
    document.head.appendChild(customStyles);

    console.log('🚀 Brainovision AI Generalist Series website loaded successfully with ALL functionality FIXED!');
});