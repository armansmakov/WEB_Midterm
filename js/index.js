// ===== Таймер обратного отсчёта до ближайшего выезда (суббота, 9:00) =====
const countdownDays = document.querySelector("#days");
const countdownHours = document.querySelector("#hours");
const countdownMinutes = document.querySelector("#minutes");
const countdownSeconds = document.querySelector("#seconds");

// возвращает дату ближайшей субботы, 9:00
function getNextDeparture() {
  const now = new Date();
  const departure = new Date();
  departure.setHours(9, 0, 0, 0);

  // getDay(): 0 - воскресенье, 6 - суббота
  const daysToSaturday = 6 - now.getDay();
  departure.setDate(departure.getDate() + daysToSaturday);

  // если сегодня суббота и 9:00 уже прошло, берём следующую
  if (departure <= now) {
    departure.setDate(departure.getDate() + 7);
  }
  return departure;
}

// считает, сколько осталось, и выводит на страницу
function updateCountdown() {
  const difference = getNextDeparture() - new Date(); // в миллисекундах
  const totalSeconds = Math.floor(difference / 1000);

  countdownDays.textContent = Math.floor(totalSeconds / 86400); // 86400 секунд в сутках
  countdownHours.textContent = Math.floor(totalSeconds / 3600) % 24;
  countdownMinutes.textContent = Math.floor(totalSeconds / 60) % 60;
  countdownSeconds.textContent = totalSeconds % 60;
}

updateCountdown(); // сразу, чтобы не ждать первую секунду
setInterval(updateCountdown, 1000); // потом каждую секунду
