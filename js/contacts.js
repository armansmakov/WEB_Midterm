const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const dateInput = document.querySelector("#date");
const messageInput = document.querySelector("#msg");
const successMessage = document.querySelector("#form-success");
const charCounter = document.querySelector("#char-counter");

// ===== R4. Проверка формы =====

// показывает текст ошибки под полем (пустой текст убирает ошибку)
function showError(input, message) {
  document.querySelector(`#${input.id}-error`).textContent = message;
  input.classList.toggle("invalid", message !== "");
}

// сегодняшняя дата в формате ГГГГ-ММ-ДД, как у input type="date"
function getToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0"); // месяцы с 0
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// проверяет все поля, возвращает true, если ошибок нет
function validateForm() {
  let isValid = true;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // что-то@что-то.что-то

  showError(nameInput, "");
  showError(emailInput, "");
  showError(dateInput, "");

  if (nameInput.value.trim() === "") {
    showError(nameInput, "Введите ваше имя.");
    isValid = false;
  }

  if (emailInput.value.trim() === "") {
    showError(emailInput, "Введите email.");
    isValid = false;
  } else if (!emailPattern.test(emailInput.value.trim())) {
    showError(emailInput, "Введите email в формате name@mail.kz.");
    isValid = false;
  }

  if (dateInput.value === "") {
    showError(dateInput, "Выберите дату поездки.");
    isValid = false;
  } else if (dateInput.value < getToday()) {
    showError(dateInput, "Выберите дату не раньше сегодняшней.");
    isValid = false;
  }

  return isValid;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault(); // страница не перезагружается
  successMessage.classList.add("hidden");

  if (validateForm()) {
    successMessage.classList.remove("hidden");
    contactForm.reset(); // очищаем поля
    updateCounter();
  }
});

// ===== Счётчик символов в сообщении =====
function updateCounter() {
  const length = messageInput.value.length;
  const limit = messageInput.maxLength; // из атрибута maxlength

  charCounter.textContent = `${length} / ${limit}`;
  charCounter.classList.toggle("warning", length >= limit - 30);
}

messageInput.addEventListener("input", updateCounter);
