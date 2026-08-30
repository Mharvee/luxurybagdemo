document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- Footer year ---------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------------- Mobile menu ---------------- */
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');

  burger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    burger.classList.toggle('active', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      burger.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------- Smooth scroll for in-page anchors ---------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---------------- Shopping bag / cart ---------------- */
  let cartCount = 0;
  const cartCountEl = document.getElementById('cartCount');
  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function addToBag(name) {
    cartCount += 1;
    cartCountEl.textContent = cartCount;
    showToast(`${name} added to your bag`);
  }

  document.querySelectorAll('.add-to-bag').forEach(btn => {
    btn.addEventListener('click', () => addToBag(btn.dataset.name));
  });

  /* ---------------- Quick View modal ---------------- */
  const modalOverlay = document.getElementById('modalOverlay');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalDesc = document.getElementById('modalDesc');
  const modalAdd = document.getElementById('modalAdd');
  const modalClose = document.getElementById('modalClose');
  let lastFocusedEl = null;

  function openModal({ name, price, img, desc }) {
    modalImg.src = img;
    modalImg.alt = name;
    modalTitle.textContent = name;
    modalPrice.textContent = `$${price}`;
    modalDesc.textContent = desc;
    modalAdd.dataset.name = name;

    lastFocusedEl = document.activeElement;
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  document.querySelectorAll('.quick-view').forEach(btn => {
    btn.addEventListener('click', () => {
      openModal({
        name: btn.dataset.name,
        price: btn.dataset.price,
        img: btn.dataset.img,
        desc: btn.dataset.desc
      });
    });
  });

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('open')) closeModal();
  });
  modalAdd.addEventListener('click', () => {
    addToBag(modalAdd.dataset.name);
    closeModal();
  });

  /* ---------------- Newsletter form ---------------- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterMsg = document.getElementById('newsletterMsg');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValid) {
      newsletterMsg.textContent = 'Please enter a valid email address.';
      newsletterMsg.style.color = '#e0a370';
      return;
    }

    newsletterMsg.textContent = `Thank you — you're on the list, ${email}.`;
    newsletterMsg.style.color = '';
    newsletterForm.reset();
  });

  /* ---------------- Scroll reveal animations ---------------- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---------------- Header shadow on scroll ---------------- */
  const header = document.getElementById('siteHeader');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    header.style.boxShadow = current > 12 ? '0 4px 20px rgba(23,19,16,0.06)' : 'none';
    lastScroll = current;
  }, { passive: true });

});