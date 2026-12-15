// uk-workshop.js — UK Visa Workshop page logic
// Handles form validation, Telegram username normalization, and form submission

(function () {
  'use strict';

  // ── Theme Toggle (Dark/Light mode with persistence) ──
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;

  function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      html.setAttribute('data-theme', savedTheme);
      updateThemeToggle(savedTheme);
    } else {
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

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      const newTheme = e.matches ? 'dark' : 'light';
      html.setAttribute('data-theme', newTheme);
      updateThemeToggle(newTheme);
    }
  });

  initTheme();

  // ── Workshop configuration ──
  const WORKSHOP = {
    title: 'UK VISA: від анкети до подачі',
    dateISO: '2026-12-22T19:00:00+02:00',
    dateText: '22 грудня 2026 (понеділок)',
    dateShort: '22.12.2026',
    time: '19:00–20:30',
    duration: '90 хвилин',
    format: 'Zoom (онлайн)',
    priceText: '$20 у гривневому еквіваленті за курсом НБУ на день оплати',
    speaker: 'Ірина Котляренко — візова експерт, засновниця TerraKot, 10+ років досвіду',
  };

  // ── DOM elements ──
  const form = document.getElementById('workshop-form');
  const statusEl = document.getElementById('workshop-form-status');
  const submitBtn = document.getElementById('workshop-submit-btn');
  const nameInput = document.getElementById('workshop-name');
  const phoneInput = document.getElementById('workshop-phone');
  const telegramInput = document.getElementById('workshop-telegram');
  const consentInput = document.getElementById('workshop-consent');
  const honeypotInput = document.getElementById('workshop-website');

  // ── Validation helpers ──
  const validators = {
    name: (value) => {
      const trimmed = value.trim();
      if (trimmed.length < 2) return 'Введіть повне ім\'я (мінімум 2 символи)';
      if (!/^[\p{L}\s'-]+$/u.test(trimmed)) return 'Ім\'я може містити лише літери, пробіли, апострофи та дефіси';
      return null;
    },
    phone: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return 'Телефон обов\'язковий';
      // Ukrainian phone formats: +380XXXXXXXXX, 0XXXXXXXXX, 380XXXXXXXXX
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 12) return 'Введіть коректний український номер телефону';
      if (!/^(?:\+?38?0)?\d{9,10}$/.test(trimmed.replace(/\s/g, ''))) return 'Невірний формат номера';
      return null;
    },
    telegram: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return null; // optional
      // Allow @username or username (will normalize)
      if (!/^@?[\w.]{5,32}$/.test(trimmed)) return 'Telegram username: 5–32 символи (латиниця, цифри, підкреслення)';
      return null;
    },
    consent: (checked) => {
      if (!checked) return 'Необхідно погодитися з обробкою персональних даних';
      return null;
    },
  };

  // ── Normalize Telegram username ──
  function normalizeTelegramUsername(input) {
    const trimmed = input.trim();
    if (!trimmed) return '';
    return trimmed.startsWith('@') ? trimmed : '@' + trimmed;
  }

  // ── Format phone for display ──
  function formatPhoneForTelegram(phone) {
    const digits = phone.replace(/\D/g, '');
    // Convert to +380XXXXXXXXX format
    if (digits.startsWith('380')) return '+' + digits;
    if (digits.startsWith('0')) return '+38' + digits;
    if (digits.length === 9) return '+380' + digits;
    return phone; // fallback
  }

  // ── Show/hide field error ──
  function setFieldError(fieldName, message) {
    const group = form.querySelector(`[data-field="${fieldName}"]`);
    if (!group) return;
    const errorEl = group.querySelector('.form-error');
    const input = group.querySelector('input, textarea');
    if (errorEl) {
      errorEl.textContent = message || '';
    }
    if (input) {
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
  }

  // ── Clear all errors ──
  function clearErrors() {
    form.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    form.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
    statusEl.textContent = '';
    statusEl.className = '';
  }

  // ── Validate single field ──
  function validateField(fieldName) {
    let value;
    let checked = false;

    switch (fieldName) {
      case 'name':
        value = nameInput.value;
        break;
      case 'phone':
        value = phoneInput.value;
        break;
      case 'telegram':
        value = telegramInput.value;
        break;
      case 'consent':
        checked = consentInput.checked;
        break;
    }

    const validator = validators[fieldName];
    if (!validator) return true;

    const error = fieldName === 'consent' ? validator(checked) : validator(value);
    setFieldError(fieldName, error);
    return !error;
  }

  // ── Validate entire form ──
  function validateForm() {
    clearErrors();
    let isValid = true;

    isValid = validateField('name') && isValid;
    isValid = validateField('phone') && isValid;
    isValid = validateField('telegram') && isValid;
    isValid = validateField('consent') && isValid;

    // Honeypot check
    if (honeypotInput.value.trim()) {
      isValid = false;
    }

    return isValid;
  }

  // ── Build Telegram message ──
  function buildTelegramMessage(formData) {
    const lines = [
      '🇬🇧 <b>Реєстрація на воркшоп UK VISA</b>',
      '',
      `📋 <b>Воркшоп:</b> ${WORKSHOP.title}`,
      `📅 <b>Дата:</b> ${WORKSHOP.dateText}`,
      `🕖 <b>Час:</b> ${WORKSHOP.time} (Київ)`,
      `💰 <b>Вартість:</b> ${WORKSHOP.priceText}`,
      '',
      `👤 <b>Ім'я:</b> ${formData.name}`,
      `📞 <b>Телефон:</b> ${formData.phone}`,
    ];

    if (formData.telegram) {
      lines.push(`✈️ <b>Telegram:</b> ${formData.telegram}`);
    }

    lines.push(
      '',
      '✅ <b>Згода на обробку даних:</b> Так',
      '',
      '#воркшоп #UK #віза #реєстрація'
    );

    return lines.join('\n');
  }

  // ── Submit form ──
  async function submitForm(event) {
    event.preventDefault();

    if (!validateForm()) {
      statusEl.textContent = 'Будь ласка, виправте помилки у формі';
      statusEl.className = 'form-status form-status--error';
      return;
    }

    // Disable submit
    submitBtn.disabled = true;
    submitBtn.textContent = 'Відправка...';
    statusEl.textContent = '';
    statusEl.className = '';

    const formData = {
      name: nameInput.value.trim(),
      phone: formatPhoneForTelegram(phoneInput.value.trim()),
      telegram: normalizeTelegramUsername(telegramInput.value.trim()),
      consent: consentInput.checked,
      formType: 'workshop',
      workshopTitle: WORKSHOP.title,
      workshopDate: WORKSHOP.dateISO,
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.ok) {
        statusEl.textContent = '✅ Дякуємо! Реєстрацію прийнято. Очікуйте email з реквізитами для оплати та посиланням на Zoom.';
        statusEl.className = 'form-status form-status--success';
        form.reset();
        // Scroll to status
        statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        throw new Error(result.error || 'Помилка сервера');
      }
    } catch (error) {
      console.error('Workshop form error:', error);
      statusEl.textContent = '❌ Сталася помилка. Спробуйте ще раз або напишіть нам у Telegram.';
      statusEl.className = 'form-status form-status--error';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Зареєструватися';
    }
  }

  // ── Real-time validation on blur ──
  ['name', 'phone', 'telegram', 'consent'].forEach(fieldName => {
    const input = form.querySelector(`[name="${fieldName}"]`);
    if (input) {
      input.addEventListener('blur', () => validateField(fieldName));
      input.addEventListener('input', () => {
        // Clear error on input if field was invalid
        if (input.getAttribute('aria-invalid') === 'true') {
          validateField(fieldName);
        }
      });
    }
  });

  // ── Phone formatting on input ──
  phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    // Limit length
    if (value.length > 12) value = value.slice(0, 12);
    // Format as user types (optional visual aid)
    // We store raw but could format for display
    e.target.value = value;
  });

  // ── Form submit ──
  form.addEventListener('submit', submitForm);

  // ── Expose WORKSHOP config globally for debugging ──
  window.WORKSHOP_CONFIG = WORKSHOP;
})();