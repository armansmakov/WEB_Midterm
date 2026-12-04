// ===== Модальное окно с информацией о сотруднике =====
// Закрывается кнопкой ×, кликом мимо окна и клавишей Esc
const modal = document.querySelector("#member-modal");
const modalClose = document.querySelector(".modal__close");
const modalPhoto = document.querySelector("#modal-photo");
const modalName = document.querySelector("#modal-name");
const modalRole = document.querySelector("#modal-role");
const modalText = document.querySelector("#modal-text");
const modalHelp = document.querySelector("#modal-help");
const detailButtons = document.querySelectorAll(".team-member__more");

let lastButton = null; // кнопка, которой открыли окно

// заполняет окно данными из карточки и показывает его
function openModal(button) {
  const card = button.closest(".team-member");
  const photo = card.querySelector("img");

  modalPhoto.src = photo.src;
  modalPhoto.alt = photo.alt;
  modalName.textContent = card.querySelector("h3").textContent;
  modalRole.textContent = card.querySelector(".team-member__role").textContent;
  modalText.textContent = card.querySelector(".team-member__text").textContent;
  modalHelp.textContent = button.dataset.help; // из атрибута data-help

  modal.classList.remove("hidden");
  lastButton = button;
  modalClose.focus();
}

function closeModal() {
  modal.classList.add("hidden");
  lastButton.focus();
}

detailButtons.forEach((button) => {
  button.addEventListener("click", () => openModal(button));
});

modalClose.addEventListener("click", closeModal);

// клик по тёмному фону (а не по самому окну)
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});
