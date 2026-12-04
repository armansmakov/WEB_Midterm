// ===== Аккордеон FAQ: открыт только один ответ =====
const faqItems = document.querySelectorAll(".faq__item");

// открывает или закрывает один вопрос
function setFaqItem(item, isOpen) {
  item.classList.toggle("open", isOpen);
  item.querySelector(".faq__question").setAttribute("aria-expanded", isOpen);
}

faqItems.forEach((item) => {
  item.querySelector(".faq__question").addEventListener("click", () => {
    const wasOpen = item.classList.contains("open");
    faqItems.forEach((other) => setFaqItem(other, false)); // закрываем все
    setFaqItem(item, !wasOpen); // открываем нажатый, если был закрыт
  });
});

// ===== Калькулятор стоимости тура, сумма меняется сразу =====
const calcForm = document.querySelector("#calc-form");
const calcTour = document.querySelector("#calc-tour");
const calcPeople = document.querySelector("#calc-people");
const calcLunch = document.querySelector("#calc-lunch");
const calcTransfer = document.querySelector("#calc-transfer");
const calcTotal = document.querySelector("#calc-total");

const LUNCH_PRICE = 4000; // за одного человека
const TRANSFER_PRICE = 10000; // за всю группу

function calculateTotal() {
  const people = Number(calcPeople.value);

  if (!Number.isInteger(people) || people < 1 || people > 10) {
    calcTotal.textContent = "Укажите от 1 до 10 человек";
    return;
  }

  let total = Number(calcTour.value) * people; // value у option - это цена

  if (calcLunch.checked) {
    total += LUNCH_PRICE * people;
  }
  if (calcTransfer.checked) {
    total += TRANSFER_PRICE;
  }

  calcTotal.textContent = `Итого: ${total.toLocaleString("ru-RU")} ₸`;
}

calcForm.addEventListener("input", calculateTotal);

// Enter в поле не должен перезагружать страницу
calcForm.addEventListener("submit", (event) => event.preventDefault());

calculateTotal();
