// common.js подключён на всех страницах

// ===== R1. Бургер-меню: кнопка открывает и закрывает меню на телефоне =====
const burger = document.querySelector(".nav-toggle");
const menu = document.querySelector(".main-nav");

// открыть или закрыть меню (isOpen: true или false)
function setMenu(isOpen) {
  menu.classList.toggle("open", isOpen);
  burger.setAttribute("aria-expanded", isOpen);
}

burger.addEventListener("click", () => {
  setMenu(!menu.classList.contains("open"));
});

// клик по ссылке внутри меню закрывает его
menu.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    setMenu(false);
  }
});

// ===== R2. Тёмная и светлая тема, выбор сохраняется в localStorage =====
const themeButton = document.querySelector(".theme-toggle");

// включает тему: класс dark на body и значок на кнопке
function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeButton.textContent = theme === "dark" ? "☀️" : "🌙";
}

// при загрузке страницы берём сохранённую тему
applyTheme(localStorage.getItem("theme"));

themeButton.addEventListener("click", () => {
  const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("theme", newTheme);
  applyTheme(newTheme);
});
