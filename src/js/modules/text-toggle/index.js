export default function initTextToggle() {
  const readMoreBtn = document.getElementById('readMoreBtn');
  const additionalText = document.getElementById('additionalText');
  const readMoreBtnText = readMoreBtn?.querySelector('.services__read-more-text');

  if (readMoreBtn && additionalText && readMoreBtnText) {
    readMoreBtn.addEventListener('click', (e) => {
      e.preventDefault();
      additionalText.classList.toggle('show');
      readMoreBtn.classList.toggle('open');
      readMoreBtnText.textContent = additionalText.classList.contains('show') ? 'Скрыть' : 'Читать далее';
    });
  }
}