// Массив tours лежит в data.js
const tourList = document.querySelector("#tour-cards");
const searchInput = document.querySelector("#tour-search");
const sortSelect = document.querySelector("#tour-sort");
const filterButtons = document.querySelectorAll(".filter-btn");
const emptyMessage = document.querySelector("#tour-empty");

let activeCategory = "all";

// ===== R3. Карточки из массива, поиск и фильтр =====

// создаёт одну карточку тура
function createTourCard(tour) {
  const card = document.createElement("article");
  card.classList.add("tour-item");

  const title = document.createElement("h3");
  title.textContent = tour.name;

  const text = document.createElement("p");
  text.textContent = tour.description;

  const meta = document.createElement("span");
  meta.classList.add("tour-item__meta");
  const daysWord = tour.days === 1 ? "день" : "дня";
  meta.textContent = `${tour.days} ${daysWord} · от ${tour.price.toLocaleString("ru-RU")} ₸`;

  card.append(title, text, meta);
  return card;
}

// отбирает туры, сортирует и показывает на странице
function renderTours() {
  const query = searchInput.value.trim().toLowerCase();

  const foundTours = tours.filter((tour) => {
    const fitsCategory = activeCategory === "all" || tour.category === activeCategory;
    const fitsSearch = tour.name.toLowerCase().includes(query);
    return fitsCategory && fitsSearch;
  });

  sortTours(foundTours);

  tourList.replaceChildren(); // убираем старые карточки
  foundTours.forEach((tour) => tourList.append(createTourCard(tour)));

  // сообщение видно, только если ничего не найдено
  emptyMessage.classList.toggle("hidden", foundTours.length > 0);
}

searchInput.addEventListener("input", renderTours);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category; // берётся из data-category
    filterButtons.forEach((other) => other.classList.remove("active"));
    button.classList.add("active");
    renderTours();
  });
});

// ===== Сортировка по цене или названию в обе стороны =====
function sortTours(list) {
  if (sortSelect.value === "price-up") {
    list.sort((a, b) => a.price - b.price);
  } else if (sortSelect.value === "price-down") {
    list.sort((a, b) => b.price - a.price);
  } else if (sortSelect.value === "name-up") {
    list.sort((a, b) => a.name.localeCompare(b.name, "ru"));
  } else if (sortSelect.value === "name-down") {
    list.sort((a, b) => b.name.localeCompare(a.name, "ru"));
  }
}

sortSelect.addEventListener("change", renderTours);

renderTours(); // первый показ при загрузке
