/* ==========================================================================
   CLEAN AI PORTFOLIO LOGIC LAYER
   Baranidharan S | AI Full Stack Developer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initCustomCursor();
  initCanvasParticles();
  initTypingAnimation();
  initNavbarScroll();
  initRobotAssistant();
  initScrollReveals();
  initCertificateCarousel();
  initMagneticAndRipple();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. SYSTEM THEME MANAGEMENT
   -------------------------------------------------------------------------- */
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem('theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  
  if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
    document.body.classList.remove('dark-theme');
    document.body.classList.add('light-theme');
  } else {
    document.body.classList.remove('light-theme');
    document.body.classList.add('dark-theme');
  }

  toggleBtn.addEventListener('click', () => {
    document.body.classList.add('no-transitions');
    
    if (document.body.classList.contains('dark-theme')) {
      document.body.classList.remove('dark-theme');
      document.body.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.classList.remove('light-theme');
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    }

    setTimeout(() => {
      document.body.classList.remove('no-transitions');
    }, 100);
  });
}

/* --------------------------------------------------------------------------
   2. CUSTOM CURSOR & SPOTLIGHT
   -------------------------------------------------------------------------- */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const spotlight = document.getElementById('cursor-spotlight');
  if (!cursor || !spotlight) return;

  const isMobile = window.matchMedia('(max-width: 1024px)').matches || 
                   ('ontouchstart' in window) || 
                   (navigator.maxTouchPoints > 0);

  if (isMobile) {
    cursor.style.display = 'none';
    spotlight.style.display = 'none';
    return;
  }

  spotlight.style.display = 'block';

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  let spotlightX = 0;
  let spotlightY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;

    spotlightX += (mouseX - spotlightX) * 0.08;
    spotlightY += (mouseY - spotlightY) * 0.08;
    spotlight.style.left = `${spotlightX}px`;
    spotlight.style.top = `${spotlightY}px`;

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  const hoverables = document.querySelectorAll('a, button, .btn, .tool-card, input, textarea, .carousel-nav-btn, #robot-card');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
      cursor.style.backgroundColor = 'var(--color-text)';
      cursor.style.mixBlendMode = 'difference';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.backgroundColor = 'var(--color-accent)';
      cursor.style.mixBlendMode = 'normal';
    });
  });
}

/* --------------------------------------------------------------------------
   3. CANVAS PARTICLE SYSTEM
   -------------------------------------------------------------------------- */
function initCanvasParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  }

  class Particle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.baseX = x;
      this.baseY = y;
      this.size = Math.random() * 2 + 1;
      this.density = (Math.random() * 30) + 15;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
    }

    draw() {
      const isDark = document.body.classList.contains('dark-theme');
      ctx.fillStyle = isDark ? 'rgba(230, 213, 191, 0.25)' : 'rgba(18, 61, 70, 0.15)';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      const dxBase = this.x - this.baseX;
      const dyBase = this.y - this.baseY;
      if (Math.abs(dxBase) > 50) this.vx = -this.vx;
      if (Math.abs(dyBase) > 50) this.vy = -this.vy;

      if (mouse.x !== null) {
        let dxMouse = mouse.x - this.x;
        let dyMouse = mouse.y - this.y;
        let distance = Math.hypot(dxMouse, dyMouse);
        
        if (distance < mouse.radius) {
          let forceDirectionX = dxMouse / distance;
          let forceDirectionY = dyMouse / distance;
          let force = (mouse.radius - distance) / mouse.radius;
          let directionX = forceDirectionX * force * this.density * 0.25;
          let directionY = forceDirectionY * force * this.density * 0.25;
          
          this.x += directionX;
          this.y += directionY;
        }
      }
    }
  }

  function initParticles() {
    particles = [];
    const particleCount = Math.floor((canvas.width * canvas.height) / 18000);
    const cappedCount = Math.min(particleCount, 120);
    
    for (let i = 0; i < cappedCount; i++) {
      let x = Math.random() * canvas.width;
      let y = Math.random() * canvas.height;
      particles.push(new Particle(x, y));
    }
  }

  function connectParticles() {
    const isDark = document.body.classList.contains('dark-theme');
    const strokeStyle = isDark ? 'rgba(230, 213, 191, 0.04)' : 'rgba(18, 61, 70, 0.03)';
    const maxDistance = 110;

    for (let a = 0; a < particles.length; a++) {
      for (let b = a; b < particles.length; b++) {
        let dx = particles[a].x - particles[b].x;
        let dy = particles[a].y - particles[b].y;
        let dist = Math.hypot(dx, dy);

        if (dist < maxDistance) {
          ctx.strokeStyle = strokeStyle;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    connectParticles();
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  resizeCanvas();
  animate();
}

/* --------------------------------------------------------------------------
   4. TYPING ANIMATION (HERO)
   -------------------------------------------------------------------------- */
function initTypingAnimation() {
  const typedEl = document.getElementById('typed-text');
  if (!typedEl) return;

  const roles = [
    'AI Developer',
    'Frontend Developer',
    'Backend Developer',
    'Cloud Developer',
    'Problem Solver'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typedEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typedEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 400;
    }

    setTimeout(type, typingSpeed);
  }

  setTimeout(type, 1000);
}

/* --------------------------------------------------------------------------
   5. NAVBAR SCROLL & MOBILE RIGHT-SIDE DRAWER
   -------------------------------------------------------------------------- */
function initNavbarScroll() {
  const navbar = document.getElementById('os-navbar');
  const scrollBar = document.getElementById('scroll-progress');
  const menuBtn = document.getElementById('menu-toggle-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  if (!navbar) return;

  // 1. Scroll Progress Bar & Active Navigation highlight
  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = totalHeight > 0 ? (currentScrollY / totalHeight) * 100 : 0;
    if (scrollBar) {
      scrollBar.style.width = `${scrollPercent}%`;
    }

    let activeSectionId = 'home';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      const height = section.offsetHeight;
      if (currentScrollY >= top && currentScrollY < top + height) {
        activeSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${activeSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // 2. Mobile Drawer slide from right on click
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      menuBtn.classList.toggle('open');
      
      // Prevent body scrolling when mobile navigation drawer is active
      if (isOpen) {
        document.body.classList.add('menu-open');
      } else {
        document.body.classList.remove('menu-open');
      }
    });

    // Close menu when links are clicked and release scroll lock
    const mobileLinks = mobileNav.querySelectorAll('.mobile-link, .btn');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuBtn.classList.remove('open');
        document.body.classList.remove('menu-open');
      });
    });
  }
}

/* --------------------------------------------------------------------------
   6. INTERACTIVE ROBOT ASSISTANT (SPEECH SYNTHESIS)
   -------------------------------------------------------------------------- */
function initRobotAssistant() {
  const card = document.getElementById('robot-card');
  const bubble = document.getElementById('speech-bubble');
  const speechTextEl = document.getElementById('speech-text');
  const muteBtn = document.getElementById('voice-mute-toggle');

  if (!card || !bubble || !speechTextEl) return;

  const introText = "Hello! Welcome to Baranidharan's portfolio. I am his AI Assistant. Baranidharan is an AI Full Stack Developer passionate about building modern websites, intelligent applications and scalable cloud solutions. Feel free to explore his projects, skills and achievements.";

  let utterance = null;
  let isMuted = localStorage.getItem('assistant_muted') === 'true';
  let typingTimeout = null;

  updateMuteIcon();

  if ('speechSynthesis' in window) {
    utterance = new SpeechSynthesisUtterance(introText);
    
    window.speechSynthesis.onvoiceschanged = () => {
      const voices = window.speechSynthesis.getVoices();
      const targetVoice = voices.find(v => v.lang.includes('en-US') && v.name.includes('Google')) ||
                          voices.find(v => v.lang.includes('en') && v.name.includes('Natural')) ||
                          voices.find(v => v.lang.includes('en'));
      if (targetVoice) utterance.voice = targetVoice;
    };

    utterance.rate = 1.0;
    utterance.pitch = 1.1;

    utterance.onend = stopRobotState;
    utterance.onerror = stopRobotState;
  }

  function updateMuteIcon() {
    if (!muteBtn) return;
    if (isMuted) {
      muteBtn.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><line x1="1" y1="1" x2="23" y2="23"></line><path d="M9 9v6a3 3 0 0 0 3 3h1.5a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3H12a3 3 0 0 0-3 3z"></path><path d="M17 9A5 5 0 0 1 17 15"></path></svg>`;
    } else {
      muteBtn.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`;
    }
  }

  // Toggle Mute
  muteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    isMuted = !isMuted;
    localStorage.setItem('assistant_muted', isMuted);
    updateMuteIcon();

    if (isMuted && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  });

  // Activate robot voice helper on hover or click (click guarantees play on iOS/safari lock restrictions)
  function activateSpeech() {
    if (card.classList.contains('active')) return; // Already running
    
    card.classList.add('active');
    bubble.classList.add('show');
    
    simulateBubbleTyping(introText);

    if ('speechSynthesis' in window && !isMuted) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    }
  }

  card.addEventListener('mouseenter', activateSpeech);
  card.addEventListener('click', activateSpeech);

  card.addEventListener('mouseleave', stopRobotState);

  function simulateBubbleTyping(text) {
    if (typingTimeout) clearTimeout(typingTimeout);
    speechTextEl.textContent = '';
    let idx = 0;
    
    function writeChar() {
      if (idx < text.length) {
        const charsToWrite = text.substring(idx, idx + 2);
        speechTextEl.textContent += charsToWrite;
        idx += 2;
        typingTimeout = setTimeout(writeChar, 35);
      }
    }
    writeChar();
  }

  function stopRobotState() {
    card.classList.remove('active');
    bubble.classList.remove('show');
    
    if (typingTimeout) clearTimeout(typingTimeout);
    speechTextEl.textContent = 'Hover or click to speak.';

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
}

/* --------------------------------------------------------------------------
   7. INTERSECTION OBSERVER FOR SCROLL REVEALS
   -------------------------------------------------------------------------- */
function initScrollReveals() {
  const reveals = document.querySelectorAll('.fade-up-init, .slide-left-init, .slide-right-init');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => revealObserver.observe(el));

  // Animate Skill Progress bars when entering screen
  const skills = document.querySelectorAll('.skill-progress-inner');
  const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const val = entry.target.getAttribute('data-progress');
        entry.target.style.width = val;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  skills.forEach(el => skillObserver.observe(el));
}

/* --------------------------------------------------------------------------
   8. CERTIFICATES HORIZONTAL SLIDER CAROUSEL
   -------------------------------------------------------------------------- */
function initCertificateCarousel() {
  const track = document.getElementById('certificates-track');
  const prevBtn = document.getElementById('cert-prev');
  const nextBtn = document.getElementById('cert-next');

  if (!track || !prevBtn || !nextBtn) return;

  let currentIndex = 0;

  function getCardsCount() {
    return track.querySelectorAll('.certificate-card').length;
  }

  function getVisibleCards() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function updateCarousel() {
    const visibleCards = getVisibleCards();
    const totalCards = getCardsCount();
    const maxIndex = Math.max(0, totalCards - visibleCards);
    
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    const cardEl = track.querySelector('.certificate-card');
    if (!cardEl) return;
    
    const cardWidth = cardEl.getBoundingClientRect().width;
    const offset = currentIndex * (cardWidth + 30);
    
    track.style.transform = `translateX(-${offset}px)`;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= maxIndex;
    prevBtn.style.opacity = currentIndex === 0 ? '0.4' : '1';
    nextBtn.style.opacity = currentIndex >= maxIndex ? '0.4' : '1';
  }

  nextBtn.addEventListener('click', () => {
    currentIndex++;
    updateCarousel();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex--;
    updateCarousel();
  });

  window.addEventListener('resize', updateCarousel);
  setTimeout(updateCarousel, 300);
}

/* --------------------------------------------------------------------------
   9. MAGNETIC HOVER & RIPPLE BUTTON CLICK EFFECTS
   -------------------------------------------------------------------------- */
function initMagneticAndRipple() {
  const magneticEls = document.querySelectorAll('.magnetic-effect');
  const isMobile = window.matchMedia('(max-width: 1024px)').matches;

  if (!isMobile) {
    magneticEls.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const bound = el.getBoundingClientRect();
        const x = e.clientX - bound.left - (bound.width / 2);
        const y = e.clientY - bound.top - (bound.height / 2);
        
        el.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0, 0)';
      });
    });
  }

  const rippleEls = document.querySelectorAll('.ripple-effect');
  rippleEls.forEach(el => {
    el.addEventListener('click', (e) => {
      const rect = el.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      
      const x = e.clientX - rect.left - (size / 2);
      const y = e.clientY - rect.top - (size / 2);
      
      circle.style.width = circle.style.height = `${size}px`;
      circle.style.left = `${x}px`;
      circle.style.top = `${y}px`;
      circle.classList.add('ripple');
      
      const prevRipple = el.querySelector('.ripple');
      if (prevRipple) prevRipple.remove();

      el.appendChild(circle);
    });
  });
}

/* --------------------------------------------------------------------------
   10. CONTACT FORM SUBMISSION VALIDATION
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');
  const msgInput = document.getElementById('form-msg');
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('form-submit-btn');

  if (!form || !statusEl) return;

  function validateEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  }

  function checkInput(input, condition) {
    const group = input.closest('.form-group');
    if (condition) {
      group.classList.remove('invalid');
      return true;
    } else {
      group.classList.add('invalid');
      return false;
    }
  }

  if (nameInput) nameInput.addEventListener('input', () => checkInput(nameInput, nameInput.value.trim().length > 0));
  if (emailInput) emailInput.addEventListener('input', () => checkInput(emailInput, validateEmail(emailInput.value.trim())));
  if (msgInput) msgInput.addEventListener('input', () => checkInput(msgInput, msgInput.value.trim().length > 0));

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = checkInput(nameInput, nameInput.value.trim().length > 0);
    const isEmailValid = checkInput(emailInput, validateEmail(emailInput.value.trim()));
    const isMsgValid = checkInput(msgInput, msgInput.value.trim().length > 0);

    if (isNameValid && isEmailValid && isMsgValid) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      statusEl.className = 'form-status-msg';
      statusEl.textContent = '>> Transmitting message signal...';

      setTimeout(() => {
        statusEl.className = 'form-status-msg success';
        statusEl.innerHTML = '>> Transmission success! Message delivered successfully. ✔';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        form.reset();
      }, 1500);
    } else {
      statusEl.className = 'form-status-msg error';
      statusEl.textContent = '>> Transmission failed. Please verify input fields.';
    }
  });
}
