export default function initModals() {
  const callModalOverlay = document.getElementById('callModalOverlay');
  const feedbackModalOverlay = document.getElementById('feedbackModalOverlay');
  const closeCallModalBtn = document.getElementById('closeCallModalBtn');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const contactsSidebarBtn = document.querySelector('.sidebar__bottom-icons .icon-btn:first-child');
  const contactsHeaderBtn = document.getElementById('contactsHeaderBtn');
  const feedbackSidebarBtn = document.getElementById('feedbackSidebarBtn');
  const feedbackHeaderBtn = document.getElementById('feedbackHeaderBtn');

  // Call modal functions
  function openCallModal() {
    if (callModalOverlay) {
      callModalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeCallModal() {
    if (callModalOverlay) {
      callModalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // Feedback modal functions
  function openFeedbackModal() {
    if (feedbackModalOverlay) {
      feedbackModalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeFeedbackModal() {
    if (feedbackModalOverlay) {
      feedbackModalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // Event listeners for call modal
  if (contactsSidebarBtn) contactsSidebarBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    openCallModal();
  });

  if (contactsHeaderBtn) contactsHeaderBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    openCallModal();
  });

  if (closeCallModalBtn) closeCallModalBtn.addEventListener('click', closeCallModal);
  if (callModalOverlay) callModalOverlay.addEventListener('click', (e) => {
    if (e.target === callModalOverlay) closeCallModal();
  });

  // Event listeners for feedback modal
  if (feedbackSidebarBtn) feedbackSidebarBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    openFeedbackModal();
  });

  if (feedbackHeaderBtn) feedbackHeaderBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    openFeedbackModal();
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeFeedbackModal);
  if (feedbackModalOverlay) feedbackModalOverlay.addEventListener('click', (e) => {
    if (e.target === feedbackModalOverlay) closeFeedbackModal();
  });

  // Escape key handling
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (callModalOverlay?.classList.contains('active')) closeCallModal();
      if (feedbackModalOverlay?.classList.contains('active')) closeFeedbackModal();
    }
  });

  // Form submissions
  const callForm = document.getElementById('callForm');
  if (callForm) {
    callForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const phoneInput = document.getElementById('callPhoneInput');
      if (phoneInput?.value.trim()) {
        alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
        closeCallModal();
        callForm.reset();
      } else {
        alert('Пожалуйста, введите номер телефона.');
      }
    });
  }

  const feedbackForm = document.getElementById('feedbackForm');
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Спасибо! Ваше сообщение отправлено.');
      closeFeedbackModal();
      feedbackForm.reset();
    });
  }
}