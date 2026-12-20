(() => {
  const checkboxes = [...document.querySelectorAll('#serviceList input[type="checkbox"]')];
  const hoursRange = document.getElementById('hoursRange');
  const currentMonthly = document.getElementById('currentMonthly');
  const currentYearly = document.getElementById('currentYearly');
  const hoursValue = document.getElementById('hoursValue');
  const savedHours = document.getElementById('savedHours');
  const savedMoney = document.getElementById('savedMoney');
  const savedYearly = document.getElementById('savedYearly');
  const savedPercent = document.getElementById('savedPercent');

  if (!checkboxes.length || !hoursRange) return;

  const AI_SEVEN_YEARLY = 15000;
  const HOUR_RATE = 2000;
  const TIME_SAVING_RATIO = 0.7;

  const fmt = (n) => new Intl.NumberFormat('ru-RU').format(Math.round(n));

  function pluralHours(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} час`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return `${n} часа`;
    return `${n} часов`;
  }

  function update() {
    const monthly = checkboxes.reduce((sum, cb) => sum + (cb.checked ? Number(cb.dataset.price) || 0 : 0), 0);
    const yearly = monthly * 12;
    const hours = Number(hoursRange.value) || 0;

    currentMonthly.textContent = `${fmt(monthly)} ₽/мес`;
    currentYearly.textContent = `${fmt(yearly)} ₽`;
    hoursValue.textContent = fmt(hours);

    const monthSavedHours = Math.round(hours * 4.33 * TIME_SAVING_RATIO);
    savedHours.textContent = pluralHours(monthSavedHours);
    savedMoney.textContent = `${fmt(monthSavedHours * HOUR_RATE)} ₽`;

    const saved = yearly - AI_SEVEN_YEARLY;
    if (saved > 0) {
      const percent = Math.round((saved / yearly) * 100);
      savedYearly.textContent = `${fmt(saved)} ₽`;
      savedPercent.textContent = `Экономия ${percent}% бюджета на подписки`;
    } else {
      savedYearly.textContent = '0 ₽';
      savedPercent.textContent = monthly > 0 ? 'Тариф AI-Seven уже выгоднее вашего набора' : 'Отметьте слева сервисы, которыми пользуетесь';
    }
  }

  checkboxes.forEach((cb) => cb.addEventListener('change', update));
  hoursRange.addEventListener('input', update);
  update();
})();

(() => {
  const fab = document.getElementById('tgFab');
  const popup = document.getElementById('tgPopup');
  const closeBtn = document.getElementById('tgClose');
  if (!fab || !popup || !closeBtn) return;

  const toggle = (open) => {
    popup.hidden = !open;
    fab.setAttribute('aria-expanded', String(open));
    if (open) closeBtn.focus({ preventScroll: true });
  };

  fab.addEventListener('click', () => toggle(popup.hidden));
  closeBtn.addEventListener('click', () => {
    toggle(false);
    fab.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !popup.hidden) {
      toggle(false);
      fab.focus({ preventScroll: true });
    }
  });
})();
