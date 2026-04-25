// =========================
// CakeFac Website Script
// =========================

// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    const expanded = navLinks.classList.contains("open");
    navToggle.setAttribute("aria-expanded", String(expanded));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Reveal on scroll animation
const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

// Menu filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    menuCards.forEach((card) => {
      const category = card.dataset.category;
      if (filter === "all" || category === filter) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }
    });
  });
});

// Form validation helpers
function setError(input, message) {
  const group = input.closest(".input-group");
  const small = group.querySelector(".error");
  group.classList.add("invalid");
  if (small) small.textContent = message;
}

function clearError(input) {
  const group = input.closest(".input-group");
  const small = group.querySelector(".error");
  group.classList.remove("invalid");
  if (small) small.textContent = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidPhone(phone) {
  return /^[0-9+\-()\s]{7,20}$/.test(phone.trim());
}

// Order form validation
const orderForm = document.getElementById("orderForm");
const orderStatus = document.getElementById("orderStatus");

if (orderForm) {
  orderForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("orderName");
    const phone = document.getElementById("orderPhone");
    const cakeType = document.getElementById("cakeType");
    const cakeSize = document.getElementById("cakeSize");
    const flavor = document.getElementById("flavor");
    const message = document.getElementById("cakeMessage");
    const submitBtn = orderForm.querySelector(".submit-btn");

    let valid = true;

    [name, phone, cakeType, cakeSize, flavor, message].forEach(clearError);

    if (!name.value.trim()) {
      setError(name, "Please enter your full name.");
      valid = false;
    }

    if (!phone.value.trim()) {
      setError(phone, "Please enter your phone number.");
      valid = false;
    } else if (!isValidPhone(phone.value)) {
      setError(phone, "Please enter a valid phone number.");
      valid = false;
    }

    if (!cakeType.value) {
      setError(cakeType, "Please select a cake type.");
      valid = false;
    }

    if (!cakeSize.value) {
      setError(cakeSize, "Please select a cake size.");
      valid = false;
    }

    if (!flavor.value) {
      setError(flavor, "Please choose a flavor.");
      valid = false;
    }

    if (!message.value.trim()) {
      setError(message, "Please write a special message or note.");
      valid = false;
    } else if (message.value.trim().length < 5) {
      setError(message, "Message should be at least 5 characters.");
      valid = false;
    }

    if (valid) {
      orderStatus.textContent = "Your order request has been submitted successfully!";
      orderStatus.className = "form-status success";
      submitBtn.classList.add("success-animate");
      orderForm.reset();

      setTimeout(() => {
        submitBtn.classList.remove("success-animate");
      }, 500);
    } else {
      orderStatus.textContent = "Please fix the highlighted fields and try again.";
      orderStatus.className = "form-status error";
    }
  });
}

// Contact form validation
const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("contactName");
    const email = document.getElementById("contactEmail");
    const message = document.getElementById("contactMessage");
    const submitBtn = contactForm.querySelector(".submit-btn");

    let valid = true;

    [name, email, message].forEach(clearError);

    if (!name.value.trim()) {
      setError(name, "Please enter your name.");
      valid = false;
    }

    if (!email.value.trim()) {
      setError(email, "Please enter your email.");
      valid = false;
    } else if (!isValidEmail(email.value)) {
      setError(email, "Please enter a valid email address.");
      valid = false;
    }

    if (!message.value.trim()) {
      setError(message, "Please write your message.");
      valid = false;
    } else if (message.value.trim().length < 10) {
      setError(message, "Message should be at least 10 characters.");
      valid = false;
    }

    if (valid) {
      contactStatus.textContent = "Thanks for contacting CakeFac! We will get back to you soon.";
      contactStatus.className = "form-status success";
      submitBtn.classList.add("success-animate");
      contactForm.reset();

      setTimeout(() => {
        submitBtn.classList.remove("success-animate");
      }, 500);
    } else {
      contactStatus.textContent = "Please correct the form and submit again.";
      contactStatus.className = "form-status error";
    }
  });
}