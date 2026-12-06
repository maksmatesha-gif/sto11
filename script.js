// СТО «Жадный Механик» — интерактив

// ----- Появление блоков при скролле -----
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// ----- Мобильное меню -----
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach((link) =>
  link.addEventListener('click', () => nav.classList.remove('open'))
);

// ----- Подстановка услуги при клике «Записаться →» -----
const serviceSelect = document.getElementById('f-service');
document.querySelectorAll('[data-service]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.service;
    for (const option of serviceSelect.options) {
      if (option.text === name) {
        serviceSelect.value = option.value || option.text;
        break;
      }
    }
  });
});

// ----- Форма записи -----
const form = document.getElementById('booking-form');
const success = document.getElementById('form-success');
const errorBox = document.getElementById('form-error');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  success.hidden = true;
  errorBox.hidden = true;

  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const service = form.service.value;

  const phoneDigits = phone.replace(/\D/g, '');
  if (!name || phoneDigits.length < 9 || !service) {
    errorBox.hidden = false;
    return;
  }

  // Здесь мог бы быть бэкенд. Пока просто показываем успех.
  form.reset();
  success.hidden = false;
  success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// ----- Год в футере -----
document.getElementById('year').textContent = new Date().getFullYear();
