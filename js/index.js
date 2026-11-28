const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("#nav-menu");

navToggle?.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});
/* Work process section: scroll reveal, auto-cycling active step, 3D card tilt */
(function () {
  var section = document.querySelector('.process');
  if (!section) return;

  var steps = Array.prototype.slice.call(section.querySelectorAll('.process-step'));
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* 1) Reveal when the section scrolls into view */
  section.classList.add('js-ready');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          section.classList.add('is-visible');
          startCycle();
          io.disconnect();
        }
      });
    }, { threshold: 0.2 });
    io.observe(section);
  } else {
    section.classList.add('is-visible');
  }

  /* 2) Highlight each step in turn (pauses while the user hovers a step) */
  var current = -1;
  var timer = null;
  var paused = false;

  function setActive(index) {
    steps.forEach(function (step, i) { step.classList.toggle('is-active', i === index); });
    current = index;
  }

  function startCycle() {
    if (reduceMotion || timer) return;
    setTimeout(function () {
      setActive(0);
      timer = setInterval(function () {
        if (!paused) setActive((current + 1) % steps.length);
      }, 2600);
    }, 1600);
  }

  steps.forEach(function (step) {
    step.addEventListener('mouseenter', function () { paused = true; setActive(-1); });
    step.addEventListener('mouseleave', function () { paused = false; });
  });

  /* 3) 3D tilt + light that follows the mouse (desktop only) */
  if (!finePointer || reduceMotion) return;

  section.querySelectorAll('.process-card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width;
      var y = (e.clientY - r.top) / r.height;
      card.classList.add('is-tilting');
      card.style.setProperty('--ry', ((x - 0.5) * 14).toFixed(2) + 'deg');
      card.style.setProperty('--rx', ((0.5 - y) * 12).toFixed(2) + 'deg');
      card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    });
    card.addEventListener('pointerleave', function () {
      card.classList.remove('is-tilting');
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
})();
/* FAQ section: accordion (one open at a time) + scroll reveal */
(function () {
  var section = document.querySelector('.faq');
  if (!section) return;

  var items = Array.prototype.slice.call(section.querySelectorAll('.faq-item'));

  function setOpen(item, open) {
    item.classList.toggle('is-open', open);
    item.querySelector('.faq-item__q').setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  items.forEach(function (item) {
    item.querySelector('.faq-item__q').addEventListener('click', function () {
      var willOpen = !item.classList.contains('is-open');
      items.forEach(function (other) { setOpen(other, false); }); // close the others
      setOpen(item, willOpen);
    });
  });

  /* reveal on scroll */
  section.classList.add('js-ready');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        section.classList.add('is-visible');
        io.disconnect();
      }
    }, { threshold: 0.15 });
    io.observe(section);
  } else {
    section.classList.add('is-visible');
  }
})();
const form = document.getElementById("contactForm");

const nameInput = document.getElementById("contact-name");
const phoneInput = document.getElementById("contact-phone");
const serviceInput = document.getElementById("contact-service");
const messageInput = document.getElementById("contact-message");

const errors = {
  name: document.getElementById("name-error"),
  phone: document.getElementById("phone-error"),
  service: document.getElementById("service-error"),
  message: document.getElementById("message-error")
};

// Your WhatsApp number with country code (without + or spaces)
const whatsappNumber = "966573119500";

// Saudi mobile validation
function isValidSaudiPhone(phone) {
  const cleaned = phone.replace(/[\s-]/g, "");
  return /^(05\d{8}|5\d{8}|9665\d{8}|\+9665\d{8})$/.test(cleaned);
}

// Show error
function showError(input, errorElement, message) {
  errorElement.textContent = message;
  input.classList.add("invalid");
}

// Clear error
function clearError(input, errorElement) {
  errorElement.textContent = "";
  input.classList.remove("invalid");
}

// Validate name
function validateName() {
  const name = nameInput.value.trim();

  if (!name) {
    showError(nameInput, errors.name, "فضلاً أدخل اسمك");
    return false;
  }

  if (name.length < 3) {
    showError(nameInput, errors.name, "الاسم يجب أن يكون 3 أحرف على الأقل");
    return false;
  }

  clearError(nameInput, errors.name);
  return true;
}

// Validate phone
function validatePhone() {
  const phone = phoneInput.value.trim();

  if (!phone) {
    showError(phoneInput, errors.phone, "فضلاً أدخل رقم الجوال");
    return false;
  }

  if (!isValidSaudiPhone(phone)) {
    showError(phoneInput, errors.phone, "أدخل رقم جوال سعودي صحيح، مثال: 05xxxxxxxx");
    return false;
  }

  clearError(phoneInput, errors.phone);
  return true;
}

// Validate service
function validateService() {
  if (!serviceInput.value) {
    showError(serviceInput, errors.service, "فضلاً اختر الخدمة المطلوبة");
    return false;
  }

  clearError(serviceInput, errors.service);
  return true;
}

// Validate message
function validateMessage() {
  const message = messageInput.value.trim();

  if (!message) {
    showError(messageInput, errors.message, "فضلاً اكتب تفاصيل النقل");
    return false;
  }

  if (message.length < 10) {
    showError(messageInput, errors.message, "يرجى كتابة 10 أحرف على الأقل");
    return false;
  }

  clearError(messageInput, errors.message);
  return true;
}

// Live validation
nameInput.addEventListener("input", validateName);
phoneInput.addEventListener("input", validatePhone);
serviceInput.addEventListener("change", validateService);
messageInput.addEventListener("input", validateMessage);

// Submit form to WhatsApp
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const isNameValid = validateName();
  const isPhoneValid = validatePhone();
  const isServiceValid = validateService();
  const isMessageValid = validateMessage();

  if (!isNameValid || !isPhoneValid || !isServiceValid || !isMessageValid) {
    const firstInvalid = form.querySelector(".invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const service = serviceInput.value;
  const message = messageInput.value.trim();

  // WhatsApp message
  const whatsappMessage = `
السلام عليكم، عندي طلب جديد من الموقع.

الاسم: ${name}
رقم الجوال: ${phone}
الخدمة المطلوبة: ${service}

تفاصيل النقل:
${message}

شكراً لكم.
  `.trim();

  const whatsappURL =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  // Open WhatsApp
  window.open(whatsappURL, "_blank");

  // Clear form
  form.reset();

  // Clear validation errors
  Object.values(errors).forEach(error => {
    error.textContent = "";
  });

  form.querySelectorAll(".invalid").forEach(input => {
    input.classList.remove("invalid");
  });
  
});
  document.getElementById("footer-year").textContent =
    new Date().getFullYear();
     const header = document.querySelector(".site-header");

  function toggleStickyHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 50);
  }

  window.addEventListener("scroll", toggleStickyHeader, { passive: true });
  toggleStickyHeader();
