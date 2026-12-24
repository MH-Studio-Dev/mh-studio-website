const buttons = document.querySelectorAll('[data-lang]');
const copies = document.querySelectorAll('[data-copy]');

function setLanguage(lang) {
  document.documentElement.lang = lang;
  copies.forEach((element) => { element.hidden = element.dataset.copy !== lang; });
  buttons.forEach((button) => { button.setAttribute('aria-pressed', String(button.dataset.lang === lang)); });
  localStorage.setItem('mhstudio-language', lang);
}

buttons.forEach((button) => button.addEventListener('click', () => {
  setLanguage(button.dataset.lang);
  // 휴대폰에서는 고른 언어 버튼이 숨으므로, 남아 있는 버튼으로 초점을 옮긴다
  if (getComputedStyle(button).display === 'none') {
    [...buttons].find((other) => other !== button)?.focus();
  }
}));
setLanguage(localStorage.getItem('mhstudio-language') || (navigator.language.startsWith('ko') ? 'ko' : 'en'));
