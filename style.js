document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 1. Mouse Follower Glow Effect
  const glowCursor = document.getElementById('glow-cursor');
  document.addEventListener('mousemove', (e) => {
    glowCursor.style.left = `${e.clientX}px`;
    glowCursor.style.top = `${e.clientY}px`;
  });

  // 2. Navigation Scroll Change
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 3. Mobile Navigation Menu Toggle
  const navBtn = document.getElementById('nav-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('nav a');

  if (navBtn && navMenu) {
    navBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = navBtn.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('active')) {
          icon.setAttribute('data-lucide', 'x');
        } else {
          icon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
      }
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = navBtn.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', 'menu');
          lucide.createIcons();
        }
      });
    });
  }

  // 4. Typewriter Effect
  const typewriterElement = document.getElementById('typewriter');
  const words = ['Full Stack Developer', 'Cloud Engineer', 'UI/UX Enthusiast', 'Problem Solver'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
      typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 150;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      // Hold state before deleting
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  if (typewriterElement) {
    type();
  }

  // 5. Active Nav Link on Scroll
  const sections = document.querySelectorAll('section');
  
  function activeMenu() {
    let len = sections.length;
    while(--len && window.scrollY + 150 < sections[len].offsetTop) {}
    navLinks.forEach(ltx => ltx.classList.remove('active'));
    if (navLinks[len]) {
      navLinks[len].classList.add('active');
    }
  }
  
  activeMenu();
  window.addEventListener('scroll', activeMenu);

  // 6. Intersection Observer for Scroll Reveal & Skill Progress Bar Animate
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Trigger skill bars animation if inside this section
        const skillBars = entry.target.querySelectorAll('.skill-bar-fill');
        const percentages = entry.target.querySelectorAll('.skill-percentage');
        
        skillBars.forEach((bar, index) => {
          const targetWidth = bar.getAttribute('data-width');
          bar.style.width = targetWidth;
          
          // Animate percentage numbers
          const pTag = percentages[index];
          if (pTag) {
            const targetVal = parseInt(pTag.getAttribute('data-val'));
            let currentVal = 0;
            const duration = 1500; // Match CSS transition
            const stepTime = Math.abs(Math.floor(duration / targetVal));
            const timer = setInterval(() => {
              currentVal++;
              pTag.textContent = `${currentVal}%`;
              if (currentVal >= targetVal) {
                clearInterval(timer);
              }
            }, stepTime);
          }
        });
        
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // 7. Contact Form Handling
  const contactForm = document.getElementById('portfolio-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Mengirim... <i data-lucide="loader" class="spin"></i>';
      lucide.createIcons();
      
      // Simulate form submission delay
      setTimeout(() => {
        // Show success state
        alert('Terima kasih! Pesan Anda berhasil terkirim. Saya akan segera menghubungi Anda kembali.');
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        lucide.createIcons();
      }, 1500);
    });
  }
});
