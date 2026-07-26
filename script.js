/* =========================================
   Village Voice - JavaScript
   Uses ES modules so Supabase client can be imported.
   Each section is commented for the viva.
   ========================================= */

import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

/* ===== Supabase Client Setup ===== */
// Reads the URL and anon key from the .env file (Vite exposes VITE_ vars)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

/* ===== Loading Spinner ===== */
// Hide the loader once the full page has loaded
window.addEventListener("load", function () {
  const loader = document.getElementById("loader");
  loader.classList.add("hidden");
});

/* ===== Mobile Hamburger Menu ===== */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", function () {
  navLinks.classList.toggle("open");
  hamburger.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  hamburger.setAttribute("aria-expanded", isOpen);
});

// Close the mobile menu when a link is clicked
const links = document.querySelectorAll(".nav-links a");
links.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

/* ===== Navbar Shadow + Scroll Progress + Back to Top ===== */
const navbar = document.getElementById("navbar");
const backToTop = document.getElementById("back-to-top");
const scrollProgress = document.getElementById("scroll-progress");

window.addEventListener("scroll", function () {
  // Add shadow to navbar after scrolling down
  if (window.scrollY > 10) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Show / hide back-to-top button
  if (window.scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }

  // Update scroll progress bar
  const scrollTop = window.scrollY;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / scrollHeight) * 100;
  scrollProgress.style.width = progress + "%";
});

/* ===== Back to Top Button ===== */
backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ===== Dark Mode Toggle ===== */
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// Check if dark mode was saved earlier
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
}

themeToggle.addEventListener("click", function () {
  body.classList.toggle("dark-mode");
  if (body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

/* ===== Active Nav Link on Scroll ===== */
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {
  let currentSection = "";
  sections.forEach(function (section) {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });
  links.forEach(function (link) {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
});

/* ===== Scroll Reveal Animation ===== */
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealElements.forEach(function (el) {
  revealObserver.observe(el);
});

/* ===== Animated Counters (Statistics) ===== */
const statNumbers = document.querySelectorAll(".stat-number");
let countersStarted = false;

function runCounters() {
  if (countersStarted) return;
  countersStarted = true;
  statNumbers.forEach(function (stat) {
    const target = parseInt(stat.getAttribute("data-target"));
    let count = 0;
    const updateCount = function () {
      if (count < target) {
        count = count + 1;
        stat.textContent = count;
        setTimeout(updateCount, 30);
      } else {
        stat.textContent = target;
      }
    };
    updateCount();
  });
}

const statsSection = document.querySelector(".stats-section");
const statsObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        runCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);
if (statsSection) {
  statsObserver.observe(statsSection);
}

/* ===== Nearest Places - "Find Now" Buttons ===== */
// Each button opens Google Maps search for the place near the user
const placeButtons = document.querySelectorAll(".place-find-btn");
placeButtons.forEach(function (btn) {
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    const query = btn.getAttribute("data-query");
    // Opens Google Maps search in a new tab
    const url = "https://www.google.com/maps/search/" + encodeURIComponent(query);
    window.open(url, "_blank", "noopener");
  });
});

/* ===== Donate Amount Chips ===== */
const chips = document.querySelectorAll(".chip");
const amountInput = document.getElementById("donor-amount");
chips.forEach(function (chip) {
  chip.addEventListener("click", function () {
    chips.forEach(function (c) {
      c.classList.remove("active");
    });
    chip.classList.add("active");
    amountInput.value = chip.getAttribute("data-amount");
  });
});

/* ===== Helper: simple email validation ===== */
function isValidEmail(email) {
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;
  return emailPattern.test(email);
}

/* ===== Contact Form (saves to Supabase) ===== */
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formMessage.style.color = "#ef4444";
    formMessage.textContent = "Please fill in all fields.";
    return;
  }
  if (!isValidEmail(email)) {
    formMessage.style.color = "#ef4444";
    formMessage.textContent = "Please enter a valid email address.";
    return;
  }

  // Save the message to the contact_messages table
  const { error } = await supabase
    .from("contact_messages")
    .insert({ name: name, email: email, message: message });

  if (error) {
    formMessage.style.color = "#ef4444";
    formMessage.textContent = "Something went wrong. Please try again.";
    return;
  }

  formMessage.style.color = "#22c55e";
  formMessage.textContent = "Thank you, " + name + "! Your message has been sent.";
  contactForm.reset();
});

/* ===== Student Registration Form (saves to Supabase) ===== */
const registerForm = document.getElementById("register-form");
const registerMessage = document.getElementById("register-message");

registerForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  const fullName = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const phone = document.getElementById("reg-phone").value.trim();
  const village = document.getElementById("reg-village").value.trim();
  const educationLevel = document.getElementById("reg-education").value;
  const interests = document.getElementById("reg-interests").value.trim();

  if (fullName === "" || email === "" || phone === "" || village === "" || educationLevel === "") {
    registerMessage.style.color = "#ef4444";
    registerMessage.textContent = "Please fill in all required fields.";
    return;
  }
  if (!isValidEmail(email)) {
    registerMessage.style.color = "#ef4444";
    registerMessage.textContent = "Please enter a valid email address.";
    return;
  }

  const { error } = await supabase
    .from("registrations")
    .insert({
      full_name: fullName,
      email: email,
      phone: phone,
      village: village,
      education_level: educationLevel,
      interests: interests || null,
    });

  if (error) {
    registerMessage.style.color = "#ef4444";
    registerMessage.textContent = "Something went wrong. Please try again.";
    return;
  }

  registerMessage.style.color = "#22c55e";
  registerMessage.textContent =
    "Registration successful, " + fullName + "! We will contact you soon.";
  registerForm.reset();
});

/* ===== Donate Form (saves to Supabase) ===== */
const donateForm = document.getElementById("donate-form");
const donateMessage = document.getElementById("donate-message");

donateForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  const donorName = document.getElementById("donor-name").value.trim();
  const email = document.getElementById("donor-email").value.trim();
  const phone = document.getElementById("donor-phone").value.trim();
  const amount = parseFloat(document.getElementById("donor-amount").value);
  const message = document.getElementById("donor-message").value.trim();

  if (donorName === "" || email === "" || !amount || amount <= 0) {
    donateMessage.style.color = "#ef4444";
    donateMessage.textContent = "Please fill in your name, email and a valid amount.";
    return;
  }
  if (!isValidEmail(email)) {
    donateMessage.style.color = "#ef4444";
    donateMessage.textContent = "Please enter a valid email address.";
    return;
  }

  const { error } = await supabase
    .from("donations")
    .insert({
      donor_name: donorName,
      email: email,
      phone: phone || null,
      amount: amount,
      message: message || null,
    });

  if (error) {
    donateMessage.style.color = "#ef4444";
    donateMessage.textContent = "Something went wrong. Please try again.";
    return;
  }

  donateMessage.style.color = "#22c55e";
  donateMessage.textContent =
    "Thank you, " + donorName + "! Your donation of ₹" + amount + " has been recorded.";
  donateForm.reset();
  chips.forEach(function (c) {
    c.classList.remove("active");
  });
});

/* ===== Language Translate Dropdown ===== */
// Uses Google Translate's website widget, hidden so only our dropdown shows.
const translateBtn = document.getElementById("translate-btn");
const translateMenu = document.getElementById("translate-menu");
const translateLabel = document.getElementById("translate-label");

const LANG_LABELS = { en: "EN", hi: "हिं", mr: "मरा" };

// Read the currently saved language (if any)
function getSavedLang() {
  const match = document.cookie.match(/(?:^|; )googtrans=([^;]+)/);
  if (match) {
    const parts = decodeURIComponent(match[1]).split("/");
    return parts.length >= 3 ? parts[2] : "en";
  }
  return "en";
}

// Show the current language label on load
(function initTranslateLabel() {
  const saved = getSavedLang();
  translateLabel.textContent = LANG_LABELS[saved] || "EN";
})();

// Toggle the dropdown open/closed
translateBtn.addEventListener("click", function (e) {
  e.stopPropagation();
  translateMenu.classList.toggle("open");
});

// Close the menu when clicking outside
document.addEventListener("click", function () {
  translateMenu.classList.remove("open");
});

// Handle language selection
const langButtons = translateMenu.querySelectorAll("button");
langButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const lang = btn.getAttribute("data-lang");
    translateMenu.classList.remove("open");
    translateLabel.textContent = LANG_LABELS[lang] || "EN";

    if (lang === "en") {
      // English - remove the Google Translate cookie and reload
      document.cookie =
        "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie =
        "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" +
        window.location.hostname;
      window.location.reload();
    } else {
      // Set the Google Translate cookie for the chosen language and reload
      const domain = window.location.hostname;
      document.cookie = "googtrans=/auto/" + lang + "; path=/";
      document.cookie = "googtrans=/auto/" + lang + "; path=/; domain=" + domain;
      window.location.reload();
    }
  });
});

/* ===== Google Translate Widget (invisible) ===== */
// Injects the Google Translate script. The widget is hidden via CSS so only
// our custom dropdown controls the language.
function loadGoogleTranslate() {
  if (document.getElementById("google-translate-script")) return;

  const script = document.createElement("script");
  script.id = "google-translate-script";
  script.type = "text/javascript";
  script.src =
    "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  document.body.appendChild(script);
}

window.googleTranslateElementInit = function () {
  new google.translate.TranslateElement(
    {
      pageLanguage: "en",
      includedLanguages: "hi,mr,en",
      autoDisplay: false,
    },
    "google-translate-element"
  );
};

// Hidden container for the Google Translate element
const gtDiv = document.createElement("div");
gtDiv.id = "google-translate-element";
gtDiv.style.display = "none";
document.body.appendChild(gtDiv);

loadGoogleTranslate();

/* ===== Footer Year ===== */
document.getElementById("year").textContent = new Date().getFullYear();

/* ===== PWA Service Worker Registration ===== */
// Registers the service worker so the site works offline (PWA)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("sw.js")
      .then(function (reg) {
        console.log("Service Worker registered (PWA offline mode active).");
      })
      .catch(function (err) {
        console.log("Service Worker registration failed:", err);
      });
  });
}
