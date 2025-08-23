// Initialize Lucide icons
document.addEventListener('DOMContentLoaded', function() {
    lucide.createIcons();
    
    // Initialize all functionality
    initNavigation();
    initHeroAnimations();
    initVideoControls();
    initScrollAnimations();
    initContactForm();
});

// Navigation functionality
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('[data-scroll]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-scroll');
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Mobile menu toggle (basic implementation)
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            // Toggle mobile menu - you can expand this functionality
            this.classList.toggle('active');
        });
    }
}

// Hero section animations
function initHeroAnimations() {
    const heroContent = document.querySelector('.hero-content');
    const animatedElements = heroContent.querySelectorAll('.animate-fade-in-up');
    
    // Trigger animations on load
    setTimeout(() => {
        animatedElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }, 500);
}

// Video controls functionality
function initVideoControls() {
    const workVideos = document.querySelectorAll('.work-item video');
    const soundToggles = document.querySelectorAll('.sound-toggle');
    const mutedVideos = new Set();
    
    // Video hover effects
    workVideos.forEach(video => {
        const container = video.closest('.video-container');
        const workId = video.getAttribute('data-work-id');
        
        container.addEventListener('mouseenter', function() {
            video.currentTime = 0;
            video.play().catch(e => console.log('Video play failed:', e));
            
            if (!mutedVideos.has(workId)) {
                video.muted = false;
            }
        });
        
        container.addEventListener('mouseleave', function() {
            video.pause();
            video.muted = true;
        });
    });
    
    // Sound toggle functionality
    soundToggles.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const workId = this.getAttribute('data-work-id');
            const video = document.querySelector(`video[data-work-id="${workId}"]`);
            const icon = this.querySelector('i');
            
            if (video) {
                if (mutedVideos.has(workId)) {
                    mutedVideos.delete(workId);
                    video.muted = false;
                    icon.setAttribute('data-lucide', 'volume-2');
                } else {
                    mutedVideos.add(workId);
                    video.muted = true;
                    icon.setAttribute('data-lucide', 'volume-x');
                }
                
                // Refresh Lucide icons
                lucide.createIcons();
            }
        });
    });
}

// Scroll animations using Intersection Observer
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Add animation classes based on layout
                if (element.classList.contains('work-item')) {
                    const layout = element.getAttribute('data-layout');
                    const video = element.querySelector('.work-video');
                    const content = element.querySelector('.work-content');
                    
                    if (layout === 'left') {
                        video.classList.add('animate-slide-in-left');
                        content.classList.add('animate-slide-in-right');
                    } else {
                        video.classList.add('animate-slide-in-right');
                        content.classList.add('animate-slide-in-left');
                    }
                } else if (element.classList.contains('section-header')) {
                    element.classList.add('animate-fade-in-up');
                } else if (element.classList.contains('about-content')) {
                    const story = element.querySelector('.about-story');
                    const services = element.querySelector('.about-services');
                    
                    story.classList.add('animate-slide-in-left');
                    services.classList.add('animate-slide-in-right');
                } else if (element.classList.contains('stats-grid')) {
                    const stats = element.querySelectorAll('.stat-item');
                    stats.forEach((stat, index) => {
                        setTimeout(() => {
                            stat.classList.add('animate-scale-in');
                        }, index * 100);
                    });
                } else if (element.classList.contains('contact-content')) {
                    const form = element.querySelector('.contact-form-container');
                    const graphics = element.querySelector('.animated-graphics');
                    
                    form.classList.add('animate-slide-in-left');
                    if (graphics) {
                        graphics.classList.add('animate-slide-in-right');
                    }
                }
                
                // Stop observing once animated
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const elementsToObserve = [
        ...document.querySelectorAll('.work-item'),
        ...document.querySelectorAll('.section-header'),
        ...document.querySelectorAll('.about-content'),
        ...document.querySelectorAll('.stats-grid'),
        ...document.querySelectorAll('.contact-content')
    ];
    
    elementsToObserve.forEach(element => {
        observer.observe(element);
    });
}

// Contact form functionality
function initContactForm() {
    const form = document.getElementById('contactForm');
    const toast = document.getElementById('toast');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const name = formData.get('name');
        const email = formData.get('email');
        const description = formData.get('description');
        
        // Basic validation
        if (!name || !email || !description) {
            showToast('Please fill all fields', 'All fields are required to submit your inquiry.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast('Invalid email', 'Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate form submission
        showLoadingState(true);
        
        setTimeout(() => {
            showLoadingState(false);
            showToast('Message sent successfully!', "We'll get back to you within 24 hours.", 'success');
            form.reset();
        }, 1500);
    });
}

// Toast notification functionality
function showToast(title, description, type = 'success') {
    const toast = document.getElementById('toast');
    const toastTitle = toast.querySelector('.toast-title');
    const toastDescription = toast.querySelector('.toast-description');
    const toastIcon = toast.querySelector('.toast-icon');
    
    // Update content
    toastTitle.textContent = title;
    toastDescription.textContent = description;
    
    // Update icon based on type
    if (type === 'error') {
        toastIcon.setAttribute('data-lucide', 'x-circle');
        toastIcon.style.color = '#ef4444';
    } else {
        toastIcon.setAttribute('data-lucide', 'check-circle');
        toastIcon.style.color = '#10b981';
    }
    
    // Refresh Lucide icons
    lucide.createIcons();
    
    // Show toast
    toast.classList.add('show');
    
    // Hide after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// Loading state for form submission
function showLoadingState(loading) {
    const submitBtn = document.querySelector('#contactForm button[type="submit"]');
    const btnText = submitBtn.querySelector('span') || submitBtn;
    const btnIcon = submitBtn.querySelector('i');
    
    if (loading) {
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        if (btnIcon) {
            btnIcon.setAttribute('data-lucide', 'loader-2');
            btnIcon.style.animation = 'spin 1s linear infinite';
        }
        // Create spinner animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    } else {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        if (btnIcon) {
            btnIcon.setAttribute('data-lucide', 'send');
            btnIcon.style.animation = '';
        }
    }
    
    // Refresh Lucide icons
    lucide.createIcons();
}

// Utility function for smooth animations
function animateOnScroll() {
    const elements = document.querySelectorAll('[data-animate]');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animate');
        }
    });
}

// Additional scroll effects
window.addEventListener('scroll', function() {
    // Parallax effect for hero video
    const scrolled = window.pageYOffset;
    const heroVideo = document.querySelector('.hero-video');
    
    if (heroVideo) {
        const rate = scrolled * -0.5;
        heroVideo.style.transform = `translateY(${rate}px)`;
    }
    
    // Animate elements on scroll
    animateOnScroll();
});

// Resize handler for responsive behavior
window.addEventListener('resize', function() {
    // Handle any resize-specific logic here
    const isMobile = window.innerWidth < 768;
    
    // Pause all videos on mobile to save bandwidth
    if (isMobile) {
        document.querySelectorAll('video').forEach(video => {
            video.pause();
        });
    }
});

// Performance optimization: Intersection Observer for videos
function initVideoOptimization() {
    const videoObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            const video = entry.target;
            
            if (entry.isIntersecting) {
                // Load video when it comes into view
                if (video.dataset.src) {
                    video.src = video.dataset.src;
                    video.load();
                }
            } else {
                // Pause video when out of view
                video.pause();
            }
        });
    }, {
        threshold: 0.25
    });
    
    // Observe all work videos
    document.querySelectorAll('.work-item video').forEach(video => {
        videoObserver.observe(video);
    });
}

// Initialize video optimization
document.addEventListener('DOMContentLoaded', function() {
    initVideoOptimization();
});

// Add custom cursor effect (optional enhancement)
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: var(--primary);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        mix-blend-mode: difference;
        transition: transform 0.1s ease;
        opacity: 0;
    `;
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', function(e) {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
        cursor.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', function() {
        cursor.style.opacity = '0';
    });
    
    // Scale cursor on hover over interactive elements
    document.querySelectorAll('a, button, .video-container').forEach(element => {
        element.addEventListener('mouseenter', function() {
            cursor.style.transform = 'scale(2)';
        });
        
        element.addEventListener('mouseleave', function() {
            cursor.style.transform = 'scale(1)';
        });
    });
}

// Initialize custom cursor on desktop only
if (window.innerWidth > 1024) {
    document.addEventListener('DOMContentLoaded', initCustomCursor);
}


document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Collect form data
    const formData = {
      name: contactForm.name.value.trim(),
      email: contactForm.email.value.trim(),
      description: contactForm.description.value.trim(),
    };

    // Basic validation
    if (!formData.name || !formData.email || !formData.description) {
      formStatus.textContent = "❌ Please fill in all fields.";
      formStatus.style.color = "red";
      return;
    }

    formStatus.textContent = "⏳ Sending...";
    formStatus.style.color = "#333";

    try {
      const res = await fetch("https://editkaro.onrender.com/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        formStatus.textContent = "✅ Message sent successfully!";
        formStatus.style.color = "green";
        contactForm.reset();
      } else {
        throw new Error(data.error || "Failed to send message");
      }
    } catch (error) {
      console.error("Error:", error);
      formStatus.textContent = "❌ Failed to send. Please try again.";
      formStatus.style.color = "red";
    }
  });
});
