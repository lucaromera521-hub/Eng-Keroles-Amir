/* ===================================
   Mero King Portfolio - script.js
   Interactive Features & Animations
   =================================== */

// ========== DARK/LIGHT THEME TOGGLE ==========
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const body = document.body;

// تحميل الثيم المحفوظ من localStorage
function initializeTheme() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);
  updateThemeIcon(savedTheme);
}

// تطبيق الثيم
function applyTheme(theme) {
  if (theme === 'light') {
    body.classList.add('light-theme');
    htmlElement.setAttribute('data-theme', 'light');
  } else {
    body.classList.remove('light-theme');
    htmlElement.setAttribute('data-theme', 'dark');
  }
  localStorage.setItem('theme', theme);
}

// تحديث أيقونة الثيم
function updateThemeIcon(theme) {
  themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
}

// معالج تبديل الثيم
themeToggle.addEventListener('click', () => {
  const currentTheme = localStorage.getItem('theme') || 'dark';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(newTheme);
  updateThemeIcon(newTheme);
});

// ========== 3D HERO ANIMATION ==========
function initializeHero3D() {
  const heroCanvas = document.getElementById('heroCanvas');
  if (!heroCanvas) return;

  // إنشاء مكعب 3D بـ CSS
  heroCanvas.innerHTML = `
    <div class="hero-cube" id="heroCube">
      <div class="hero-cube-face">💻</div>
      <div class="hero-cube-face">🎨</div>
      <div class="hero-cube-face">⚙️</div>
      <div class="hero-cube-face">🚀</div>
      <div class="hero-cube-face">🌐</div>
      <div class="hero-cube-face">✨</div>
    </div>
  `;

  // إضافة حركة الماوس للمكعب
  const heroCube = document.getElementById('heroCube');
  document.addEventListener('mousemove', (e) => {
    const x = window.innerWidth / 2;
    const y = window.innerHeight / 2;
    const deltaX = (e.clientX - x) / 100;
    const deltaY = (e.clientY - y) / 100;
    
    if (heroCube) {
      heroCube.style.transform = `rotateX(${deltaY}deg) rotateY(${deltaX}deg)`;
    }
  });

  // إعادة تعيين الدوران عند مغادرة النافذة
  document.addEventListener('mouseleave', () => {
    if (heroCube) {
      heroCube.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
  });
}

// ========== SCROLL REVEAL ANIMATION ==========
function initializeScrollAnimation() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // مراقبة جميع العناصر التي تحتاج لتأثير الفيد إن
  const elementsToObserve = document.querySelectorAll('.project-card, .stat-card, .contact-card, .action-card, .section-title, .skill-item');
  elementsToObserve.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

// ========== SMOOTH SCROLL NAVIGATION ==========
function initializeSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#' || href === '') return;

      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });

        // تحديث URL بدون reload
        window.history.pushState(null, null, href);
      }
    });
  });
}

// ========== LAZY LOADING IMAGES ==========
function initializeLazyLoading() {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }
}

// ========== AUTO YEAR IN FOOTER ==========
function updateYear() {
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// ========== DOWNLOAD CV ==========
function initializeCV() {
  const cvLinks = document.querySelectorAll('a[download]');
  cvLinks.forEach(link => {
    if (link.getAttribute('href') === 'assets/resume.pdf') {
      link.addEventListener('click', (e) => {
        // إذا لم يكن ملف CV موجود، عرض رسالة تنبيه
        console.log('تحميل السيرة الذاتية...');
      });
    }
  });
}

// ========== CONTACT BUTTON INTERACTIONS ==========
function initializeContactButtons() {
  const buttons = document.querySelectorAll('.action-button');

  buttons.forEach(button => {
    button.addEventListener('click', (event) => {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = event.clientX - rect.left - size / 2;
      const y = event.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      button.appendChild(ripple);

      ripple.addEventListener('animationend', () => {
        ripple.remove();
      });
    });
  });
}

// ========== KEYBOARD NAVIGATION ==========
function initializeKeyboardNav() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      // إغلاق أي نافذة مشروطة (إذا أضفنا modals لاحقاً)
      console.log('تم الضغط على Escape');
    }
  });
}

// ========== ACTIVE NAV LINK ON SCROLL ==========
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const scrollPosition = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    const sectionId = section.getAttribute('id');

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

// ========== PARALLAX EFFECT ON SCROLL ==========
function initializeParallax() {
  const hero3DContainer = document.querySelector('.hero-3d-container');
  if (!hero3DContainer) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroContainer = document.querySelector('.hero');
    
    if (heroContainer && scrollY < heroContainer.offsetHeight) {
      hero3DContainer.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
  });
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 Mero King Portfolio Loaded');
  
  initializeTheme();
  initializeHero3D();
  initializeScrollAnimation();
  initializeSmoothScroll();
  initializeLazyLoading();
  initializeKeyboardNav();
  initializeCV();
  updateYear();
  initializeParallax();
  initializeContactButtons();

  // تحديث Active nav على Scroll
  window.addEventListener('scroll', updateActiveNavLink);
  updateActiveNavLink(); // تشغيل أولي

  // إضافة style للـ active link
  const style = document.createElement('style');
  style.textContent = `
    .nav-link.active {
      color: var(--accent) !important;
      background: rgba(79, 195, 247, 0.1);
    }
  `;
  document.head.appendChild(style);
});

// ========== PERFORMANCE OPTIMIZATION ==========
// Debounce function للحد من عدد استدعاءات الدوال
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// إضافة Debounce لـ scroll
const debouncedScroll = debounce(() => {
  updateActiveNavLink();
}, 100);

window.addEventListener('scroll', debouncedScroll);

// ========== ANALYTICS (OPTIONAL) ==========
// يمكنك إضافة Google Analytics أو Plausible Analytics هنا
// console.log('تحليلات المشروع: يمكنك إضافة Google Analytics من هنا');
