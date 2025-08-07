
document.getElementById("toggle-theme").addEventListener("click", () => {
  document.body.classList.toggle("light");
});
// 1. Toggle Theme with localStorage
const toggleBtn = document.getElementById("toggle-theme");
const body = document.body;

if (localStorage.getItem("theme") === "light") {
  body.classList.add("light");
}

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light");
  localStorage.setItem("theme", body.classList.contains("light") ? "light" : "dark");
});

// 2. Typing Effect in Hero Section
const heroTitle = document.querySelector(".hero-text h1");
let fullText = "Hi, I'm Dev Arafa Mohamed";
let index = 0;

function typeText() {
  if (index < fullText.length) {
    heroTitle.innerHTML += fullText.charAt(index);
    index++;
    setTimeout(typeText, 80);
  }
}
heroTitle.innerHTML = ""; // Clear before starting
typeText();

// 3. Scroll Reveal Animations
const revealElements = document.querySelectorAll("section");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, {
  threshold: 0.1,
});

revealElements.forEach((el) => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

// 4. Active nav link on scroll
const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const top = window.scrollY;
    const offset = section.offsetTop - 100;
    const height = section.offsetHeight;

    if (top >= offset && top < offset + height) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});
const img = document.querySelector('.about-img');
const sizeSlider = document.getElementById('imgSize');

sizeSlider.addEventListener('input', () => {
  img.style.width = `${sizeSlider.value}px`;
  img.style.height = `${sizeSlider.value}px`;
});
