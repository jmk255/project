(function () {
  'use strict';

  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav__link');
  const contactForm = document.getElementById('contactForm');

  /* Header scroll effect */
  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* Mobile navigation */
  function toggleNav() {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeNav() {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', '메뉴 열기');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', toggleNav);

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeNav();
    });
  });

  /* Active nav link on scroll */
  const sections = document.querySelectorAll('section[id]');

  function setActiveLink() {
    const scrollPos = window.scrollY + header.offsetHeight + 100;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  /* Contact form validation */
  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('nameError'),
      validate: function (value) {
        if (!value.trim()) return '이름을 입력해 주세요.';
        if (value.trim().length < 2) return '이름은 2자 이상 입력해 주세요.';
        return '';
      }
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('emailError'),
      validate: function (value) {
        if (!value.trim()) return '이메일을 입력해 주세요.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return '올바른 이메일 형식이 아닙니다.';
        return '';
      }
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('messageError'),
      validate: function (value) {
        if (!value.trim()) return '메시지를 입력해 주세요.';
        if (value.trim().length < 10) return '메시지는 10자 이상 입력해 주세요.';
        return '';
      }
    }
  };

  function showFieldError(field, message) {
    field.input.classList.add('error');
    field.error.textContent = message;
  }

  function clearFieldError(field) {
    field.input.classList.remove('error');
    field.error.textContent = '';
  }

  Object.keys(fields).forEach(function (key) {
    fields[key].input.addEventListener('input', function () {
      clearFieldError(fields[key]);
    });
  });

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const successEl = document.getElementById('formSuccess');
    successEl.textContent = '';

    let isValid = true;

    Object.keys(fields).forEach(function (key) {
      const field = fields[key];
      const message = field.validate(field.input.value);

      if (message) {
        showFieldError(field, message);
        isValid = false;
      } else {
        clearFieldError(field);
      }
    });

    if (!isValid) return;

    successEl.textContent = '메시지가 성공적으로 전송되었습니다. 감사합니다!';
    contactForm.reset();

    setTimeout(function () {
      successEl.textContent = '';
    }, 5000);
  });

  /* Intersection Observer for fade-in cards */
  if ('IntersectionObserver' in window) {
    const cards = document.querySelectorAll('.project-card');

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    cards.forEach(function (card, index) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(32px)';
      card.style.transition = 'opacity 0.6s ease ' + (index * 0.1) + 's, transform 0.6s ease ' + (index * 0.1) + 's';
      observer.observe(card);
    });
  }
})();
