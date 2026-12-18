/* TerraKot - Main JavaScript v2 */
/* ========================== */

(() => {
  'use strict';

  // ==========================================
  // Theme Toggle (Dark/Light mode with persistence)
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;

  // Initialize theme from localStorage or system preference
  function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      html.setAttribute('data-theme', savedTheme);
      updateThemeToggle(savedTheme);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initialTheme = prefersDark ? 'dark' : 'light';
      html.setAttribute('data-theme', initialTheme);
      updateThemeToggle(initialTheme);
    }
  }

  function updateThemeToggle(theme) {
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', theme === 'dark');
      themeToggle.setAttribute('title', theme === 'dark' ? 'Увімкнути світлу тему' : 'Увімкнути темну тему');
    }
  }

  function toggleTheme() {
    const currentTheme = html.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeToggle(newTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // Listen for system theme changes (only if user hasn't set explicit preference)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      const newTheme = e.matches ? 'dark' : 'light';
      html.setAttribute('data-theme', newTheme);
      updateThemeToggle(newTheme);
    }
  });

  // Initialize theme on load
  initTheme();

  // ==========================================
  // Mobile Menu (with CSS-only fallback)
  // ==========================================
  const menuBtn = document.querySelector('.header__menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileMenuClose = document.querySelector('.mobile-menu__close');
  const mobileMenuLinks = document.querySelectorAll('.mobile-menu__link');

  function openMenu() {
    mobileMenu.classList.add('mobile-menu--open');
    document.body.style.overflow = 'hidden';
    menuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    mobileMenu.classList.remove('mobile-menu--open');
    document.body.style.overflow = '';
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', openMenu);
    mobileMenuClose?.addEventListener('click', closeMenu);
    mobileMenuLinks.forEach(link => link.addEventListener('click', closeMenu));
    // Close on backdrop click
    mobileMenu.addEventListener('click', (e) => {
      if (e.target === mobileMenu) closeMenu();
    });
    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('mobile-menu--open')) {
        closeMenu();
      }
    });
  }

  // ==========================================
  // Accordion (FAQ) with will-change
  // ==========================================
  const accordionTriggers = document.querySelectorAll('.accordion__trigger');

  function getContentHeight(content) {
    // Temporarily remove max-height to measure actual content height
    const currentMaxHeight = content.style.maxHeight;
    content.style.maxHeight = 'none';
    const height = content.scrollHeight;
    content.style.maxHeight = currentMaxHeight;
    return height;
  }

  accordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion__item');
      if (!item) return;

      const isOpen = item.classList.contains('accordion__item--open');
      const content = item.querySelector('.accordion__content');
      if (!content) return;

      // Close all others
      document.querySelectorAll('.accordion__item--open').forEach(openItem => {
        if (openItem !== item) {
          openItem.classList.remove('accordion__item--open');
          const openContent = openItem.querySelector('.accordion__content');
          if (openContent) {
            openContent.style.maxHeight = '0';
          }
        }
      });

      // Toggle current
      if (isOpen) {
        item.classList.remove('accordion__item--open');
        content.style.maxHeight = '0';
        trigger.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('accordion__item--open');
        const height = getContentHeight(content);
        content.style.maxHeight = height + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ==========================================
  // Smooth scroll for anchor links (cross-page support)
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // Handle cross-page anchor navigation on load
  if (window.location.hash) {
    const targetId = window.location.hash;
    const target = document.querySelector(targetId);
    if (target) {
      // Wait for layout to settle
      setTimeout(() => {
        const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }, 100);
    }
  }

  // ==========================================
  // Active nav link on scroll
  // ==========================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.header__nav-link, .mobile-menu__link');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.toggle('header__nav-link--active', link.getAttribute('href') === `#${id}`);
          link.classList.toggle('mobile-menu__link--active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  let scrollTimeout;
  window.addEventListener('scroll', () => {
    if (scrollTimeout) cancelAnimationFrame(scrollTimeout);
    scrollTimeout = requestAnimationFrame(updateActiveNav);
  }, { passive: true });

  // ==========================================
  // Contact Form
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  // Phone validation for Ukrainian numbers
  function validatePhone(phone) {
    // Accept formats: +380XXXXXXXXX, 380XXXXXXXXX, 0XXXXXXXXX, with spaces/dashes
    const cleaned = phone.replace(/[\s\-\(\)]/g, '');
    const patterns = [
      /^\+380\d{9}$/,      // +380XXXXXXXXX
      /^380\d{9}$/,        // 380XXXXXXXXX
      /^0\d{9}$/           // 0XXXXXXXXX
    ];
    return patterns.some(p => p.test(cleaned));
  }

  function formatPhone(phone) {
    const cleaned = phone.replace(/[\s\-\(\)]/g, '');
    if (cleaned.startsWith('+380')) return cleaned;
    if (cleaned.startsWith('380')) return '+' + cleaned;
    if (cleaned.startsWith('0')) return '+38' + cleaned;
    return phone;
  }

  function validateForm(formData) {
    const errors = {};
    const name = formData.get('name')?.trim();
    const contact = formData.get('contact')?.trim();
    const message = formData.get('message')?.trim();

    if (!name) {
      errors.name = 'Вкажіть ваше ім\'я';
    } else if (name.length < 2) {
      errors.name = 'Ім\'я занадто коротке';
    } else if (name.length > 100) {
      errors.name = 'Ім\'я занадто довге (макс. 100 символів)';
    }

    if (!contact) {
      errors.contact = 'Вкажіть телефон або email';
    } else if (contact.includes('@')) {
      // Email validation
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
        errors.contact = 'Невірний формат email';
      }
    } else {
      // Phone validation
      if (!validatePhone(contact)) {
        errors.contact = 'Невірний формат телефону (наприклад: +380 50 123 45 67)';
      }
    }

    if (message && message.length > 2000) {
      errors.message = 'Повідомлення занадто довге (макс. 2000 символів)';
    }

    return errors;
  }

  function showFieldError(fieldName, message) {
    const group = document.querySelector(`.form-group[data-field="${fieldName}"]`);
    const input = group?.querySelector('.form-input, .form-textarea');
    const errorEl = group?.querySelector('.form-error');
    if (group && input && errorEl) {
      group.classList.add('form-group--error');
      errorEl.textContent = message;
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', `${fieldName}-error`);
      errorEl.id = `${fieldName}-error`;
    }
  }

  function clearFieldError(fieldName) {
    const group = document.querySelector(`.form-group[data-field="${fieldName}"]`);
    const input = group?.querySelector('.form-input, .form-textarea');
    const hintEl = group?.querySelector('.form-hint');
    if (group && input) {
      group.classList.remove('form-group--error');
      input.removeAttribute('aria-invalid');
      // Restore aria-describedby to hint text if it exists
      if (hintEl) {
        input.setAttribute('aria-describedby', hintEl.id);
      } else {
        input.removeAttribute('aria-describedby');
      }
    }
  }

  function clearAllErrors() {
    ['name', 'contact', 'message'].forEach(clearFieldError);
  }

  function showSuccess(message) {
    formStatus.className = 'form-success form-success--visible';
    formStatus.textContent = message;
    formStatus.setAttribute('role', 'status');
    contactForm.reset();
  }

  function showError(message) {
    formStatus.className = 'form-status err';
    formStatus.textContent = message;
    formStatus.setAttribute('role', 'alert');
  }

  function setLoading(isLoading) {
    submitBtn.disabled = isLoading;
    if (isLoading) {
      submitBtn.innerHTML = '<svg class="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="31.4 31.4" style="animation: spin 1s linear infinite;"></svg><span>Надсилаю...</span>';
      if (!document.getElementById('spinner-style')) {
        const style = document.createElement('style');
        style.id = 'spinner-style';
        style.textContent = '@keyframes spin { to { transform: rotate(360deg); } } .spinner { display: inline-block; margin-right: 8px; }';
        document.head.appendChild(style);
      }
    } else {
      submitBtn.innerHTML = 'Надіслати запит';
    }
  }

  if (contactForm) {
    // Initialize aria-describedby to point to hint text on load
    contactForm.querySelectorAll('.form-input, .form-textarea').forEach(input => {
      const fieldName = input.name;
      const hintEl = document.getElementById(`${fieldName}-hint`);
      if (hintEl) {
        input.setAttribute('aria-describedby', hintEl.id);
      }
    });

    // Real-time validation on blur
    contactForm.querySelectorAll('.form-input, .form-textarea').forEach(input => {
      input.addEventListener('blur', () => {
        const fieldName = input.name;
        const formData = new FormData();
        formData.set(fieldName, input.value);
        const errors = validateForm(formData);
        if (errors[fieldName]) {
          showFieldError(fieldName, errors[fieldName]);
        } else {
          clearFieldError(fieldName);
        }
      });

      // Clear error on input
      input.addEventListener('input', () => {
        const fieldName = input.name;
        const group = document.querySelector(`.form-group[data-field="${fieldName}"]`);
        if (group?.classList.contains('form-group--error')) {
          clearFieldError(fieldName);
        }
      });
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearAllErrors();
      formStatus.className = '';
      formStatus.textContent = '';

      const formData = new FormData(contactForm);
      const errors = validateForm(formData);

      if (Object.keys(errors).length > 0) {
        Object.entries(errors).forEach(([field, message]) => showFieldError(field, message));
        showError('Будь ласка, виправте помилки у формі');
        return;
      }

      // Format phone if provided
      const contact = formData.get('contact')?.trim();
      if (contact && !contact.includes('@')) {
        formData.set('contact', formatPhone(contact));
      }

      // Add referrer and timestamp
      formData.set('referrer', document.referrer || 'direct');
      formData.set('timestamp', new Date().toISOString());
      formData.set('page', window.location.pathname);

      setLoading(true);

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.fromEntries(formData.entries()))
        });

        const data = await res.json();

        if (data.ok) {
          // Track Cloudflare Web Analytics event
          if (window.cloudflareAnalytics) {
            window.cloudflareAnalytics('track', 'form_submit', { success: true });
          }
          // Redirect to thank-you page
          window.location.href = '/thank-you.html';
        } else {
          showError(data.error || 'Помилка. Спробуйте ще раз або зателефонуйте нам.');
        }
      } catch (err) {
        console.error('Form submission error:', err);
        showError('Помилка мережі. Спробуйте ще раз або зателефонуйте нам.');
      } finally {
        setLoading(false);
      }
    });
  }

  // ==========================================
  // Lazy loading images
  // ==========================================
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          if (img.dataset.srcset) {
            img.srcset = img.dataset.srcset;
            img.removeAttribute('data-srcset');
          }
          observer.unobserve(img);
        }
      });
    }, { rootMargin: '50px 0px', threshold: 0.01 });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
  }

  // ==========================================
  // Performance: Preload critical resources
  // ==========================================
  // Preload hero image on non-mobile
  if (window.innerWidth >= 768) {
    const heroImg = document.querySelector('.hero__image');
    if (heroImg && heroImg.src) {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = heroImg.src;
      document.head.appendChild(link);
    }
  }
})();