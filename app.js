const buttons = document.querySelectorAll('[data-lang]');
const copies = document.querySelectorAll('[data-copy]');

function setLanguage(lang) {
  document.documentElement.lang = lang;
  copies.forEach((element) => { element.hidden = element.dataset.copy !== lang; });
  buttons.forEach((button) => { button.setAttribute('aria-pressed', String(button.dataset.lang === lang)); });
}

buttons.forEach((button) => button.addEventListener('click', () => {
  setLanguage(button.dataset.lang);
  localStorage.setItem('mhstudio-language-chosen', button.dataset.lang);
  // 휴대폰에서는 고른 언어 버튼이 숨으므로, 남아 있는 버튼으로 초점을 옮긴다
  if (getComputedStyle(button).display === 'none') {
    [...buttons].find((other) => other !== button)?.focus();
  }
}));
// 첫 화면은 한국어로 시작한다(구글 검색 로봇은 영어 브라우저로 열어서, 자동으로 바꾸면 첫 화면을 영어로 읽는다). English 버튼을 누르면 그 선택을 기억한다.
// 법적 고지와 정책 화면은 예전처럼 브라우저 언어를 따른다.
const koreanFirst = document.body.classList.contains('home');
const chosen = localStorage.getItem('mhstudio-language-chosen');
setLanguage(chosen || (koreanFirst || navigator.language.startsWith('ko') ? 'ko' : 'en'));
