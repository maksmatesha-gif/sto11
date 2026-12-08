// СТО «ОлрайтАвто» — интерактив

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
if (burger && nav) {
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((link) =>
    link.addEventListener('click', () => nav.classList.remove('open'))
  );
}

// ----- Подстановка услуги при клике «Записаться →» -----
const serviceSelect = document.getElementById('f-service');
document.querySelectorAll('[data-service]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.service;
    if (!serviceSelect) return;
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

if (form) {
  form.noValidate = true; // своя проверка; без JS работает проверка браузера
  const button = form.querySelector('button[type="submit"]');
  const showError = (text) => { errorBox.textContent = text; errorBox.hidden = false; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    success.hidden = true;
    errorBox.hidden = true;

    const f = form.elements;
    const digits = f.namedItem('phone').value.replace(/\D/g, '');
    if (!f.namedItem('name').value.trim() || digits.length < 9 || !f.namedItem('service').value || !f.namedItem('consent').checked) {
      showError('Проверьте имя, телефон, услугу и согласие на обработку данных — они обязательны.');
      return;
    }
    if (!f.namedItem('email').checkValidity()) {
      showError('Проверьте e-mail или оставьте поле пустым.');
      return;
    }

    button.disabled = true;
    button.textContent = 'Отправляем…';
    try {
      const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message);
      form.reset();
      success.hidden = false;
    } catch (err) {
      showError('Не удалось отправить заявку. Позвоните нам: +375 (29) 358-84-28.');
    } finally {
      button.disabled = false;
      button.textContent = 'Отправить заявку';
    }
  });
}

// ----- Год в футере -----
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
